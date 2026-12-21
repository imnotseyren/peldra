
/*
=========================================================
 PELDRA UNIVERSAL KNOWLEDGE ENGINE
 Version: 1.0.0

 Purpose:
 - Import classification data
 - Normalize records
 - Preserve source provenance
 - Detect possible duplicates
 - Track verification
 - Generate reports and exports

 No arbitrary entry limits.
 No automatic academic verification.
 No persistent browser storage.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_KNOWLEDGE_ENGINE) {
    console.warn("Knowledge Engine already loaded.");
    return;
  }

  const engine = {
    name: "PELDRA Universal Knowledge Engine",
    version: "1.0.0",
    records: [],
    importHistory: [],
    createdAt: new Date().toISOString()
  };

  const allowedStatuses = [
    "not-reviewed",
    "researching",
    "under-review",
    "verified",
    "rejected",
    "needs-more-evidence"
  ];

  function cleanText(value) {
    return String(value || "")
      .normalize("NFKC")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizeName(value) {
    return cleanText(value)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function createId(frameworkId, classificationId) {
    return "source-" +
      cleanText(frameworkId) + "-" +
      cleanText(classificationId);
  }

  function validateRecord(record) {
    if (!record || typeof record !== "object") {
      throw new Error("A valid record is required.");
    }

    if (!record.id || !record.name) {
      throw new Error("Record ID and name are required.");
    }

    if (!record.source || !record.source.frameworkId) {
      throw new Error("Source framework information is required.");
    }

    if (
      !Array.isArray(record.references) ||
      record.references.length === 0
    ) {
      throw new Error("At least one source reference is required.");
    }

    return true;
  }

  function prepareRecord(input) {
    const name = cleanText(input.name);

    const record = {
      id: cleanText(input.id),
      name,
      normalizedName: normalizeName(name),

      description: cleanText(input.description),

      aliases: Array.from(new Set(
        (input.aliases || [])
          .map(cleanText)
          .filter(Boolean)
      )),

      source: {
        frameworkId: input.source.frameworkId,
        frameworkName: input.source.frameworkName || "",
        organization: input.source.organization || "",
        classificationId: input.source.classificationId || "",
        code: input.source.code || "",
        level: input.source.level || ""
      },

      references: Array.from(new Set(
        input.references.map(cleanText).filter(Boolean)
      )),

      status: input.status || "not-reviewed",

      importedAt: new Date().toISOString(),

      relationships: Array.isArray(input.relationships)
        ? [...input.relationships]
        : [],

      notes: cleanText(input.notes)
    };

    validateRecord(record);

    if (!allowedStatuses.includes(record.status)) {
      throw new Error("Invalid record status.");
    }

    return record;
  }

  function findRecord(id) {
    return engine.records.find(record => record.id === id) || null;
  }

  function addRecord(input) {
    const record = prepareRecord(input);

    if (findRecord(record.id)) {
      throw new Error("Duplicate record ID: " + record.id);
    }

    engine.records.push(record);
    return record;
  }

  /*
  IMPORT FROM EXISTING CLASSIFICATION REGISTRY
  */

  function importFramework(frameworkId) {
    const api = window.PELDRA_CLASSIFICATION;

    if (!api) {
      throw new Error(
        "Load classification-frameworks.js first."
      );
    }

    const framework = api.findFramework(frameworkId);

    if (!framework) {
      throw new Error("Framework not found: " + frameworkId);
    }

    let imported = 0;
    let skipped = 0;
    const errors = [];

    for (const classification of framework.classifications) {
      const id = createId(framework.id, classification.id);

      if (findRecord(id)) {
        skipped++;
        continue;
      }

      try {
        addRecord({
          id,
          name: classification.name,
          description: classification.description,

          aliases: classification.aliases,

          source: {
            frameworkId: framework.id,
            frameworkName: framework.name,
            organization: framework.organization,
            classificationId: classification.id,
            code: classification.code,
            level: classification.level
          },

          references: [
            classification.sourceReference,
            ...(framework.sourceReferences || [])
          ].filter(Boolean),

          status: "not-reviewed"
        });

        imported++;
      } catch (error) {
        errors.push({
          classification: classification.name,
          message: error.message
        });
      }
    }

    const result = {
      frameworkId,
      frameworkName: framework.name,
      imported,
      skipped,
      errorCount: errors.length,
      errors,
      importedAt: new Date().toISOString()
    };

    engine.importHistory.push(result);

    return result;
  }

  function importAllFrameworks() {
    const api = window.PELDRA_CLASSIFICATION;

    if (!api) {
      throw new Error("Classification registry is unavailable.");
    }

    return api.data.frameworks.map(framework =>
      importFramework(framework.id)
    );
  }

  /*
  DUPLICATE DETECTION

  These are suggestions, not automatic merges.
  */

  function getDuplicateCandidates() {
    const groups = new Map();

    for (const record of engine.records) {
      const key = record.normalizedName;

      if (!key) continue;

      if (!groups.has(key)) {
        groups.set(key, []);
      }

      groups.get(key).push(record);
    }

    const duplicates = [];

    for (const [normalizedName, records] of groups) {
      if (records.length > 1) {
        duplicates.push({
          normalizedName,
          records: records.map(record => ({
            id: record.id,
            name: record.name,
            framework: record.source.frameworkName,
            status: record.status
          }))
        });
      }
    }

    return duplicates;
  }

  /*
  SEARCH
  */

  function search(query) {
    const term = normalizeName(query);

    if (!term) return [];

    return engine.records.filter(record => {
      const searchable = [
        record.name,
        record.description,
        ...record.aliases,
        record.source.frameworkName,
        record.source.code
      ].join(" ");

      return normalizeName(searchable).includes(term);
    });
  }

  /*
  REVIEW MANAGEMENT
  */

  function updateStatus(id, status, notes) {
    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid review status.");
    }

    const record = findRecord(id);

    if (!record) {
      throw new Error("Record not found: " + id);
    }

    record.status = status;

    if (notes !== undefined) {
      record.notes = cleanText(notes);
    }

    return record;
  }

  function getReviewQueue() {
    return engine.records.filter(record =>
      record.status !== "verified" &&
      record.status !== "rejected"
    );
  }

  /*
  COVERAGE REPORT
  */

  function getSummary() {
    const counts = {
      totalRecords: engine.records.length,
      notReviewed: 0,
      researching: 0,
      underReview: 0,
      verified: 0,
      rejected: 0,
      needsMoreEvidence: 0
    };

    for (const record of engine.records) {
      const key = {
        "not-reviewed": "notReviewed",
        researching: "researching",
        "under-review": "underReview",
        verified: "verified",
        rejected: "rejected",
        "needs-more-evidence": "needsMoreEvidence"
      }[record.status];

      counts[key]++;
    }

    counts.frameworks = new Set(
      engine.records.map(record => record.source.frameworkId)
    ).size;

    counts.possibleDuplicateGroups =
      getDuplicateCandidates().length;

    return counts;
  }

  function getFrameworkReport() {
    const frameworks = new Map();

    for (const record of engine.records) {
      const id = record.source.frameworkId;

      if (!frameworks.has(id)) {
        frameworks.set(id, {
          id,
          name: record.source.frameworkName,
          total: 0,
          verified: 0,
          pending: 0,
          rejected: 0
        });
      }

      const item = frameworks.get(id);
      item.total++;

      if (record.status === "verified") {
        item.verified++;
      } else if (record.status === "rejected") {
        item.rejected++;
      } else {
        item.pending++;
      }
    }

    return Array.from(frameworks.values());
  }

  /*
  DATA QUALITY AUDIT
  */

  function audit() {
    const issues = [];
    const seenIds = new Set();

    for (const record of engine.records) {
      if (seenIds.has(record.id)) {
        issues.push({
          type: "duplicate-id",
          id: record.id
        });
      }

      seenIds.add(record.id);

      if (!record.name) {
        issues.push({
          type: "missing-name",
          id: record.id
        });
      }

      if (!record.references.length) {
        issues.push({
          type: "missing-references",
          id: record.id
        });
      }

      if (!allowedStatuses.includes(record.status)) {
        issues.push({
          type: "invalid-status",
          id: record.id
        });
      }

      if (!record.source.frameworkId) {
        issues.push({
          type: "missing-framework",
          id: record.id
        });
      }
    }

    return {
      passed: issues.length === 0,
      issueCount: issues.length,
      issues,
      summary: getSummary()
    };
  }

  /*
  EXPORT
  */

  function exportData() {
    return JSON.parse(JSON.stringify({
      name: engine.name,
      version: engine.version,
      exportedAt: new Date().toISOString(),
      records: engine.records,
      importHistory: engine.importHistory
    }));
  }

  function exportJSON() {
    return JSON.stringify(exportData(), null, 2);
  }

  /*
  PUBLIC API
  */

  window.PELDRA_KNOWLEDGE_ENGINE = Object.freeze({
    data: engine,

    addRecord,
    findRecord,

    importFramework,
    importAllFrameworks,

    normalizeName,
    getDuplicateCandidates,

    search,
    updateStatus,
    getReviewQueue,

    getSummary,
    getFrameworkReport,
    audit,

    export: exportData,
    exportJSON
  });

})();
