
/*
 * PELDRA — Learning Catalog Importer
 * Version: 1.0.0
 *
 * Requires:
 *   learning-catalog-data.js
 *   learning-catalog-engine.js
 *
 * JSON only in this version.
 * No AI, backend, or browser storage.
 */

(function () {
  "use strict";

  if (window.PELDRA_LEARNING_IMPORTER) {
    console.warn("Learning importer already loaded.");
    return;
  }

  const catalog = window.PELDRA_LEARNING_CATALOG;
  const engine = window.PELDRA_CATALOG_ENGINE;

  if (!catalog || !engine) {
    throw new Error(
      "Load learning-catalog-data.js and learning-catalog-engine.js first."
    );
  }

  const LEVELS = [
    "coreSubjects",
    "subjects",
    "coreTopics",
    "topics",
    "lessons"
  ];

  const PARENTS = {
    subjects: ["coreSubjects", "coreSubjectId"],
    coreTopics: ["subjects", "subjectId"],
    topics: ["coreTopics", "coreTopicId"],
    lessons: ["topics", "topicId"]
  };

  const pending = new Map();
  let batchNumber = 0;

  function clean(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .trim();
  }

  function normalize(value) {
    return clean(value)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function normalizeInput(input) {
    if (typeof input === "string") {
      input = JSON.parse(input);
    }

    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new Error("Import must be a JSON object.");
    }

    for (const key of Object.keys(input)) {
      if (!LEVELS.includes(key) && key !== "metadata" && key !== "version") {
        throw new Error("Unknown catalog field: " + key);
      }
    }

    const result = {};

    for (const level of LEVELS) {
      result[level] = input[level] ?? [];

      if (!Array.isArray(result[level])) {
        throw new Error(level + " must be an array.");
      }
    }

    return result;
  }

  function validateRecord(record, level, importedIds) {
    const errors = [];

    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return ["Record must be an object."];
    }

    if (!clean(record.id)) {
      errors.push("Missing record ID.");
    }

    if (!clean(record.name || record.title)) {
      errors.push("Missing name or title.");
    }

    if (record.aliases !== undefined && !Array.isArray(record.aliases)) {
      errors.push("Aliases must be an array.");
    }

    if (record.keywords !== undefined && !Array.isArray(record.keywords)) {
      errors.push("Keywords must be an array.");
    }

    if (record.references !== undefined && !Array.isArray(record.references)) {
      errors.push("References must be an array.");
    }

    if (level === "lessons") {
      for (const field of [
        "objectives",
        "sections",
        "examples",
        "workedSolutions",
        "keyTerms",
        "practiceActivities",
        "knowledgeChecks",
        "references"
      ]) {
        if (record[field] !== undefined && !Array.isArray(record[field])) {
          errors.push(field + " must be an array.");
        }
      }
    }

    const parentInfo = PARENTS[level];

    if (parentInfo) {
      const [parentLevel, parentField] = parentInfo;
      const parentId = clean(record[parentField]);

      if (!parentId) {
        errors.push("Missing parent reference: " + parentField);
      } else {
        const existsInCatalog = catalog[parentLevel].some(
          item => item.id === parentId
        );

        const existsInImport = importedIds.has(parentId);

        if (!existsInCatalog && !existsInImport) {
          errors.push("Parent not found: " + parentId);
        }
      }
    }

    if (level === "coreSubjects" && record.coreSubjectId) {
      errors.push("Core Subjects cannot have a parent.");
    }

    return errors;
  }

  function preview(input) {
    const data = normalizeInput(input);
    const batchId = "learning-import-" + (++batchNumber);

    const accepted = [];
    const rejected = [];
    const warnings = [];
    const importedIds = new Set();

    for (const level of LEVELS) {
      for (let index = 0; index < data[level].length; index++) {
        const original = data[level][index];
        const record = clone(original);

        const errors = validateRecord(record, level, importedIds);

        if (record.id && importedIds.has(record.id)) {
          errors.push("Duplicate ID inside this import.");
        }

        if (record.id && engine.findById(record.id)) {
          errors.push("ID already exists in the catalog.");
        }

        if (errors.length) {
          rejected.push({
            level,
            row: index + 1,
            id: record.id || null,
            errors
          });
          continue;
        }

        importedIds.add(record.id);

        // Imported material is never automatically verified.
        record.status = "draft";
        record.academicVerification = "not-verified";

        accepted.push({ level, record });
      }
    }

    // Check possible name duplicates without automatically merging.
    for (const item of accepted) {
      const key = normalize(item.record.name || item.record.title);

      const existing = catalog[item.level].filter(
        record => normalize(record.name || record.title) === key
      );

      const withinImport = accepted.filter(other =>
        other.level === item.level &&
        normalize(other.record.name || other.record.title) === key
      );

      if (existing.length || withinImport.length > 1) {
        warnings.push({
          type: "possible-name-duplicate",
          level: item.level,
          id: item.record.id,
          name: item.record.name || item.record.title,
          existingIds: existing.map(record => record.id),
          importedIds: withinImport.map(other => other.record.id)
        });
      }
    }

    const batch = {
      batchId,
      accepted,
      rejected,
      warnings,
      createdAt: new Date().toISOString(),
      committed: false
    };

    pending.set(batchId, batch);

    return {
      batchId,
      totalRecords: LEVELS.reduce(
        (sum, level) => sum + data[level].length,
        0
      ),
      acceptedCount: accepted.length,
      rejectedCount: rejected.length,
      warningCount: warnings.length,
      accepted: clone(accepted),
      rejected: clone(rejected),
      warnings: clone(warnings),
      readyToImport: accepted.length > 0 && rejected.length === 0
    };
  }

  function commit(batchId) {
    const batch = pending.get(batchId);

    if (!batch) {
      throw new Error("Import batch not found.");
    }

    if (batch.committed) {
      throw new Error("This batch has already been committed.");
    }

    if (batch.rejected.length) {
      throw new Error(
        "Fix rejected records before committing this batch."
      );
    }

    // Recheck IDs and parents immediately before committing.
    const currentIds = new Set(
      LEVELS.flatMap(level => catalog[level].map(item => item.id))
    );

    const newIds = new Set();

    for (const item of batch.accepted) {
      if (currentIds.has(item.record.id) || newIds.has(item.record.id)) {
        throw new Error("Duplicate ID detected during commit: " + item.record.id);
      }

      const parentInfo = PARENTS[item.level];

      if (parentInfo) {
        const [, parentField] = parentInfo;
        const parentId = item.record[parentField];

        if (!currentIds.has(parentId) && !newIds.has(parentId)) {
          throw new Error("Missing parent during commit: " + parentId);
        }
      }

      newIds.add(item.record.id);
    }

    const imported = [];

    for (const level of LEVELS) {
      for (const item of batch.accepted) {
        if (item.level !== level) continue;

        catalog[level].push(clone(item.record));
        imported.push(item.record.id);
      }
    }

    catalog.metadata.lastUpdated = new Date().toISOString();

    batch.committed = true;

    return {
      batchId,
      importedCount: imported.length,
      imported,
      academicVerification: "not-verified",
      completedAt: new Date().toISOString()
    };
  }

  function discard(batchId) {
    return pending.delete(batchId);
  }

  function getBatch(batchId) {
    const batch = pending.get(batchId);
    return batch ? clone(batch) : null;
  }

  function exportCatalog() {
    return clone({
      version: catalog.version,
      status: catalog.status,
      hierarchy: catalog.hierarchy,
      coreSubjects: catalog.coreSubjects,
      subjects: catalog.subjects,
      coreTopics: catalog.coreTopics,
      topics: catalog.topics,
      lessons: catalog.lessons,
      metadata: catalog.metadata
    });
  }

  window.PELDRA_LEARNING_IMPORTER = Object.freeze({
    version: "1.0.0",
    levels: LEVELS,
    preview,
    commit,
    discard,
    getBatch,
    export: exportCatalog
  });
})();
