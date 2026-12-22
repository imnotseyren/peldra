
/*
 * PELDRA — Learning Catalog Management System
 * Version: 1.0.0
 *
 * Requires:
 *   learning-catalog-data.js
 *   learning-catalog-engine.js
 *
 * No AI.
 * No backend.
 * No browser storage.
 */

(function () {
  "use strict";

  if (window.PELDRA_CATALOG_MANAGER) return;

  const catalog = window.PELDRA_LEARNING_CATALOG;
  const engine = window.PELDRA_CATALOG_ENGINE;

  if (!catalog || !engine) {
    throw new Error("Load catalog data and engine first.");
  }

  const LEVELS = engine.levels;

  const CONFIG = {
    coreSubjects: {
      prefix: "CORE",
      parentLevel: null,
      parentField: null
    },
    subjects: {
      prefix: "SUBJECT",
      parentLevel: "coreSubjects",
      parentField: "coreSubjectId"
    },
    coreTopics: {
      prefix: "CORE-TOPIC",
      parentLevel: "subjects",
      parentField: "subjectId"
    },
    topics: {
      prefix: "TOPIC",
      parentLevel: "coreTopics",
      parentField: "coreTopicId"
    },
    lessons: {
      prefix: "LESSON",
      parentLevel: "topics",
      parentField: "topicId"
    }
  };

  const VALID_STATUSES = [
    "draft",
    "researching",
    "under-review",
    "verified",
    "needs-revision",
    "rejected",
    "archived"
  ];

  const clone = value =>
    JSON.parse(JSON.stringify(value));

  const clean = value =>
    String(value ?? "").trim();

  function normalize(value) {
    return clean(value)
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function touch() {
    catalog.metadata.lastUpdated = new Date().toISOString();
  }

  function getCollection(level) {
    if (!LEVELS.includes(level)) {
      throw new Error("Unknown catalog level: " + level);
    }

    return catalog[level];
  }

  function getRecord(id) {
    const record = engine.findById(id);

    if (!record) {
      throw new Error("Catalog record not found: " + id);
    }

    return record;
  }

  function generateId(level) {
    const prefix = CONFIG[level].prefix;
    const existing = getCollection(level);

    let number = 1;
    let id;

    do {
      id = prefix + "-" + String(number).padStart(6, "0");
      number++;
    } while (engine.findById(id));

    return id;
  }

  function validateRecord(level, record, options = {}) {
    const errors = [];
    const config = CONFIG[level];

    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return ["Record must be an object."];
    }

    if (!clean(record.name || record.title)) {
      errors.push("A name or title is required.");
    }

    if (config.parentField) {
      const parentId = clean(record[config.parentField]);

      if (!parentId) {
        errors.push("Missing parent: " + config.parentField);
      } else {
        const parent = engine.findById(parentId);

        if (!parent || parent.level !== config.parentLevel) {
          errors.push(
            "Parent must be an existing " + config.parentLevel + " record."
          );
        }

        if (parentId === options.recordId) {
          errors.push("A record cannot be its own parent.");
        }
      }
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

    if (record.status && !VALID_STATUSES.includes(record.status)) {
      errors.push("Invalid record status.");
    }

    return errors;
  }

  function create(level, input) {
    const collection = getCollection(level);

    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new Error("Record data must be an object.");
    }

    const record = clone(input);

    record.id = clean(record.id) || generateId(level);

    if (engine.findById(record.id)) {
      throw new Error("Record ID already exists: " + record.id);
    }

    const errors = validateRecord(level, record);

    if (errors.length) {
      throw new Error(errors.join(" "));
    }

    record.status = record.status || "draft";
    record.createdAt = record.createdAt || new Date().toISOString();
    record.updatedAt = new Date().toISOString();

    if (record.academicVerification !== "human-reviewed") {
      record.academicVerification = "not-verified";
    }

    collection.push(record);
    touch();

    return clone(record);
  }

  function update(id, changes) {
    const found = engine.findById(id);

    if (!found) {
      throw new Error("Catalog record not found: " + id);
    }

    if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
      throw new Error("Changes must be an object.");
    }

    if (Object.prototype.hasOwnProperty.call(changes, "id")) {
      throw new Error("Record IDs cannot be changed.");
    }

    if (Object.prototype.hasOwnProperty.call(changes, "createdAt")) {
      throw new Error("Creation timestamps cannot be changed.");
    }

    const collection = getCollection(found.level);
    const index = collection.findIndex(item => item.id === id);

    const updated = {
      ...collection[index],
      ...clone(changes),
      id,
      updatedAt: new Date().toISOString()
    };

    const errors = validateRecord(found.level, updated, {
      recordId: id
    });

    if (errors.length) {
      throw new Error(errors.join(" "));
    }

    // Ordinary editing cannot grant academic verification.
    if (
      changes.academicVerification === "human-reviewed" &&
      collection[index].academicVerification !== "human-reviewed"
    ) {
      throw new Error(
        "Academic verification must be granted through the research review workflow."
      );
    }

    if (collection[index].status === "verified" &&
        changes.status === "verified") {
      updated.academicVerification = "human-reviewed";
    } else if (changes.status === "verified") {
      throw new Error(
        "Use the research verification workflow before marking verified."
      );
    }

    collection[index] = updated;
    touch();

    return clone(updated);
  }

  function getDirectChildren(id) {
    const record = getRecord(id);
    const levelIndex = LEVELS.indexOf(record.level);
    const childLevel = LEVELS[levelIndex + 1];

    if (!childLevel) return [];

    const config = CONFIG[childLevel];

    return getCollection(childLevel).filter(
      item => item[config.parentField] === id
    );
  }

  function getAllDescendants(id) {
    getRecord(id);

    const result = [];
    const queue = [id];

    while (queue.length) {
      const currentId = queue.shift();
      const children = getDirectChildren(currentId);

      for (const child of children) {
        result.push(child);
        queue.push(child.id);
      }
    }

    return clone(result);
  }

  function getHierarchy(id) {
    return clone(engine.getBreadcrumb(id));
  }

  function move(id, newParentId) {
    const record = getRecord(id);
    const config = CONFIG[record.level];

    if (!config.parentField) {
      throw new Error("Core Subjects cannot be moved under a parent.");
    }

    const parent = getRecord(newParentId);

    if (parent.level !== config.parentLevel) {
      throw new Error("Invalid destination parent level.");
    }

    if (id === newParentId) {
      throw new Error("A record cannot be its own parent.");
    }

    const descendants = getAllDescendants(id);

    if (descendants.some(item => item.id === newParentId)) {
      throw new Error("Cannot move a record into its own descendants.");
    }

    return update(id, {
      [config.parentField]: newParentId
    });
  }

  function archive(id, options = {}) {
    const record = getRecord(id);
    const descendants = getAllDescendants(id);

    if (descendants.length && !options.includeDescendants) {
      throw new Error(
        "This record has descendants. Explicitly include descendants to archive them."
      );
    }

    const targets = [record, ...descendants];

    for (const target of targets) {
      const collection = getCollection(target.level);
      const actual = collection.find(item => item.id === target.id);

      actual.status = "archived";
      actual.archivedAt = new Date().toISOString();
      actual.updatedAt = new Date().toISOString();
    }

    touch();

    return {
      archivedCount: targets.length,
      archivedIds: targets.map(item => item.id)
    };
  }

  function restore(id, options = {}) {
    const record = getRecord(id);
    const descendants = options.includeDescendants
      ? getAllDescendants(id)
      : [];

    const targets = [record, ...descendants];

    for (const target of targets) {
      const actual = getCollection(target.level).find(
        item => item.id === target.id
      );

      if (actual.status === "archived") {
        actual.status = "draft";
        actual.archivedAt = null;
        actual.updatedAt = new Date().toISOString();
      }
    }

    touch();

    return {
      restoredCount: targets.length,
      restoredIds: targets.map(item => item.id)
    };
  }

  function remove(id, options = {}) {
    const record = getRecord(id);
    const descendants = getAllDescendants(id);

    if (descendants.length && !options.cascade) {
      throw new Error(
        "Cannot delete a record with descendants without cascade: true."
      );
    }

    const targets = [record, ...descendants].reverse();

    for (const target of targets) {
      const collection = getCollection(target.level);
      const index = collection.findIndex(item => item.id === target.id);

      if (index !== -1) collection.splice(index, 1);
    }

    touch();

    return {
      deletedCount: targets.length,
      deletedIds: targets.map(item => item.id)
    };
  }

  function bulkCreate(level, records) {
    getCollection(level);

    if (!Array.isArray(records)) {
      throw new Error("Bulk creation requires an array.");
    }

    const results = [];
    const errors = [];

    for (let index = 0; index < records.length; index++) {
      try {
        results.push({
          index,
          record: create(level, records[index])
        });
      } catch (error) {
        errors.push({
          index,
          message: error.message
        });
      }
    }

    return {
      createdCount: results.length,
      rejectedCount: errors.length,
      created: results,
      rejected: errors
    };
  }

  function bulkUpdate(items) {
    if (!Array.isArray(items)) {
      throw new Error("Bulk update requires an array.");
    }

    const updated = [];
    const errors = [];

    for (let index = 0; index < items.length; index++) {
      const item = items[index];

      try {
        updated.push({
          index,
          record: update(item.id, item.changes)
        });
      } catch (error) {
        errors.push({
          index,
          id: item.id,
          message: error.message
        });
      }
    }

    return {
      updatedCount: updated.length,
      rejectedCount: errors.length,
      updated,
      rejected: errors
    };
  }

  function list(level, filters = {}) {
    const records = getCollection(level);

    let results = records.slice();

    if (filters.status) {
      results = results.filter(
        item => item.status === filters.status
      );
    }

    if (filters.parentId) {
      const config = CONFIG[level];

      if (!config.parentField) {
        results = [];
      } else {
        results = results.filter(
          item => item[config.parentField] === filters.parentId
        );
      }
    }

    if (filters.query) {
      const query = normalize(filters.query);

      results = results.filter(item => {
        const searchable = [
          item.id,
          item.name,
          item.title,
          item.description,
          ...(item.aliases || []),
          ...(item.keywords || [])
        ].filter(Boolean).join(" ");

        return normalize(searchable).includes(query);
      });
    }

    if (filters.sortBy) {
      const field = filters.sortBy;

      results.sort((a, b) =>
        clean(a[field]).localeCompare(clean(b[field]))
      );
    }

    const total = results.length;
    const offset = Math.max(0, Number(filters.offset) || 0);

    const limit = filters.limit === undefined
      ? total
      : Math.max(0, Number(filters.limit) || 0);

    return {
      total,
      offset,
      limit,
      records: clone(results.slice(offset, offset + limit))
    };
  }

  function getStatistics() {
    const statistics = {};

    for (const level of LEVELS) {
      const records = getCollection(level);

      statistics[level] = {
        total: records.length,
        active: records.filter(item => item.status !== "archived").length,
        archived: records.filter(item => item.status === "archived").length,
        draft: records.filter(item => item.status === "draft").length,
        verified: records.filter(item =>
          item.academicVerification === "human-reviewed"
        ).length
      };
    }

    return {
      levels: statistics,
      total: LEVELS.reduce(
        (sum, level) => sum + statistics[level].total,
        0
      )
    };
  }

  function getOrphans() {
    const orphans = [];

    for (const level of LEVELS) {
      const config = CONFIG[level];

      if (!config.parentField) continue;

      for (const record of getCollection(level)) {
        const parent = engine.findById(record[config.parentField]);

        if (!parent || parent.level !== config.parentLevel) {
          orphans.push({
            id: record.id,
            level,
            parentId: record[config.parentField] || null
          });
        }
      }
    }

    return orphans;
  }

  function exportLevel(level) {
    return clone({
      version: catalog.version,
      level,
      records: getCollection(level)
    });
  }

  function exportAll() {
    return clone(catalog);
  }

  window.PELDRA_CATALOG_MANAGER = Object.freeze({
    version: "1.0.0",
    levels: LEVELS,
    statuses: VALID_STATUSES,

    create,
    update,
    move,
    archive,
    restore,
    remove,

    getRecord,
    getDirectChildren,
    getAllDescendants,
    getHierarchy,

    bulkCreate,
    bulkUpdate,

    list,
    getStatistics,
    getOrphans,

    exportLevel,
    exportAll
  });

})();
