
/*
 * PELDRA — Learning Catalog Expansion System
 * Version: 1.0.0
 *
 * Requires:
 *   learning-catalog-data.js
 *   learning-catalog-engine.js
 *   learning-catalog-manager.js
 *   learning-catalog-research.js (optional)
 *
 * Proposals are reviewed before insertion.
 * No AI calls or external research.
 */

(function () {
  "use strict";

  if (window.PELDRA_CATALOG_EXPANSION) return;

  const engine = window.PELDRA_CATALOG_ENGINE;
  const manager = window.PELDRA_CATALOG_MANAGER;

  if (!engine || !manager) {
    throw new Error(
      "Load the catalog engine and manager first."
    );
  }

  const LEVELS = engine.levels;

  const PARENTS = {
    coreSubjects: null,
    subjects: {
      level: "coreSubjects",
      field: "coreSubjectId"
    },
    coreTopics: {
      level: "subjects",
      field: "subjectId"
    },
    topics: {
      level: "coreTopics",
      field: "coreTopicId"
    },
    lessons: {
      level: "topics",
      field: "topicId"
    }
  };

  const PROPOSAL_STATUSES = [
    "proposed",
    "under-review",
    "approved",
    "rejected",
    "needs-revision",
    "withdrawn"
  ];

  const proposals = [];
  const relationshipProposals = [];
  const decisions = [];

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

  function makeId(prefix, collection) {
    let number = collection.length + 1;
    let id;

    do {
      id = prefix + "-" + String(number).padStart(6, "0");
      number++;
    } while (collection.some(item => item.id === id));

    return id;
  }

  function timestamp() {
    return new Date().toISOString();
  }

  function requireLevel(level) {
    if (!LEVELS.includes(level)) {
      throw new Error("Invalid catalog level: " + level);
    }
  }

  function findProposal(id) {
    return proposals.find(item => item.id === id) || null;
  }

  function findRelationshipProposal(id) {
    return relationshipProposals.find(
      item => item.id === id
    ) || null;
  }

  function validateProposal(level, data) {
    const errors = [];

    requireLevel(level);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return ["Proposal data must be an object."];
    }

    if (!clean(data.name || data.title)) {
      errors.push("A name or title is required.");
    }

    const parentConfig = PARENTS[level];

    if (parentConfig) {
      const parentId = clean(data[parentConfig.field]);
      const parent = engine.findById(parentId);

      if (!parent) {
        errors.push("Parent record does not exist.");
      } else if (parent.level !== parentConfig.level) {
        errors.push("Parent is at the wrong hierarchy level.");
      }
    }

    for (const field of ["aliases", "keywords", "references"]) {
      if (data[field] !== undefined && !Array.isArray(data[field])) {
        errors.push(field + " must be an array.");
      }
    }

    return errors;
  }

  function findDuplicateCandidates(level, data) {
    const name = normalize(data.name || data.title);

    if (!name) return [];

    const results = manager.list(level).records;

    const exact = results.filter(record =>
      normalize(record.name || record.title) === name
    );

    const similar = results.filter(record => {
      const existing = normalize(record.name || record.title);

      return existing &&
        existing !== name &&
        (
          existing.includes(name) ||
          name.includes(existing)
        );
    });

    return {
      exact: clone(exact),
      similar: clone(similar)
    };
  }

  function propose(level, data, options = {}) {
    const errors = validateProposal(level, data);

    if (errors.length) {
      throw new Error(errors.join(" "));
    }

    const duplicateCandidates = findDuplicateCandidates(level, data);

    const proposal = {
      id: makeId("PROPOSAL", proposals),
      type: "catalog-entry",
      level,
      data: clone(data),
      status: "proposed",
      priority: options.priority || "normal",
      rationale: clean(options.rationale),
      suggestedSources: clone(options.suggestedSources || []),
      duplicateCandidates,
      createdAt: timestamp(),
      updatedAt: timestamp(),
      reviewHistory: []
    };

    proposals.push(proposal);

    return clone(proposal);
  }

  function proposeMany(items) {
    if (!Array.isArray(items)) {
      throw new Error("Bulk proposals must be an array.");
    }

    const created = [];
    const rejected = [];

    items.forEach((item, index) => {
      try {
        created.push({
          index,
          proposal: propose(item.level, item.data, item.options || {})
        });
      } catch (error) {
        rejected.push({
          index,
          level: item.level,
          message: error.message
        });
      }
    });

    return {
      proposedCount: created.length,
      rejectedCount: rejected.length,
      created,
      rejected
    };
  }

  function submitForReview(id, reviewerNotes = "") {
    const proposal = findProposal(id);

    if (!proposal) {
      throw new Error("Proposal not found.");
    }

    if (!["proposed", "needs-revision"].includes(proposal.status)) {
      throw new Error("Proposal cannot be submitted in its current state.");
    }

    proposal.status = "under-review";
    proposal.updatedAt = timestamp();

    proposal.reviewHistory.push({
      action: "submitted",
      notes: clean(reviewerNotes),
      at: timestamp()
    });

    return clone(proposal);
  }

  function recordDecision(proposal, decision, reviewer, notes) {
    const entry = {
      id: makeId("DECISION", decisions),
      proposalId: proposal.id,
      decision,
      reviewer: clean(reviewer),
      notes: clean(notes),
      decidedAt: timestamp()
    };

    decisions.push(entry);

    proposal.reviewHistory.push({
      action: decision,
      reviewer: entry.reviewer,
      notes: entry.notes,
      at: entry.decidedAt
    });

    proposal.updatedAt = entry.decidedAt;

    return entry;
  }

  function review(id, decision) {
    const proposal = findProposal(id);

    if (!proposal) {
      throw new Error("Proposal not found.");
    }

    if (proposal.status !== "under-review") {
      throw new Error("Proposal must be under review first.");
    }

    if (!decision || !clean(decision.reviewer)) {
      throw new Error("Reviewer identity or role is required.");
    }

    if (!clean(decision.notes)) {
      throw new Error("Review notes are required.");
    }

    const allowed = [
      "approved",
      "rejected",
      "needs-revision"
    ];

    if (!allowed.includes(decision.outcome)) {
      throw new Error("Invalid review decision.");
    }

    if (decision.outcome === "approved") {
      const errors = validateProposal(proposal.level, proposal.data);

      if (errors.length) {
        throw new Error(
          "Proposal needs correction: " + errors.join(" ")
        );
      }

      const duplicateCandidates = findDuplicateCandidates(
        proposal.level,
        proposal.data
      );

      if (duplicateCandidates.exact.length &&
          !decision.confirmPossibleDuplicate) {
        throw new Error(
          "An exact-name match exists. Review it before approving."
        );
      }
    }

    proposal.status = decision.outcome;

    const history = recordDecision(
      proposal,
      decision.outcome,
      decision.reviewer,
      decision.notes
    );

    return {
      proposal: clone(proposal),
      decision: clone(history)
    };
  }

  function publish(id, options = {}) {
    const proposal = findProposal(id);

    if (!proposal) {
      throw new Error("Proposal not found.");
    }

    if (proposal.status !== "approved") {
      throw new Error("Only approved proposals can be published.");
    }

    if (proposal.publishedRecordId) {
      throw new Error("Proposal has already been published.");
    }

    const record = manager.create(proposal.level, {
      ...clone(proposal.data),
      status: "draft",
      academicVerification: "not-verified"
    });

    proposal.publishedRecordId = record.id;
    proposal.publishedAt = timestamp();

    proposal.reviewHistory.push({
      action: "published",
      recordId: record.id,
      notes: clean(options.notes),
      at: proposal.publishedAt
    });

    return {
      proposalId: id,
      record,
      academicVerification: "not-verified"
    };
  }

  function withdraw(id, reason = "") {
    const proposal = findProposal(id);

    if (!proposal) {
      throw new Error("Proposal not found.");
    }

    if (proposal.status === "approved" &&
        proposal.publishedRecordId) {
      throw new Error(
        "Published proposals cannot be withdrawn. Manage the catalog record instead."
      );
    }

    proposal.status = "withdrawn";
    proposal.updatedAt = timestamp();

    proposal.reviewHistory.push({
      action: "withdrawn",
      notes: clean(reason),
      at: timestamp()
    });

    return clone(proposal);
  }

  // --------------------------------------------------
  // INTERDISCIPLINARY RELATIONSHIP PROPOSALS
  // --------------------------------------------------

  const RELATIONSHIP_TYPES = [
    "interdisciplinary",
    "related-to",
    "prerequisite",
    "overlaps",
    "broader-than",
    "narrower-than",
    "part-of",
    "applied-in"
  ];

  function proposeRelationship(input) {
    if (!input || typeof input !== "object") {
      throw new Error("Relationship information is required.");
    }

    const from = engine.findById(input.fromId);
    const to = engine.findById(input.toId);

    if (!from || !to) {
      throw new Error("Both catalog records must exist.");
    }

    if (input.fromId === input.toId) {
      throw new Error("A record cannot relate to itself.");
    }

    if (!RELATIONSHIP_TYPES.includes(input.type)) {
      throw new Error("Invalid relationship type.");
    }

    const duplicate = relationshipProposals.some(item =>
      item.fromId === input.fromId &&
      item.toId === input.toId &&
      item.type === input.type &&
      item.status !== "rejected"
    );

    if (duplicate) {
      throw new Error("This relationship has already been proposed.");
    }

    const proposal = {
      id: makeId("REL-PROPOSAL", relationshipProposals),
      fromId: input.fromId,
      toId: input.toId,
      type: input.type,
      description: clean(input.description),
      status: "proposed",
      createdAt: timestamp(),
      updatedAt: timestamp(),
      reviewHistory: []
    };

    relationshipProposals.push(proposal);

    return clone(proposal);
  }

  function reviewRelationship(id, decision) {
    const proposal = findRelationshipProposal(id);

    if (!proposal) {
      throw new Error("Relationship proposal not found.");
    }

    if (!decision || !clean(decision.reviewer) ||
        !clean(decision.notes)) {
      throw new Error("Reviewer and review notes are required.");
    }

    if (!["accepted", "rejected", "needs-revision"].includes(decision.outcome)) {
      throw new Error("Invalid relationship decision.");
    }

    proposal.status = decision.outcome;
    proposal.updatedAt = timestamp();

    proposal.reviewHistory.push({
      outcome: decision.outcome,
      reviewer: clean(decision.reviewer),
      notes: clean(decision.notes),
      at: timestamp()
    });

    return clone(proposal);
  }

  function publishRelationship(id, researchSystem) {
    const proposal = findRelationshipProposal(id);

    if (!proposal) {
      throw new Error("Relationship proposal not found.");
    }

    if (proposal.status !== "accepted") {
      throw new Error("Relationship must be accepted first.");
    }

    const research = researchSystem ||
      window.PELDRA_RESEARCH_SYSTEM;

    if (!research || typeof research.addRelationship !== "function") {
      throw new Error(
        "Load the research system before publishing relationships."
      );
    }

    const result = research.addRelationship(
      proposal.fromId,
      proposal.toId,
      proposal.type,
      proposal.description
    );

    proposal.publishedAt = timestamp();

    return result;
  }

  // --------------------------------------------------
  // REPORTING AND SEARCH
  // --------------------------------------------------

  function getProposal(id) {
    const proposal = findProposal(id);
    return proposal ? clone(proposal) : null;
  }

  function listProposals(filters = {}) {
    let results = proposals.slice();

    for (const field of ["level", "status", "priority", "type"]) {
      if (filters[field]) {
        results = results.filter(
          item => item[field] === filters[field]
        );
      }
    }

    if (filters.query) {
      const query = normalize(filters.query);

      results = results.filter(item =>
        normalize(JSON.stringify(item.data)).includes(query) ||
        normalize(item.rationale).includes(query)
      );
    }

    return {
      total: results.length,
      proposals: clone(results)
    };
  }

  function getReviewQueue() {
    return listProposals({
      status: "under-review"
    }).proposals;
  }

  function getRelationshipQueue() {
    return clone(relationshipProposals.filter(item =>
      item.status === "proposed"
    ));
  }

  function getExpansionReport() {
    const byLevel = {};

    for (const level of LEVELS) {
      byLevel[level] = {
        proposed: proposals.filter(
          item => item.level === level && item.status === "proposed"
        ).length,
        underReview: proposals.filter(
          item => item.level === level && item.status === "under-review"
        ).length,
        approved: proposals.filter(
          item => item.level === level && item.status === "approved"
        ).length,
        published: proposals.filter(
          item => item.level === level && item.publishedRecordId
        ).length,
        rejected: proposals.filter(
          item => item.level === level && item.status === "rejected"
        ).length
      };
    }

    return {
      totalProposals: proposals.length,
      totalRelationshipProposals: relationshipProposals.length,
      totalDecisions: decisions.length,
      byLevel,
      reviewQueue: getReviewQueue().length,
      relationshipQueue: getRelationshipQueue().length
    };
  }

  function exportAll() {
    return clone({
      version: "1.0.0",
      exportedAt: timestamp(),
      proposals,
      relationshipProposals,
      decisions
    });
  }

  window.PELDRA_CATALOG_EXPANSION = Object.freeze({
    version: "1.0.0",
    statuses: PROPOSAL_STATUSES,
    relationshipTypes: RELATIONSHIP_TYPES,

    propose,
    proposeMany,
    submitForReview,
    review,
    publish,
    withdraw,

    proposeRelationship,
    reviewRelationship,
    publishRelationship,

    getProposal,
    listProposals,
    getReviewQueue,
    getRelationshipQueue,
    getExpansionReport,

    export: exportAll
  });

})();
