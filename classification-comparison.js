
/*
=========================================================
 PELDRA CLASSIFICATION COMPARISON ENGINE
 Version: 1.0.0

 Purpose:
 Compare knowledge classifications across frameworks.
 Record relationships, review decisions and coverage gaps.

 IMPORTANT:
 This engine does NOT automatically declare classifications
 equivalent. All mappings require explicit review.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_CLASSIFICATION_COMPARISON) {
    console.warn("Classification comparison engine already loaded.");
    return;
  }

  const classificationAPI = window.PELDRA_CLASSIFICATION;

  if (!classificationAPI) {
    throw new Error(
      "Load classification-frameworks.js before this file."
    );
  }

  const allowedRelationships = [
    "exact-match",
    "broader-than",
    "narrower-than",
    "overlaps",
    "related-to",
    "not-equivalent"
  ];

  const allowedStatuses = [
    "proposed",
    "researching",
    "under-review",
    "verified",
    "rejected",
    "needs-more-evidence"
  ];

  const registry = {
    name: "PELDRA Classification Comparison Registry",
    version: "1.0.0",
    mappings: [],
    reviewStatus: "initial-development"
  };

  function getClassification(frameworkId, classificationId) {
    const framework = classificationAPI.findFramework(frameworkId);

    if (!framework) return null;

    return framework.classifications.find(
      item => item.id === classificationId
    ) || null;
  }

  function validateMapping(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Mapping information is required.");
    }

    const required = [
      "sourceFrameworkId",
      "sourceClassificationId",
      "targetFrameworkId",
      "targetClassificationId"
    ];

    for (const field of required) {
      if (
        typeof data[field] !== "string" ||
        !data[field].trim()
      ) {
        throw new Error("Missing required field: " + field);
      }
    }

    if (data.sourceFrameworkId === data.targetFrameworkId) {
      throw new Error(
        "Mappings must compare two different frameworks."
      );
    }

    if (!allowedRelationships.includes(data.relationship)) {
      throw new Error("Invalid mapping relationship.");
    }

    const source = getClassification(
      data.sourceFrameworkId,
      data.sourceClassificationId
    );

    const target = getClassification(
      data.targetFrameworkId,
      data.targetClassificationId
    );

    if (!source || !target) {
      throw new Error(
        "Source or target classification was not found."
      );
    }

    if (
      data.reviewStatus &&
      !allowedStatuses.includes(data.reviewStatus)
    ) {
      throw new Error("Invalid mapping review status.");
    }

    if (
      typeof data.explanation !== "string" ||
      !data.explanation.trim()
    ) {
      throw new Error(
        "An explanation is required for every mapping."
      );
    }

    return { source, target };
  }

  function makeMappingId(data) {
    return [
      data.sourceFrameworkId,
      data.sourceClassificationId,
      data.targetFrameworkId,
      data.targetClassificationId
    ].join("__");
  }

  function addMapping(data) {
    validateMapping(data);

    const id = data.id || makeMappingId(data);

    if (registry.mappings.some(item => item.id === id)) {
      throw new Error("Duplicate mapping ID: " + id);
    }

    const source = getClassification(
      data.sourceFrameworkId,
      data.sourceClassificationId
    );

    const target = getClassification(
      data.targetFrameworkId,
      data.targetClassificationId
    );

    const mapping = {
      id,

      source: {
        frameworkId: data.sourceFrameworkId,
        classificationId: data.sourceClassificationId,
        code: source.code,
        name: source.name
      },

      target: {
        frameworkId: data.targetFrameworkId,
        classificationId: data.targetClassificationId,
        code: target.code,
        name: target.name
      },

      relationship: data.relationship,
      explanation: data.explanation.trim(),

      evidence: Array.isArray(data.evidence)
        ? [...data.evidence]
        : [],

      reviewStatus: data.reviewStatus || "proposed",

      reviewedBy: data.reviewedBy || "",
      reviewDate: data.reviewDate || "",
      notes: data.notes || ""
    };

    registry.mappings.push(mapping);

    return JSON.parse(JSON.stringify(mapping));
  }

  function findMapping(id) {
    const mapping = registry.mappings.find(
      item => item.id === id
    );

    return mapping
      ? JSON.parse(JSON.stringify(mapping))
      : null;
  }

  function updateMappingStatus(id, status, reviewDetails = {}) {
    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid mapping review status.");
    }

    const mapping = registry.mappings.find(
      item => item.id === id
    );

    if (!mapping) {
      throw new Error("Mapping not found: " + id);
    }

    if (
      status === "verified" &&
      mapping.evidence.length === 0
    ) {
      throw new Error(
        "A mapping needs recorded evidence before verification."
      );
    }

    mapping.reviewStatus = status;

    if (reviewDetails.reviewedBy !== undefined) {
      mapping.reviewedBy = reviewDetails.reviewedBy;
    }

    if (reviewDetails.reviewDate !== undefined) {
      mapping.reviewDate = reviewDetails.reviewDate;
    }

    if (reviewDetails.notes !== undefined) {
      mapping.notes = reviewDetails.notes;
    }

    return JSON.parse(JSON.stringify(mapping));
  }

  function getMappings(filters = {}) {
    return registry.mappings
      .filter(mapping => {
        if (
          filters.frameworkId &&
          mapping.source.frameworkId !== filters.frameworkId &&
          mapping.target.frameworkId !== filters.frameworkId
        ) {
          return false;
        }

        if (
          filters.relationship &&
          mapping.relationship !== filters.relationship
        ) {
          return false;
        }

        if (
          filters.reviewStatus &&
          mapping.reviewStatus !== filters.reviewStatus
        ) {
          return false;
        }

        return true;
      })
      .map(item => JSON.parse(JSON.stringify(item)));
  }

  function hasVerifiedMapping(frameworkId, classificationId) {
    return registry.mappings.some(mapping => {
      if (mapping.reviewStatus !== "verified") {
        return false;
      }

      return (
        (
          mapping.source.frameworkId === frameworkId &&
          mapping.source.classificationId === classificationId
        ) ||
        (
          mapping.target.frameworkId === frameworkId &&
          mapping.target.classificationId === classificationId
        )
      );
    });
  }

  function getUnmappedClassifications(filters = {}) {
    const frameworks = classificationAPI.data.frameworks;
    const results = [];

    for (const framework of frameworks) {
      if (
        filters.frameworkId &&
        framework.id !== filters.frameworkId
      ) {
        continue;
      }

      for (const classification of framework.classifications) {
        if (
          !hasVerifiedMapping(framework.id, classification.id)
        ) {
          results.push({
            frameworkId: framework.id,
            frameworkName: framework.name,
            classificationId: classification.id,
            code: classification.code,
            name: classification.name,
            reason: "No verified cross-framework mapping recorded."
          });
        }
      }
    }

    return results;
  }

  function getCoverageReport() {
    const frameworks = classificationAPI.data.frameworks;

    const frameworkReports = frameworks.map(framework => {
      const total = framework.classifications.length;

      const covered = framework.classifications.filter(
        item => hasVerifiedMapping(framework.id, item.id)
      ).length;

      return {
        frameworkId: framework.id,
        frameworkName: framework.name,
        totalClassifications: total,
        verifiedMapped: covered,
        withoutVerifiedMapping: total - covered,
        coveragePercentage: total === 0
          ? 0
          : Number(((covered / total) * 100).toFixed(2))
      };
    });

    const totalClassifications = frameworkReports.reduce(
      (sum, item) => sum + item.totalClassifications,
      0
    );

    const totalMapped = frameworkReports.reduce(
      (sum, item) => sum + item.verifiedMapped,
      0
    );

    return {
      totalFrameworks: frameworks.length,
      totalClassifications,
      verifiedMapped: totalMapped,
      withoutVerifiedMapping: totalClassifications - totalMapped,
      coveragePercentage: totalClassifications === 0
        ? 0
        : Number(
            ((totalMapped / totalClassifications) * 100).toFixed(2)
          ),
      frameworks: frameworkReports
    };
  }

  function audit() {
    const issues = [];

    for (const mapping of registry.mappings) {
      const source = getClassification(
        mapping.source.frameworkId,
        mapping.source.classificationId
      );

      const target = getClassification(
        mapping.target.frameworkId,
        mapping.target.classificationId
      );

      if (!source) {
        issues.push(
          mapping.id + ": Source classification no longer exists."
        );
      }

      if (!target) {
        issues.push(
          mapping.id + ": Target classification no longer exists."
        );
      }

      if (!allowedRelationships.includes(mapping.relationship)) {
        issues.push(mapping.id + ": Invalid relationship.");
      }

      if (!allowedStatuses.includes(mapping.reviewStatus)) {
        issues.push(mapping.id + ": Invalid review status.");
      }

      if (
        mapping.reviewStatus === "verified" &&
        mapping.evidence.length === 0
      ) {
        issues.push(
          mapping.id + ": Verified mapping has no evidence."
        );
      }
    }

    return {
      passed: issues.length === 0,
      issueCount: issues.length,
      issues,
      summary: getSummary()
    };
  }

  function getSummary() {
    const counts = {};

    for (const status of allowedStatuses) {
      counts[status] = registry.mappings.filter(
        item => item.reviewStatus === status
      ).length;
    }

    return {
      totalMappings: registry.mappings.length,
      statusCounts: counts,
      totalUnmapped: getUnmappedClassifications().length,
      coverage: getCoverageReport()
    };
  }

  function exportRegistry() {
    return JSON.parse(JSON.stringify(registry));
  }

  window.PELDRA_CLASSIFICATION_COMPARISON = Object.freeze({
    data: registry,
    allowedRelationships: [...allowedRelationships],
    allowedStatuses: [...allowedStatuses],
    addMapping,
    findMapping,
    updateMappingStatus,
    getMappings,
    getUnmappedClassifications,
    getCoverageReport,
    getSummary,
    audit,
    export: exportRegistry
  });

})();
