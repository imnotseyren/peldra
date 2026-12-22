
/*
 * PELDRA — Learning Catalog Engine
 * Version: 1.0.0
 *
 * No AI calls.
 * No browser storage.
 * No external dependencies.
 */

(function () {
  "use strict";

  const LEVELS = [
    "coreSubjects",
    "subjects",
    "coreTopics",
    "topics",
    "lessons"
  ];

  const PARENT_FIELDS = {
    subjects: "coreSubjectId",
    coreTopics: "subjectId",
    topics: "coreTopicId",
    lessons: "topicId"
  };

  const catalog = () => {
    const data = window.PELDRA_LEARNING_CATALOG;

    if (!data) {
      throw new Error("Learning catalog data has not been loaded.");
    }

    return data;
  };

  function allRecords() {
    const data = catalog();

    return LEVELS.flatMap(level =>
      data[level].map(record => ({
        ...record,
        level
      }))
    );
  }

  function findById(id) {
    if (!id) return null;

    for (const level of LEVELS) {
      const found = catalog()[level].find(
        record => record.id === id
      );

      if (found) {
        return { ...found, level };
      }
    }

    return null;
  }

  function getChildren(parentId, childLevel) {
    const parentField = PARENT_FIELDS[childLevel];

    if (!parentField) {
      throw new Error("Invalid child level: " + childLevel);
    }

    return catalog()[childLevel].filter(
      record => record[parentField] === parentId
    );
  }

  function getBreadcrumb(id) {
    const record = findById(id);

    if (!record) return [];

    const chain = [record];
    let current = record;

    while (current.level !== "coreSubjects") {
      const parentField = PARENT_FIELDS[current.level];

      if (!parentField) break;

      const parent = findById(current[parentField]);

      if (!parent) break;

      chain.unshift(parent);
      current = parent;
    }

    return chain;
  }

  function search(query) {
    const term = String(query || "")
      .trim()
      .toLowerCase();

    if (!term) return [];

    return allRecords().filter(record => {
      const searchable = [
        record.id,
        record.name,
        record.title,
        record.description,
        ...(record.aliases || []),
        ...(record.keywords || [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(term);
    });
  }

  function validate() {
    const data = catalog();
    const errors = [];
    const warnings = [];
    const ids = new Map();

    for (const level of LEVELS) {
      if (!Array.isArray(data[level])) {
        errors.push(level + " must be an array.");
        continue;
      }

      for (const record of data[level]) {
        if (!record || typeof record !== "object") {
          errors.push(level + " contains an invalid record.");
          continue;
        }

        if (!record.id || typeof record.id !== "string") {
          errors.push(level + " contains a record without a valid ID.");
          continue;
        }

        if (ids.has(record.id)) {
          errors.push("Duplicate ID: " + record.id);
        } else {
          ids.set(record.id, level);
        }

        if (!record.name && !record.title) {
          errors.push(record.id + " is missing a name or title.");
        }

        const parentField = PARENT_FIELDS[level];

        if (parentField && record[parentField]) {
          const parentLevel = LEVELS[
            LEVELS.indexOf(level) - 1
          ];

          const parent = data[parentLevel].find(
            item => item.id === record[parentField]
          );

          if (!parent) {
            errors.push(
              record.id + " references a missing parent: " +
              record[parentField]
            );
          }
        } else if (parentField) {
          errors.push(
            record.id + " is missing " + parentField
          );
        }

        if (
          record.status === "verified" &&
          (!Array.isArray(record.references) ||
            record.references.length === 0)
        ) {
          warnings.push(
            record.id + " is marked verified but has no references."
          );
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      counts: Object.fromEntries(
        LEVELS.map(level => [
          level,
          Array.isArray(data[level]) ? data[level].length : 0
        ])
      )
    };
  }

  function getCoverageReport() {
    const data = catalog();

    return {
      version: data.version,
      status: data.status,
      verified: data.metadata?.verified === true,
      counts: Object.fromEntries(
        LEVELS.map(level => [
          level,
          data[level].length
        ])
      ),
      total: LEVELS.reduce(
        (sum, level) => sum + data[level].length,
        0
      ),
      validation: validate()
    };
  }

  window.PELDRA_CATALOG_ENGINE = Object.freeze({
    levels: LEVELS,
    findById,
    getChildren,
    getBreadcrumb,
    search,
    validate,
    getCoverageReport
  });
})();
