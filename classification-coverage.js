
/*
=========================================================
 PELDRA CLASSIFICATION COVERAGE ANALYSIS ENGINE
 Version: 1.0.0

 Purpose:
 - Analyze mapping coverage.
 - Identify unmapped classifications.
 - Separate proposed and verified mappings.
 - Generate framework-pair reports.
 - Identify review priorities.
 - Audit mapping integrity.

 IMPORTANT:
 Unmapped does not automatically mean missing knowledge.
 It means no qualifying mapping exists in this dataset.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_CLASSIFICATION_COVERAGE) {
    console.warn("Coverage engine already loaded.");
    return;
  }

  const frameworkAPI = window.PELDRA_CLASSIFICATION;
  const comparisonAPI = window.PELDRA_CLASSIFICATION_COMPARISON;

  if (!frameworkAPI || !comparisonAPI) {
    throw new Error(
      "Load classification and comparison engines first."
    );
  }

  const activeStatuses = [
    "proposed",
    "researching",
    "under-review",
    "verified",
    "needs-more-evidence"
  ];

  const verifiedStatus = "verified";

  function getFrameworks() {
    return frameworkAPI.data.frameworks;
  }

  function getMappings() {
    return comparisonAPI.data.mappings;
  }

  function getClassification(frameworkId, classificationId) {
    const framework = frameworkAPI.findFramework(frameworkId);

    if (!framework) return null;

    return framework.classifications.find(
      item => item.id === classificationId
    ) || null;
  }

  function getClassificationMappings(frameworkId, classificationId) {
    return getMappings().filter(mapping => {
      const sourceMatches =
        mapping.source.frameworkId === frameworkId &&
        mapping.source.classificationId === classificationId;

      const targetMatches =
        mapping.target.frameworkId === frameworkId &&
        mapping.target.classificationId === classificationId;

      return sourceMatches || targetMatches;
    });
  }

  function getCoverageState(frameworkId, classificationId) {
    const mappings = getClassificationMappings(
      frameworkId,
      classificationId
    );

    const activeMappings = mappings.filter(mapping =>
      activeStatuses.includes(mapping.reviewStatus)
    );

    const verifiedMappings = activeMappings.filter(
      mapping => mapping.reviewStatus === verifiedStatus
    );

    const rejectedMappings = mappings.filter(
      mapping => mapping.reviewStatus === "rejected"
    );

    let status = "unmapped";

    if (verifiedMappings.length > 0) {
      status = "verified";
    } else if (activeMappings.length > 0) {
      status = "proposed-only";
    } else if (rejectedMappings.length > 0) {
      status = "rejected-only";
    }

    return {
      frameworkId,
      classificationId,
      status,
      totalMappings: mappings.length,
      activeMappings: activeMappings.length,
      verifiedMappings: verifiedMappings.length,
      rejectedMappings: rejectedMappings.length
    };
  }

  function getFrameworkCoverage(frameworkId) {
    const framework = frameworkAPI.findFramework(frameworkId);

    if (!framework) {
      throw new Error("Framework not found: " + frameworkId);
    }

    const classifications = framework.classifications;

    const states = classifications.map(item =>
      getCoverageState(frameworkId, item.id)
    );

    const total = states.length;

    const verified = states.filter(
      item => item.status === "verified"
    ).length;

    const proposedOnly = states.filter(
      item => item.status === "proposed-only"
    ).length;

    const unmapped = states.filter(
      item => item.status === "unmapped"
    ).length;

    const rejectedOnly = states.filter(
      item => item.status === "rejected-only"
    ).length;

    return {
      frameworkId,
      frameworkName: framework.name,
      totalClassifications: total,
      verified,
      proposedOnly,
      unmapped,
      rejectedOnly,
      verifiedCoveragePercentage: total === 0
        ? 0
        : Number((verified / total * 100).toFixed(2)),
      candidateCoveragePercentage: total === 0
        ? 0
        : Number(
            ((verified + proposedOnly) / total * 100).toFixed(2)
          ),
      classifications: states
    };
  }

  function getCoverageReport() {
    const frameworks = getFrameworks();

    const reports = frameworks.map(framework =>
      getFrameworkCoverage(framework.id)
    );

    const total = reports.reduce(
      (sum, item) => sum + item.totalClassifications,
      0
    );

    const verified = reports.reduce(
      (sum, item) => sum + item.verified,
      0
    );

    const proposedOnly = reports.reduce(
      (sum, item) => sum + item.proposedOnly,
      0
    );

    const unmapped = reports.reduce(
      (sum, item) => sum + item.unmapped,
      0
    );

    const rejectedOnly = reports.reduce(
      (sum, item) => sum + item.rejectedOnly,
      0
    );

    return {
      generatedAt: new Date().toISOString(),
      totalFrameworks: reports.length,
      totalClassifications: total,
      verified,
      proposedOnly,
      unmapped,
      rejectedOnly,

      verifiedCoveragePercentage: total === 0
        ? 0
        : Number((verified / total * 100).toFixed(2)),

      candidateCoveragePercentage: total === 0
        ? 0
        : Number(
            ((verified + proposedOnly) / total * 100).toFixed(2)
          ),

      frameworks: reports
    };
  }

  function getUnmappedClassifications(filters = {}) {
    const results = [];

    for (const framework of getFrameworks()) {
      if (
        filters.frameworkId &&
        framework.id !== filters.frameworkId
      ) {
        continue;
      }

      for (const classification of framework.classifications) {
        const state = getCoverageState(
          framework.id,
          classification.id
        );

        if (state.status === "unmapped") {
          results.push({
            frameworkId: framework.id,
            frameworkName: framework.name,
            classificationId: classification.id,
            code: classification.code,
            name: classification.name,
            reason: "No active mapping recorded."
          });
        }
      }
    }

    return results;
  }

  function getProposedOnlyClassifications(filters = {}) {
    const results = [];

    for (const framework of getFrameworks()) {
      if (
        filters.frameworkId &&
        framework.id !== filters.frameworkId
      ) {
        continue;
      }

      for (const classification of framework.classifications) {
        const state = getCoverageState(
          framework.id,
          classification.id
        );

        if (state.status === "proposed-only") {
          results.push({
            frameworkId: framework.id,
            frameworkName: framework.name,
            classificationId: classification.id,
            code: classification.code,
            name: classification.name,
            mappingCount: state.activeMappings,
            reason: "Mappings exist but none are verified."
          });
        }
      }
    }

    return results;
  }

  function getReviewQueue() {
    return getMappings()
      .filter(mapping => mapping.reviewStatus !== "verified" &&
                         mapping.reviewStatus !== "rejected")
      .map(mapping => ({
        id: mapping.id,
        source: mapping.source,
        target: mapping.target,
        relationship: mapping.relationship,
        reviewStatus: mapping.reviewStatus,
        evidenceCount: mapping.evidence.length,
        explanation: mapping.explanation,
        priority: mapping.evidence.length === 0
          ? "needs-evidence"
          : "needs-review"
      }));
  }

  function getFrameworkPairReport() {
    const frameworks = getFrameworks();
    const reports = [];

    for (let i = 0; i < frameworks.length; i++) {
      for (let j = i + 1; j < frameworks.length; j++) {
        const first = frameworks[i];
        const second = frameworks[j];

        const mappings = getMappings().filter(mapping => {
          const forward =
            mapping.source.frameworkId === first.id &&
            mapping.target.frameworkId === second.id;

          const reverse =
            mapping.source.frameworkId === second.id &&
            mapping.target.frameworkId === first.id;

          return forward || reverse;
        });

        const verified = mappings.filter(
          item => item.reviewStatus === "verified"
        ).length;

        reports.push({
          frameworkA: {
            id: first.id,
            name: first.name
          },
          frameworkB: {
            id: second.id,
            name: second.name
          },
          totalMappings: mappings.length,
          verifiedMappings: verified,
          proposedMappings: mappings.length - verified
        });
      }
    }

    return reports;
  }

  function auditCoverage() {
    const issues = [];
    const mappings = getMappings();

    const seenIds = new Set();

    for (const mapping of mappings) {
      if (seenIds.has(mapping.id)) {
        issues.push(
          "Duplicate mapping ID: " + mapping.id
        );
      }

      seenIds.add(mapping.id);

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
          mapping.id + ": Invalid source classification."
        );
      }

      if (!target) {
        issues.push(
          mapping.id + ": Invalid target classification."
        );
      }

      if (
        mapping.source.frameworkId === mapping.target.frameworkId
      ) {
        issues.push(
          mapping.id + ": Same-framework mapping detected."
        );
      }

      if (
        mapping.reviewStatus === "verified" &&
        (!mapping.evidence || mapping.evidence.length === 0)
      ) {
        issues.push(
          mapping.id + ": Verified mapping lacks evidence."
        );
      }

      if (
        !mapping.explanation ||
        !mapping.explanation.trim()
      ) {
        issues.push(
          mapping.id + ": Missing explanation."
        );
      }

      if (!Array.isArray(mapping.evidence)) {
        issues.push(
          mapping.id + ": Evidence must be an array."
        );
      }
    }

    return {
      passed: issues.length === 0,
      issueCount: issues.length,
      issues,
      coverage: getCoverageReport()
    };
  }

  function getSummary() {
    const report = getCoverageReport();

    return {
      totalFrameworks: report.totalFrameworks,
      totalClassifications: report.totalClassifications,
      totalMappings: getMappings().length,
      verified: report.verified,
      proposedOnly: report.proposedOnly,
      unmapped: report.unmapped,
      rejectedOnly: report.rejectedOnly,
      reviewQueue: getReviewQueue().length,
      frameworkPairs: getFrameworkPairReport().length
    };
  }

  function exportReport() {
    return {
      summary: getSummary(),
      coverage: getCoverageReport(),
      unmapped: getUnmappedClassifications(),
      proposedOnly: getProposedOnlyClassifications(),
      reviewQueue: getReviewQueue(),
      frameworkPairs: getFrameworkPairReport(),
      audit: auditCoverage()
    };
  }

  window.PELDRA_CLASSIFICATION_COVERAGE = Object.freeze({
    version: "1.0.0",
    getCoverageState,
    getFrameworkCoverage,
    getCoverageReport,
    getUnmappedClassifications,
    getProposedOnlyClassifications,
    getReviewQueue,
    getFrameworkPairReport,
    audit: auditCoverage,
    getSummary,
    export: exportReport
  });

})();
