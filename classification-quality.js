
/*
=========================================================
 PELDRA CLASSIFICATION QUALITY & GAP ANALYSIS ENGINE
 Version: 1.0.0

 Purpose:
 - Evaluate classification mapping quality.
 - Inspect recorded evidence.
 - Identify duplicate and reverse-duplicate mappings.
 - Flag potentially overgeneralized relationships.
 - Identify classifications needing additional research.
 - Generate quality and gap-analysis reports.

 IMPORTANT:
 This engine identifies review concerns.
 It does not automatically verify or reject mappings.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_CLASSIFICATION_QUALITY) {
    console.warn("Classification quality engine already loaded.");
    return;
  }

  const frameworkAPI = window.PELDRA_CLASSIFICATION;
  const comparisonAPI = window.PELDRA_CLASSIFICATION_COMPARISON;
  const coverageAPI = window.PELDRA_CLASSIFICATION_COVERAGE;

  if (!frameworkAPI || !comparisonAPI || !coverageAPI) {
    throw new Error(
      "Load classification frameworks, comparison, and coverage engines first."
    );
  }

  const VALID_RELATIONSHIPS = [
    "exact-match",
    "broader-than",
    "narrower-than",
    "overlaps",
    "related-to",
    "not-equivalent"
  ];

  const VALID_STATUSES = [
    "proposed",
    "researching",
    "under-review",
    "verified",
    "rejected",
    "needs-more-evidence"
  ];

  const SEVERITY = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
    info: 0
  };

  /*
  -------------------------------------------------------
  BASIC HELPERS
  -------------------------------------------------------
  */

  function getMappings() {
    return comparisonAPI.data.mappings;
  }

  function getFrameworks() {
    return frameworkAPI.data.frameworks;
  }

  function getClassification(frameworkId, classificationId) {
    const framework = frameworkAPI.findFramework(frameworkId);

    if (!framework) return null;

    return framework.classifications.find(
      item => item.id === classificationId
    ) || null;
  }

  function getPairKey(mapping) {
    const first =
      mapping.source.frameworkId + ":" +
      mapping.source.classificationId;

    const second =
      mapping.target.frameworkId + ":" +
      mapping.target.classificationId;

    return [first, second].sort().join(" <-> ");
  }

  function addIssue(
    issues,
    mapping,
    code,
    severity,
    message,
    recommendation
  ) {
    issues.push({
      mappingId: mapping ? mapping.id : null,
      code,
      severity,
      severityRank: SEVERITY[severity],
      message,
      recommendation
    });
  }

  function getEvidence(mapping) {
    return Array.isArray(mapping.evidence)
      ? mapping.evidence
      : [];
  }

  function isValidWebURL(value) {
    if (typeof value !== "string" || !value.trim()) {
      return false;
    }

    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" ||
             parsed.protocol === "http:";
    } catch (error) {
      return false;
    }
  }

  function getEvidenceDomain(value) {
    try {
      return new URL(value).hostname.toLowerCase();
    } catch (error) {
      return null;
    }
  }

  /*
  -------------------------------------------------------
  1. EVIDENCE QUALITY ANALYSIS
  -------------------------------------------------------
  */

  function analyzeEvidence(mapping) {
    const issues = [];
    const evidence = getEvidence(mapping);

    if (evidence.length === 0) {
      addIssue(
        issues,
        mapping,
        "NO_EVIDENCE",
        "high",
        "No evidence has been recorded for this mapping.",
        "Find reliable documentation supporting the proposed relationship."
      );

      return {
        mappingId: mapping.id,
        evidenceCount: 0,
        validURLCount: 0,
        invalidURLCount: 0,
        uniqueDomainCount: 0,
        domains: [],
        issues
      };
    }

    const validURLs = [];
    const invalidURLs = [];
    const seenURLs = new Set();
    const domains = new Set();

    evidence.forEach((item, index) => {
      if (!isValidWebURL(item)) {
        invalidURLs.push({
          index,
          value: item
        });

        addIssue(
          issues,
          mapping,
          "INVALID_EVIDENCE_URL",
          "medium",
          "Evidence entry " + (index + 1) +
            " is not a valid HTTP or HTTPS URL.",
          "Check the reference and record a valid source URL."
        );

        return;
      }

      const normalized = item.trim();

      if (seenURLs.has(normalized)) {
        addIssue(
          issues,
          mapping,
          "DUPLICATE_EVIDENCE_URL",
          "low",
          "The same evidence URL appears more than once.",
          "Remove repeated references."
        );
      }

      seenURLs.add(normalized);
      validURLs.push(normalized);

      const domain = getEvidenceDomain(normalized);

      if (domain) {
        domains.add(domain);
      }
    });

    if (validURLs.length > 0 && domains.size === 1) {
      addIssue(
        issues,
        mapping,
        "SINGLE_SOURCE_DOMAIN",
        "low",
        "All valid evidence URLs come from one domain.",
        "Consider whether independent authoritative sources are available."
      );
    }

    return {
      mappingId: mapping.id,
      evidenceCount: evidence.length,
      validURLCount: validURLs.length,
      invalidURLCount: invalidURLs.length,
      uniqueDomainCount: domains.size,
      domains: Array.from(domains),
      issues
    };
  }

  /*
  -------------------------------------------------------
  2. RELATIONSHIP QUALITY ANALYSIS
  -------------------------------------------------------
  */

  function analyzeRelationship(mapping) {
    const issues = [];

    const source = getClassification(
      mapping.source.frameworkId,
      mapping.source.classificationId
    );

    const target = getClassification(
      mapping.target.frameworkId,
      mapping.target.classificationId
    );

    if (!source || !target) {
      addIssue(
        issues,
        mapping,
        "MISSING_CLASSIFICATION",
        "critical",
        "The source or target classification cannot be found.",
        "Check the framework and classification identifiers."
      );

      return {
        mappingId: mapping.id,
        relationship: mapping.relationship,
        issues
      };
    }

    if (!VALID_RELATIONSHIPS.includes(mapping.relationship)) {
      addIssue(
        issues,
        mapping,
        "INVALID_RELATIONSHIP",
        "critical",
        "The relationship type is not recognized.",
        "Use one of the supported relationship types."
      );
    }

    if (!VALID_STATUSES.includes(mapping.reviewStatus)) {
      addIssue(
        issues,
        mapping,
        "INVALID_REVIEW_STATUS",
        "critical",
        "The mapping has an unsupported review status.",
        "Correct the mapping review status."
      );
    }

    if (
      mapping.source.frameworkId === mapping.target.frameworkId
    ) {
      addIssue(
        issues,
        mapping,
        "SAME_FRAMEWORK_MAPPING",
        "high",
        "The mapping compares classifications within the same framework.",
        "Confirm that a cross-framework comparison is intended."
      );
    }

    if (
      !mapping.explanation ||
      typeof mapping.explanation !== "string" ||
      !mapping.explanation.trim()
    ) {
      addIssue(
        issues,
        mapping,
        "MISSING_EXPLANATION",
        "high",
        "The mapping has no meaningful explanation.",
        "Explain why these two classification areas are connected."
      );
    } else if (mapping.explanation.trim().length < 40) {
      addIssue(
        issues,
        mapping,
        "SHORT_EXPLANATION",
        "medium",
        "The explanation may not provide enough detail.",
        "Describe the shared subject area and the differences in scope."
      );
    }

    if (mapping.relationship === "exact-match") {
      addIssue(
        issues,
        mapping,
        "EXACT_MATCH_REQUIRES_CLOSE_REVIEW",
        "medium",
        "An exact match is a strong equivalence claim.",
        "Compare definitions, inclusion rules, exclusions, and boundaries before verification."
      );
    }

    if (
      mapping.relationship === "broader-than" ||
      mapping.relationship === "narrower-than"
    ) {
      addIssue(
        issues,
        mapping,
        "SCOPE_DIRECTION_REQUIRES_REVIEW",
        "low",
        "The mapping makes a directional claim about classification scope.",
        "Check which classification includes the other's subject matter."
      );
    }

    if (mapping.relationship === "related-to") {
      addIssue(
        issues,
        mapping,
        "BROAD_RELATIONSHIP",
        "info",
        "A related-to relationship indicates a connection, not equivalence.",
        "Identify the specific shared areas and avoid treating this as a direct crosswalk."
      );
    }

    return {
      mappingId: mapping.id,
      source: {
        frameworkId: mapping.source.frameworkId,
        classificationId: mapping.source.classificationId,
        name: source.name
      },
      target: {
        frameworkId: mapping.target.frameworkId,
        classificationId: mapping.target.classificationId,
        name: target.name
      },
      relationship: mapping.relationship,
      reviewStatus: mapping.reviewStatus,
      explanationLength:
        typeof mapping.explanation === "string"
          ? mapping.explanation.trim().length
          : 0,
      issues
    };
  }

  /*
  -------------------------------------------------------
  3. DUPLICATE AND REVERSE-MAPPING ANALYSIS
  -------------------------------------------------------
  */

  function analyzeDuplicates() {
    const mappings = getMappings();
    const groups = new Map();

    mappings.forEach(mapping => {
      const key = getPairKey(mapping);

      if (!groups.has(key)) {
        groups.set(key, []);
      }

      groups.get(key).push(mapping);
    });

    const duplicateGroups = [];
    const reverseDuplicates = [];

    for (const [key, group] of groups.entries()) {
      if (group.length > 1) {
        duplicateGroups.push({
          pairKey: key,
          mappingIds: group.map(item => item.id),
          count: group.length,
          note:
            "Multiple records exist for the same unordered classification pair. Review whether they represent distinct claims or duplicates."
        });
      }

      if (group.length > 1) {
        const directions = new Set(
          group.map(item =>
            item.source.frameworkId + ":" +
            item.source.classificationId + " -> " +
            item.target.frameworkId + ":" +
            item.target.classificationId
          )
        );

        if (directions.size > 1) {
          reverseDuplicates.push({
            pairKey: key,
            mappingIds: group.map(item => item.id),
            note:
              "Both directions appear in the records. Check whether the relationship direction is consistent."
          });
        }
      }
    }

    return {
      duplicateGroupCount: duplicateGroups.length,
      reverseDuplicateGroupCount: reverseDuplicates.length,
      duplicateGroups,
      reverseDuplicates
    };
  }

  /*
  -------------------------------------------------------
  4. CLASSIFICATION FAN-OUT ANALYSIS
  -------------------------------------------------------
  */

  function analyzeMappingConcentration() {
    const mappings = getMappings();
    const counts = new Map();

    mappings.forEach(mapping => {
      const sourceKey =
        mapping.source.frameworkId + ":" +
        mapping.source.classificationId;

      const targetKey =
        mapping.target.frameworkId + ":" +
        mapping.target.classificationId;

      counts.set(sourceKey, (counts.get(sourceKey) || 0) + 1);
      counts.set(targetKey, (counts.get(targetKey) || 0) + 1);
    });

    const highConcentration = [];

    for (const [key, count] of counts.entries()) {
      if (count >= 5) {
        const parts = key.split(":");

        highConcentration.push({
          frameworkId: parts[0],
          classificationId: parts.slice(1).join(":"),
          mappingCount: count,
          note:
            "This classification participates in five or more mappings. This may be legitimate, but its scope and relationships deserve closer review."
        });
      }
    }

    return {
      classificationsWithFiveOrMoreMappings:
        highConcentration.length,
      results: highConcentration
    };
  }

  /*
  -------------------------------------------------------
  5. FULL MAPPING QUALITY REPORT
  -------------------------------------------------------
  */

  function analyzeMapping(mapping) {
    const relationship = analyzeRelationship(mapping);
    const evidence = analyzeEvidence(mapping);

    const issues = [
      ...relationship.issues,
      ...evidence.issues
    ];

    const highestSeverity = issues.reduce(
      (highest, issue) =>
        issue.severityRank > highest
          ? issue.severityRank
          : highest,
      0
    );

    const severityName = Object.keys(SEVERITY).find(
      key => SEVERITY[key] === highestSeverity
    );

    return {
      mappingId: mapping.id,
      source: relationship.source || null,
      target: relationship.target || null,
      relationship: mapping.relationship,
      reviewStatus: mapping.reviewStatus,
      evidence,
      issueCount: issues.length,
      highestSeverity: severityName || "info",
      issues
    };
  }

  function getMappingQualityReport(filters = {}) {
    let mappings = getMappings();

    if (filters.reviewStatus) {
      mappings = mappings.filter(
        item => item.reviewStatus === filters.reviewStatus
      );
    }

    if (filters.relationship) {
      mappings = mappings.filter(
        item => item.relationship === filters.relationship
      );
    }

    const reports = mappings.map(analyzeMapping);

    const issueCounts = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      info: 0
    };

    reports.forEach(report => {
      report.issues.forEach(issue => {
        issueCounts[issue.severity]++;
      });
    });

    return {
      generatedAt: new Date().toISOString(),
      totalMappings: reports.length,
      mappingsWithIssues: reports.filter(
        item => item.issueCount > 0
      ).length,
      mappingsWithoutIssues: reports.filter(
        item => item.issueCount === 0
      ).length,
      issueCounts,
      mappings: reports
    };
  }

  /*
  -------------------------------------------------------
  6. GAP ANALYSIS
  -------------------------------------------------------
  */

  function getClassificationGapReport() {
    const coverage = coverageAPI.getCoverageReport();

    const results = [];

    for (const framework of getFrameworks()) {
      for (const classification of framework.classifications) {
        const state = coverageAPI.getCoverageState(
          framework.id,
          classification.id
        );

        if (state.status === "verified") {
          continue;
        }

        let priority = "medium";
        let action = "Review existing mapping candidates.";

        if (state.status === "unmapped") {
          priority = "high";
          action = "Research possible cross-framework relationships.";
        }

        if (state.status === "rejected-only") {
          priority = "medium";
          action = "Review rejection notes and determine whether further research is needed.";
        }

        if (state.status === "proposed-only") {
          priority = "high";
          action = "Review proposed mappings and their supporting evidence.";
        }

        results.push({
          frameworkId: framework.id,
          frameworkName: framework.name,
          classificationId: classification.id,
          code: classification.code,
          name: classification.name,
          coverageStatus: state.status,
          mappingCount: state.totalMappings,
          priority,
          recommendedAction: action
        });
      }
    }

    return {
      generatedAt: new Date().toISOString(),
      totalClassifications: coverage.totalClassifications,
      verifiedClassifications: coverage.verified,
      classificationsNeedingAttention: results.length,
      gaps: results
    };
  }

  /*
  -------------------------------------------------------
  7. REVIEW PRIORITY QUEUE
  -------------------------------------------------------
  */

  function getQualityReviewQueue() {
    const report = getMappingQualityReport();

    return report.mappings
      .filter(item =>
        item.reviewStatus !== "verified" &&
        item.reviewStatus !== "rejected"
      )
      .sort((a, b) => {
        const rank = {
          critical: 4,
          high: 3,
          medium: 2,
          low: 1,
          info: 0
        };

        return rank[b.highestSeverity] -
               rank[a.highestSeverity];
      });
  }

  /*
  -------------------------------------------------------
  8. COMPLETE QUALITY AUDIT
  -------------------------------------------------------
  */

  function audit() {
    const quality = getMappingQualityReport();
    const duplicates = analyzeDuplicates();
    const concentration = analyzeMappingConcentration();
    const gaps = getClassificationGapReport();

    const structuralIssues = [];

    for (const mapping of getMappings()) {
      if (!mapping.id) {
        structuralIssues.push(
          "A mapping is missing its ID."
        );
      }

      if (
        !mapping.source ||
        !mapping.target
      ) {
        structuralIssues.push(
          (mapping.id || "Unknown mapping") +
          ": Missing source or target information."
        );

        continue;
      }

      if (
        !getClassification(
          mapping.source.frameworkId,
          mapping.source.classificationId
        )
      ) {
        structuralIssues.push(
          mapping.id + ": Source classification does not exist."
        );
      }

      if (
        !getClassification(
          mapping.target.frameworkId,
          mapping.target.classificationId
        )
      ) {
        structuralIssues.push(
          mapping.id + ": Target classification does not exist."
        );
      }

      if (
        mapping.reviewStatus === "verified" &&
        getEvidence(mapping).length === 0
      ) {
        structuralIssues.push(
          mapping.id + ": Verified mapping has no recorded evidence."
        );
      }
    }

    return {
      generatedAt: new Date().toISOString(),

      structuralAudit: {
        passed: structuralIssues.length === 0,
        issueCount: structuralIssues.length,
        issues: structuralIssues
      },

      qualitySummary: {
        totalMappings: quality.totalMappings,
        mappingsWithIssues: quality.mappingsWithIssues,
        mappingsWithoutIssues: quality.mappingsWithoutIssues,
        issueCounts: quality.issueCounts
      },

      duplicateAnalysis: duplicates,

      concentrationAnalysis: concentration,

      gapSummary: {
        totalClassifications:
          gaps.totalClassifications,
        verifiedClassifications:
          gaps.verifiedClassifications,
        classificationsNeedingAttention:
          gaps.classificationsNeedingAttention
      },

      note:
        "Quality flags are review recommendations, not automatic decisions about academic correctness."
    };
  }

  /*
  -------------------------------------------------------
  9. EXPORT
  -------------------------------------------------------
  */

  function exportReport() {
    return {
      engine: "PELDRA Classification Quality & Gap Analysis",
      version: "1.0.0",
      generatedAt: new Date().toISOString(),

      mappingQuality: getMappingQualityReport(),

      duplicateAnalysis: analyzeDuplicates(),

      mappingConcentration: analyzeMappingConcentration(),

      classificationGaps: getClassificationGapReport(),

      reviewQueue: getQualityReviewQueue(),

      audit: audit()
    };
  }

  /*
  -------------------------------------------------------
  PUBLIC API
  -------------------------------------------------------
  */

  window.PELDRA_CLASSIFICATION_QUALITY = Object.freeze({
    version: "1.0.0",

    analyzeEvidence,
    analyzeRelationship,
    analyzeDuplicates,
    analyzeMappingConcentration,
    analyzeMapping,

    getMappingQualityReport,
    getClassificationGapReport,
    getQualityReviewQueue,

    audit,
    export: exportReport
  });

  console.info(
    "PELDRA Classification Quality & Gap Analysis Engine loaded."
  );

})();
