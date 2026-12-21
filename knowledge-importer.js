
/*
=========================================================
 PELDRA AUTOMATED DATASET IMPORTER
 Version: 1.0.0

 Supports:
 - JSON datasets
 - CSV datasets
 - Nested and flat source records
 - Automatic ID generation
 - Import previews
 - Duplicate detection
 - Validation before importing
 - Batch import reports

 Requires:
 knowledge-engine.js

 No browser storage.
 No automatic academic verification.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_KNOWLEDGE_IMPORTER) {
    console.warn("Knowledge Importer already loaded.");
    return;
  }

  const engine = window.PELDRA_KNOWLEDGE_ENGINE;

  if (!engine) {
    throw new Error(
      "Load knowledge-engine.js before knowledge-importer.js."
    );
  }

  const pendingBatches = new Map();
  let batchCounter = 0;

  function clean(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .trim();
  }

  function splitList(value) {
    if (Array.isArray(value)) {
      return value.map(clean).filter(Boolean);
    }

    if (typeof value === "string") {
      return value.split("|").map(clean).filter(Boolean);
    }

    return [];
  }

  function getValue(record, names) {
    for (const name of names) {
      if (
        record[name] !== undefined &&
        record[name] !== null &&
        record[name] !== ""
      ) {
        return record[name];
      }
    }

    return "";
  }

  function createRecord(input, index) {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new Error("Each dataset entry must be an object.");
    }

    const source = input.source || {};

    const frameworkId = clean(
      getValue(input, ["frameworkId", "framework_id"]) ||
      source.frameworkId
    );

    const frameworkName = clean(
      getValue(input, ["frameworkName", "framework_name"]) ||
      source.frameworkName
    );

    const organization = clean(
      getValue(input, ["organization", "publisher"]) ||
      source.organization
    );

    const classificationId = clean(
      getValue(input, [
        "classificationId",
        "classification_id",
        "sourceId"
      ]) || source.classificationId
    );

    const code = clean(
      getValue(input, ["code", "classificationCode"]) ||
      source.code
    );

    const name = clean(
      getValue(input, ["name", "title", "label"])
    );

    const description = clean(
      getValue(input, ["description", "definition", "summary"])
    );

    if (!frameworkId) {
      throw new Error("Missing frameworkId.");
    }

    if (!name) {
      throw new Error("Missing classification name.");
    }

    const references = splitList(
      getValue(input, [
        "references",
        "sourceReferences",
        "sourceReference",
        "reference",
        "url"
      ])
    );

    if (!references.length) {
      throw new Error("At least one source reference is required.");
    }

    const aliases = splitList(
      getValue(input, ["aliases", "alternativeNames"])
    );

    const id = clean(
      getValue(input, ["id", "recordId"]) ||
      (
        "import-" +
        frameworkId + "-" +
        (classificationId || code || index + 1)
      )
    );

    return {
      id,
      name,
      description,
      aliases,

      source: {
        frameworkId,
        frameworkName,
        organization,
        classificationId,
        code,
        level: clean(
          getValue(input, ["level", "classificationLevel"]) ||
          source.level
        )
      },

      references,

      status: clean(input.status) || "not-reviewed",

      relationships: Array.isArray(input.relationships)
        ? input.relationships
        : [],

      notes: clean(input.notes)
    };
  }

  /*
  CSV PARSER

  Supports:
  - Commas inside quoted fields
  - Escaped double quotes
  - Newlines inside quoted fields
  - Windows and Unix line endings
  */

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const next = text[i + 1];

      if (insideQuotes) {
        if (char === '"' && next === '"') {
          field += '"';
          i++;
        } else if (char === '"') {
          insideQuotes = false;
        } else {
          field += char;
        }
      } else {
        if (char === '"') {
          insideQuotes = true;
        } else if (char === ",") {
          row.push(field);
          field = "";
        } else if (char === "\n") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
        } else if (char === "\r") {
          if (next !== "\n") {
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
          }
        } else {
          field += char;
        }
      }
    }

    if (insideQuotes) {
      throw new Error("CSV contains an unclosed quoted field.");
    }

    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }

    if (!rows.length) {
      throw new Error("CSV file is empty.");
    }

    const headers = rows.shift().map((header, index) => {
      const value = clean(header)
        .replace(/^\uFEFF/, "")
        .toLowerCase()
        .replace(/[\s-]+/g, "_");

      if (!value) {
        throw new Error("CSV column " + (index + 1) + " has no name.");
      }

      return value;
    });

    if (new Set(headers).size !== headers.length) {
      throw new Error("CSV contains duplicate column names.");
    }

    return rows
      .filter(values => values.some(value => clean(value)))
      .map(values => {
        const record = {};

        headers.forEach((header, index) => {
          record[header] = values[index] ?? "";
        });

        return record;
      });
  }

  /*
  NORMALIZE DATASET
  */

  function normalizeDataset(data) {
    if (Array.isArray(data)) {
      return data;
    }

    if (data && Array.isArray(data.records)) {
      return data.records;
    }

    if (data && Array.isArray(data.classifications)) {
      return data.classifications;
    }

    throw new Error(
      "Dataset must be an array or contain a records/classifications array."
    );
  }

  /*
  PREVIEW AND VALIDATION
  */

  function preview(data) {
    const inputs = normalizeDataset(data);

    const batchId = "peldra-import-" + (++batchCounter);

    const accepted = [];
    const rejected = [];
    const seenIds = new Set();

    inputs.forEach((input, index) => {
      try {
        const record = createRecord(input, index);

        if (seenIds.has(record.id)) {
          throw new Error("Duplicate ID inside this dataset.");
        }

        seenIds.add(record.id);

        if (engine.findRecord(record.id)) {
          throw new Error("This record ID already exists.");
        }

        accepted.push(record);
      } catch (error) {
        rejected.push({
          row: index + 1,
          name: input && input.name ? input.name : "",
          error: error.message
        });
      }
    });

    const duplicateGroups = new Map();

    for (const record of accepted) {
      const key = engine.normalizeName(record.name);

      if (!duplicateGroups.has(key)) {
        duplicateGroups.set(key, []);
      }

      duplicateGroups.get(key).push(record.id);
    }

    const possibleDuplicates = [];

    for (const [name, ids] of duplicateGroups) {
      if (ids.length > 1) {
        possibleDuplicates.push({ name, ids });
      }

      const existing = engine.search(name);

      if (existing.length) {
        possibleDuplicates.push({
          name,
          importedIds: ids,
          existingIds: existing.map(item => item.id)
        });
      }
    }

    const batch = {
      batchId,
      accepted,
      rejected,
      possibleDuplicates,
      createdAt: new Date().toISOString(),
      committed: false
    };

    pendingBatches.set(batchId, batch);

    return {
      batchId,
      totalRows: inputs.length,
      acceptedCount: accepted.length,
      rejectedCount: rejected.length,
      possibleDuplicateGroups: possibleDuplicates.length,
      accepted,
      rejected,
      possibleDuplicates,
      readyToImport: accepted.length > 0
    };
  }

  /*
  IMPORT JSON OR CSV TEXT
  */

  function previewText(text, format) {
    const content = clean(text);

    if (!content) {
      throw new Error("No dataset content provided.");
    }

    const type = clean(format).toLowerCase();

    if (type === "json") {
      return preview(JSON.parse(content));
    }

    if (type === "csv") {
      return preview(parseCSV(content));
    }

    throw new Error("Supported formats are JSON and CSV.");
  }

  /*
  COMMIT A VALIDATED BATCH

  Possible duplicate names are reported but not
  automatically merged or discarded.
  */

  function commit(batchId) {
    const batch = pendingBatches.get(batchId);

    if (!batch) {
      throw new Error("Import batch not found.");
    }

    if (batch.committed) {
      throw new Error("This batch has already been imported.");
    }

    const imported = [];
    const skipped = [];
    const errors = [];

    for (const record of batch.accepted) {
      if (engine.findRecord(record.id)) {
        skipped.push(record.id);
        continue;
      }

      try {
        const result = engine.addRecord(record);
        imported.push(result.id);
      } catch (error) {
        errors.push({
          id: record.id,
          error: error.message
        });
      }
    }

    batch.committed = true;

    return {
      batchId,
      totalAccepted: batch.accepted.length,
      importedCount: imported.length,
      skippedCount: skipped.length,
      errorCount: errors.length,
      imported,
      skipped,
      errors,
      completedAt: new Date().toISOString()
    };
  }

  function discard(batchId) {
    return pendingBatches.delete(batchId);
  }

  function getBatch(batchId) {
    const batch = pendingBatches.get(batchId);

    if (!batch) return null;

    return JSON.parse(JSON.stringify(batch));
  }

  /*
  PUBLIC API
  */

  window.PELDRA_KNOWLEDGE_IMPORTER = Object.freeze({
    version: "1.0.0",

    preview,
    previewText,
    parseCSV,

    commit,
    discard,
    getBatch
  });

})();
