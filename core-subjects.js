
/*
=========================================================
 PELDRA UNIVERSAL KNOWLEDGE MASTER CATALOG
 CORE SUBJECT REGISTRY
 Version: 1.0.0

 Purpose:
 Establish and manage the top-level knowledge domains.

 Hierarchy:
 Core Subject
   -> Subject
      -> Core Topic
         -> Topic
            -> Lessons

 IMPORTANT:
 This is the registry structure, not a claim that the
 initial inventory is exhaustive.
=========================================================
*/

(function () {
  "use strict";

  const registry = {
    name: "PELDRA Core Subject Registry",
    version: "1.0.0",
    classificationBasis: [
      {
        name: "UNESCO ISCED-F 2013",
        purpose: "International education and training field classification."
      },
      {
        name: "OECD Fields of Research and Development",
        purpose: "Classification of research and development fields."
      },
      {
        name: "Universal Decimal Classification",
        purpose: "Broad organization of recorded knowledge."
      },
      {
        name: "Dewey Decimal Classification",
        purpose: "Library-based organization of knowledge."
      }
    ],
    coreSubjects: [],
    reviewStatus: "initial-development"
  };

  const allowedStatuses = [
    "proposed",
    "researching",
    "under-review",
    "verified",
    "needs-expansion"
  ];

  function validate(entry) {
    if (!entry || typeof entry !== "object") {
      throw new Error("A Core Subject entry is required.");
    }

    if (
      typeof entry.id !== "string" ||
      !entry.id.trim()
    ) {
      throw new Error("Every Core Subject needs an ID.");
    }

    if (
      typeof entry.name !== "string" ||
      !entry.name.trim()
    ) {
      throw new Error("Every Core Subject needs a name.");
    }

    if (
      entry.status &&
      !allowedStatuses.includes(entry.status)
    ) {
      throw new Error("Invalid review status.");
    }

    if (
      entry.references !== undefined &&
      !Array.isArray(entry.references)
    ) {
      throw new Error("References must be an array.");
    }

    if (
      entry.aliases !== undefined &&
      !Array.isArray(entry.aliases)
    ) {
      throw new Error("Aliases must be an array.");
    }

    if (
      entry.inclusions !== undefined &&
      !Array.isArray(entry.inclusions)
    ) {
      throw new Error("Inclusions must be an array.");
    }

    if (
      entry.exclusions !== undefined &&
      !Array.isArray(entry.exclusions)
    ) {
      throw new Error("Exclusions must be an array.");
    }
  }

  function addCoreSubject(entry) {
    validate(entry);

    const duplicate = registry.coreSubjects.some(
      item => item.id === entry.id
    );

    if (duplicate) {
      throw new Error("Duplicate Core Subject ID: " + entry.id);
    }

    const newEntry = {
      id: entry.id.trim(),
      name: entry.name.trim(),
      description: entry.description || "",
      scope: entry.scope || "",
      aliases: entry.aliases || [],
      inclusions: entry.inclusions || [],
      exclusions: entry.exclusions || [],
      interdisciplinaryLinks: entry.interdisciplinaryLinks || [],
      references: entry.references || [],
      status: entry.status || "proposed",
      reviewNotes: entry.reviewNotes || ""
    };

    registry.coreSubjects.push(newEntry);

    return newEntry;
  }

  function findCoreSubject(id) {
    return registry.coreSubjects.find(
      item => item.id === id
    ) || null;
  }

  function searchCoreSubjects(query) {
    if (typeof query !== "string" || !query.trim()) {
      return [];
    }

    const term = query.toLowerCase().trim();

    return registry.coreSubjects.filter(entry => {
      const searchable = [
        entry.name,
        entry.description,
        entry.scope,
        ...entry.aliases,
        ...entry.inclusions
      ].join(" ").toLowerCase();

      return searchable.includes(term);
    });
  }

  function updateStatus(id, status, notes = "") {
    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid review status.");
    }

    const entry = findCoreSubject(id);

    if (!entry) {
      throw new Error("Core Subject not found: " + id);
    }

    entry.status = status;
    entry.reviewNotes = notes;

    return entry;
  }

  function getSummary() {
    const summary = {
      total: registry.coreSubjects.length,
      proposed: 0,
      researching: 0,
      underReview: 0,
      verified: 0,
      needsExpansion: 0
    };

    for (const entry of registry.coreSubjects) {
      const key = {
        proposed: "proposed",
        researching: "researching",
        "under-review": "underReview",
        verified: "verified",
        "needs-expansion": "needsExpansion"
      }[entry.status];

      summary[key]++;
    }

    return summary;
  }

  function audit() {
    const issues = [];
    const ids = new Set();

    for (const entry of registry.coreSubjects) {
      if (ids.has(entry.id)) {
        issues.push("Duplicate ID: " + entry.id);
      }

      ids.add(entry.id);

      if (!entry.description) {
        issues.push(entry.name + ": Missing description.");
      }

      if (!entry.scope) {
        issues.push(entry.name + ": Missing scope.");
      }

      if (entry.references.length === 0) {
        issues.push(entry.name + ": Missing references.");
      }

      if (entry.status !== "verified") {
        issues.push(entry.name + ": Not yet verified.");
      }
    }

    return {
      passed: issues.length === 0,
      issueCount: issues.length,
      issues,
      summary: getSummary()
    };
  }

  function exportRegistry() {
    return JSON.parse(JSON.stringify(registry));
  }

  window.PELDRA_CORE_SUBJECTS = Object.freeze({
    data: registry,
    add: addCoreSubject,
    find: findCoreSubject,
    search: searchCoreSubjects,
    updateStatus,
    getSummary,
    audit,
    export: exportRegistry
  });

})();
