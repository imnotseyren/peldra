
/*
=========================================================
 PELDRA AI-ASSISTED KNOWLEDGE EXPANSION ENGINE
 Version: 1.0.0

 Features:
 - Knowledge gap tracking
 - Expansion proposals
 - Hierarchy validation
 - Interdisciplinary connections
 - Lesson outline generation
 - Evidence tracking
 - Review workflow

 Requires:
 knowledge-engine.js

 No automatic academic verification.
 No browser storage.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_KNOWLEDGE_EXPANSION) {
    console.warn("Knowledge Expansion Engine already loaded.");
    return;
  }

  const knowledgeEngine = window.PELDRA_KNOWLEDGE_ENGINE;

  if (!knowledgeEngine) {
    throw new Error("Load knowledge-engine.js first.");
  }

  const proposals = [];
  const gapReports = [];
  let proposalCounter = 0;

  const hierarchy = [
    "core-subject",
    "subject",
    "core-topic",
    "topic",
    "lesson"
  ];

  const statuses = [
    "proposed",
    "researching",
    "under-review",
    "accepted",
    "rejected",
    "needs-more-evidence"
  ];

  function clean(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalize(value) {
    return clean(value)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function createId() {
    proposalCounter++;

    return "expansion-" +
      Date.now().toString(36) + "-" +
      proposalCounter;
  }

  function validateHierarchy(level, parentId) {
    const index = hierarchy.indexOf(level);

    if (index === -1) {
      throw new Error("Invalid hierarchy level.");
    }

    if (index === 0 && parentId) {
      throw new Error("Core Subjects cannot have a parent.");
    }

    if (index > 0 && !clean(parentId)) {
      throw new Error(
        level + " requires a parent record."
      );
    }

    return true;
  }

  /*
  CREATE EXPANSION PROPOSAL
  */

  function propose(input) {
    if (!input || typeof input !== "object") {
      throw new Error("Proposal data is required.");
    }

    const name = clean(input.name);
    const level = clean(input.level).toLowerCase();
    const parentId = clean(input.parentId);

    if (!name) {
      throw new Error("Proposal name is required.");
    }

    validateHierarchy(level, parentId);

    const proposal = {
      id: createId(),
      name,
      normalizedName: normalize(name),
      description: clean(input.description),
      level,
      parentId,

      aliases: Array.from(new Set(
        (input.aliases || [])
          .map(clean)
          .filter(Boolean)
      )),

      reasoning: clean(input.reasoning),

      connections: Array.isArray(input.connections)
        ? input.connections.map(connection => ({
            targetId: clean(connection.targetId),
            relationship: clean(connection.relationship),
            explanation: clean(connection.explanation)
          }))
        : [],

      evidence: Array.isArray(input.evidence)
        ? input.evidence.map(item => ({
            title: clean(item.title),
            url: clean(item.url),
            organization: clean(item.organization),
            notes: clean(item.notes)
          }))
        : [],

      status: "proposed",
      createdAt: new Date().toISOString(),
      reviewedAt: null,
      reviewNotes: ""
    };

    proposals.push(proposal);

    return proposal;
  }

  /*
  IDENTIFY POSSIBLE GAPS

  These are research candidates, not proof that
  the catalog is incomplete.
  */

  function analyzeCoverage(expectedAreas) {
    if (!Array.isArray(expectedAreas)) {
      throw new Error("Expected areas must be an array.");
    }

    const existing = knowledgeEngine.data.records;
    const findings = [];

    for (const area of expectedAreas) {
      const name = clean(area.name);

      if (!name) continue;

      const matches = existing.filter(record => {
        const recordName = normalize(record.name);
        const targetName = normalize(name);

        return recordName === targetName ||
          recordName.includes(targetName) ||
          targetName.includes(recordName);
      });

      findings.push({
        name,
        level: clean(area.level),
        parentId: clean(area.parentId),
        status: matches.length ? "possible-match" : "candidate-gap",
        matchingRecords: matches.map(record => ({
          id: record.id,
          name: record.name
        }))
      });
    }

    const report = {
      id: createId(),
      analyzedAt: new Date().toISOString(),
      totalAreas: findings.length,
      possibleMatches: findings.filter(
        item => item.status === "possible-match"
      ).length,
      candidateGaps: findings.filter(
        item => item.status === "candidate-gap"
      ).length,
      findings
    };

    gapReports.push(report);

    return report;
  }

  /*
  SUGGEST RELATED KNOWLEDGE

  Finds keyword overlaps to help researchers.
  It does not establish academic relationships.
  */

  function suggestConnections(proposalId) {
    const proposal = proposals.find(
      item => item.id === proposalId
    );

    if (!proposal) {
      throw new Error("Proposal not found.");
    }

    const words = new Set(
      normalize(proposal.name + " " + proposal.description)
        .split(" ")
        .filter(word => word.length > 3)
    );

    return knowledgeEngine.data.records
      .map(record => {
        const recordWords = normalize(
          record.name + " " + record.description
        ).split(" ");

        const overlap = recordWords.filter(
          word => words.has(word)
        );

        return {
          id: record.id,
          name: record.name,
          sharedKeywords: [...new Set(overlap)],
          matchCount: new Set(overlap).size
        };
      })
      .filter(item => item.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount);
  }

  /*
  LESSON OUTLINE GENERATOR

  Creates a structure only.
  It does not invent lesson facts or references.
  */

  function generateLessonOutline(input) {
    const title = clean(input.title);
    const topic = clean(input.topic);
    const level = clean(input.learningLevel);

    if (!title || !topic) {
      throw new Error("Lesson title and topic are required.");
    }

    return {
      title,
      topic,
      learningLevel: level || "Not specified",

      objectives: [
        "Explain the central concepts of the lesson.",
        "Identify important terms and definitions.",
        "Apply the concepts through relevant examples.",
        "Demonstrate understanding through practice."
      ],

      sections: [
        {
          title: "Introduction",
          purpose: "Introduce the lesson and its importance."
        },
        {
          title: "Prerequisite Knowledge",
          purpose: "Identify knowledge needed before studying."
        },
        {
          title: "Main Explanation",
          purpose: "Present concepts in a logical sequence."
        },
        {
          title: "Examples and Applications",
          purpose: "Show how the concepts are applied."
        },
        {
          title: "Key Terms",
          purpose: "Define important terminology."
        },
        {
          title: "Practice Activities",
          purpose: "Provide exercises and worked examples."
        },
        {
          title: "Knowledge Check",
          purpose: "Assess understanding."
        },
        {
          title: "Answers and Explanations",
          purpose: "Explain correct answers and reasoning."
        },
        {
          title: "References",
          purpose: "List reliable sources used to develop the lesson."
        }
      ],

      generationStatus: "outline-only",
      academicVerification: "not-verified",
      createdAt: new Date().toISOString()
    };
  }

  /*
  REVIEW MANAGEMENT
  */

  function updateProposal(proposalId, status, notes) {
    if (!statuses.includes(status)) {
      throw new Error("Invalid proposal status.");
    }

    const proposal = proposals.find(
      item => item.id === proposalId
    );

    if (!proposal) {
      throw new Error("Proposal not found.");
    }

    proposal.status = status;
    proposal.reviewNotes = clean(notes);
    proposal.reviewedAt = new Date().toISOString();

    return proposal;
  }

  function getReviewQueue() {
    return proposals.filter(proposal =>
      proposal.status !== "accepted" &&
      proposal.status !== "rejected"
    );
  }

  function getSummary() {
    const summary = {
      totalProposals: proposals.length,
      proposed: 0,
      researching: 0,
      underReview: 0,
      accepted: 0,
      rejected: 0,
      needsMoreEvidence: 0,
      gapReports: gapReports.length
    };

    for (const proposal of proposals) {
      const key = {
        proposed: "proposed",
        researching: "researching",
        "under-review": "underReview",
        accepted: "accepted",
        rejected: "rejected",
        "needs-more-evidence": "needsMoreEvidence"
      }[proposal.status];

      summary[key]++;
    }

    return summary;
  }

  /*
  AUDIT
  */

  function audit() {
    const issues = [];

    for (const proposal of proposals) {
      if (!proposal.name) {
        issues.push({
          type: "missing-name",
          id: proposal.id
        });
      }

      if (!hierarchy.includes(proposal.level)) {
        issues.push({
          type: "invalid-level",
          id: proposal.id
        });
      }

      if (
        proposal.status === "accepted" &&
        proposal.evidence.length === 0
      ) {
        issues.push({
          type: "accepted-without-evidence",
          id: proposal.id
        });
      }

      if (
        proposal.status === "accepted" &&
        proposal.evidence.length > 0
      ) {
        issues.push({
          type: "accepted-requires-evidence-review",
          id: proposal.id,
          severity: "warning"
        });
      }
    }

    return {
      passed: !issues.some(
        issue => issue.severity !== "warning"
      ),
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
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      proposals,
      gapReports
    }));
  }

  /*
  PUBLIC API
  */

  window.PELDRA_KNOWLEDGE_EXPANSION = Object.freeze({
    version: "1.0.0",

    hierarchy,

    propose,
    analyzeCoverage,
    suggestConnections,
    generateLessonOutline,

    updateProposal,
    getReviewQueue,

    getSummary,
    audit,
    export: exportData
  });

})();
