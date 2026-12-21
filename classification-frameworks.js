/*
=========================================================
 PELDRA CLASSIFICATION FRAMEWORK REGISTRY
 Version: 1.0.1

 Purpose:
 Organize international knowledge classification systems
 and cross-reference their classifications.

 This file contains framework metadata and management
 functions, NOT an invented list of classifications.
=========================================================
*/

(function () {
  "use strict";

  const registry = {
    name: "PELDRA Classification Framework Registry",
    version: "1.0.1",
    frameworks: [],
    crossReferences: [],
    reviewStatus: "initial-development"
  };

  const allowedStatuses = [
    "not-reviewed",
    "researching",
    "under-review",
    "verified",
    "needs-expansion"
  ];

  function validateFramework(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Framework information is required.");
    }

    if (
      typeof data.id !== "string" ||
      !data.id.trim() ||
      typeof data.name !== "string" ||
      !data.name.trim()
    ) {
      throw new Error("Framework requires an ID and name.");
    }

    if (registry.frameworks.some(item => item.id === data.id)) {
      throw new Error("Duplicate framework ID: " + data.id);
    }
  }

  function addFramework(data) {
    validateFramework(data);

    const framework = {
      id: data.id,
      name: data.name,
      abbreviation: data.abbreviation || "",
      organization: data.organization || "",
      purpose: data.purpose || "",
      officialWebsite: data.officialWebsite || "",
      version: data.version || "",
      geographicScope: data.geographicScope || "international",
      classificationType: data.classificationType || "",
      sourceReferences: Array.isArray(data.sourceReferences)
        ? [...data.sourceReferences]
        : [],
      coverageNotes: data.coverageNotes || "",
      reviewStatus: allowedStatuses.includes(data.reviewStatus)
        ? data.reviewStatus
        : "not-reviewed",
      classifications: []
    };

    registry.frameworks.push(framework);

    return framework;
  }

  function findFramework(id) {
    return registry.frameworks.find(
      item => item.id === id
    ) || null;
  }

  function addClassification(frameworkId, data) {
    const framework = findFramework(frameworkId);

    if (!framework) {
      throw new Error("Framework not found: " + frameworkId);
    }

    if (
      !data ||
      typeof data.id !== "string" ||
      !data.id.trim() ||
      typeof data.name !== "string" ||
      !data.name.trim()
    ) {
      throw new Error("Classification requires an ID and name.");
    }

    const duplicate = framework.classifications.some(
      item => item.id === data.id
    );

    if (duplicate) {
      throw new Error("Duplicate classification ID: " + data.id);
    }

    const entry = {
      id: data.id,
      parentId: data.parentId || null,
      code: data.code || "",
      name: data.name,
      description: data.description || "",
      level: data.level || "",
      aliases: Array.isArray(data.aliases)
        ? [...data.aliases]
        : [],
      sourceReference: data.sourceReference || "",
      reviewStatus: allowedStatuses.includes(data.reviewStatus)
        ? data.reviewStatus
        : "not-reviewed"
    };

    if (entry.parentId) {
      const parentExists = framework.classifications.some(
        item => item.id === entry.parentId
      );

      if (!parentExists) {
        throw new Error(
          "Parent classification not found: " + entry.parentId
        );
      }
    }

    framework.classifications.push(entry);

    return entry;
  }

  function addCrossReference(data) {
    if (
      !data ||
      !data.sourceFrameworkId ||
      !data.sourceClassificationId ||
      !data.targetFrameworkId ||
      !data.targetClassificationId
    ) {
      throw new Error("Incomplete cross-reference.");
    }

    const source = findFramework(data.sourceFrameworkId);
    const target = findFramework(data.targetFrameworkId);

    if (!source || !target) {
      throw new Error("Source or target framework not found.");
    }

    const sourceEntry = source.classifications.find(
      item => item.id === data.sourceClassificationId
    );

    const targetEntry = target.classifications.find(
      item => item.id === data.targetClassificationId
    );

    if (!sourceEntry || !targetEntry) {
      throw new Error("Source or target classification not found.");
    }

    const crossReference = {
      id: data.id || (
        data.sourceClassificationId + "__" +
        data.targetClassificationId
      ),
      sourceFrameworkId: data.sourceFrameworkId,
      sourceClassificationId: data.sourceClassificationId,
      targetFrameworkId: data.targetFrameworkId,
      targetClassificationId: data.targetClassificationId,
      relationship: data.relationship || "related",
      explanation: data.explanation || "",
      reviewStatus: allowedStatuses.includes(data.reviewStatus)
        ? data.reviewStatus
        : "not-reviewed"
    };

    if (
      registry.crossReferences.some(
        item => item.id === crossReference.id
      )
    ) {
      throw new Error("Duplicate cross-reference ID.");
    }

    registry.crossReferences.push(crossReference);

    return crossReference;
  }

  function updateFrameworkStatus(id, status) {
    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid review status.");
    }

    const framework = findFramework(id);

    if (!framework) {
      throw new Error("Framework not found: " + id);
    }

    framework.reviewStatus = status;

    return framework;
  }

  function getSummary() {
    return {
      totalFrameworks: registry.frameworks.length,

      totalClassifications: registry.frameworks.reduce(
        (total, framework) =>
          total + framework.classifications.length,
        0
      ),

      totalCrossReferences: registry.crossReferences.length,

      frameworks: registry.frameworks.map(framework => ({
        id: framework.id,
        name: framework.name,
        classificationCount: framework.classifications.length,
        reviewStatus: framework.reviewStatus
      }))
    };
  }

  function audit() {
    const issues = [];

    for (const framework of registry.frameworks) {
      if (!framework.organization) {
        issues.push(
          framework.name + ": Organization not recorded."
        );
      }

      if (!framework.purpose) {
        issues.push(
          framework.name + ": Purpose not recorded."
        );
      }

      if (!framework.sourceReferences.length) {
        issues.push(
          framework.name + ": No source references recorded."
        );
      }

      for (const entry of framework.classifications) {
        if (
          entry.parentId &&
          !framework.classifications.some(
            parent => parent.id === entry.parentId
          )
        ) {
          issues.push(
            entry.name + ": Missing parent classification."
          );
        }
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

  window.PELDRA_CLASSIFICATION = Object.freeze({
    data: registry,
    addFramework,
    findFramework,
    addClassification,
    addCrossReference,
    updateFrameworkStatus,
    getSummary,
    audit,
    export: exportRegistry
  });

})();