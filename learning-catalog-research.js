
/*
 * PELDRA — Learning Catalog Research & Coverage System
 * Version: 1.0.0
 *
 * Requires:
 *   learning-catalog-data.js
 *   learning-catalog-engine.js
 *
 * Features:
 *   - Source registry
 *   - Research tracking
 *   - Alias management
 *   - Interdisciplinary relationships
 *   - Expected coverage
 *   - Missing-content reports
 *   - Human verification workflow
 *
 * No AI calls.
 * No backend calls.
 * No browser storage.
 */

(function () {
  "use strict";

  if (window.PELDRA_RESEARCH_SYSTEM) {
    console.warn("Research system already loaded.");
    return;
  }

  const catalog = window.PELDRA_LEARNING_CATALOG;
  const engine = window.PELDRA_CATALOG_ENGINE;

  if (!catalog || !engine) {
    throw new Error(
      "Load the Learning Catalog data and engine first."
    );
  }

  const LEVELS = engine.levels;

  const STATUS = Object.freeze({
    NOT_RESEARCHED: "not-researched",
    RESEARCHING: "researching",
    UNDER_REVIEW: "under-review",
    VERIFIED: "verified",
    NEEDS_REVISION: "needs-revision",
    REJECTED: "rejected"
  });

  const VALID_STATUSES = Object.values(STATUS);

  const RELATIONSHIP_TYPES = Object.freeze([
    "interdisciplinary",
    "related-to",
    "prerequisite",
    "overlaps",
    "broader-than",
    "narrower-than",
    "part-of",
    "applied-in"
  ]);

  const state = {
    sources: [],
    researchRecords: [],
    aliases: [],
    relationships: [],
    coverageTargets: [],
    verificationHistory: []
  };

  function makeId(prefix, collection) {
    let number = collection.length + 1;
    let id;

    do {
      id = prefix + "-" + String(number).padStart(6, "0");
      number++;
    } while (collection.some(item => item.id === id));

    return id;
  }

  function clean(value) {
    return String(value ?? "").trim();
  }

  function normalize(value) {
    return clean(value)
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function requireRecord(recordId) {
    const record = engine.findById(recordId);

    if (!record) {
      throw new Error("Catalog record not found: " + recordId);
    }

    return record;
  }

  function findSource(sourceId) {
    return state.sources.find(source => source.id === sourceId) || null;
  }

  function findResearch(recordId) {
    return state.researchRecords.find(
      item => item.recordId === recordId
    ) || null;
  }

  function touch() {
    catalog.metadata.lastUpdated = new Date().toISOString();
  }

  // --------------------------------------------------
  // 1. SOURCE REGISTRY
  // --------------------------------------------------

  function registerSource(input) {
    if (!input || typeof input !== "object") {
      throw new Error("Source information is required.");
    }

    const title = clean(input.title);
    const url = clean(input.url);
    const publisher = clean(input.publisher);

    if (!title) {
      throw new Error("Source title is required.");
    }

    if (!url) {
      throw new Error("Source URL is required.");
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error("Source URL is invalid.");
    }

    if (!["https:", "http:"].includes(parsedUrl.protocol)) {
      throw new Error("Only HTTP and HTTPS sources are supported.");
    }

    const duplicate = state.sources.find(source =>
      source.url === url && source.title === title
    );

    if (duplicate) {
      return {
        created: false,
        duplicate: true,
        source: clone(duplicate)
      };
    }

    const source = {
      id: makeId("SOURCE", state.sources),
      title,
      publisher,
      author: clean(input.author),
      url,
      publicationDate: input.publicationDate || null,
      accessedAt: new Date().toISOString(),
      sourceType: clean(input.sourceType) || "reference",
      description: clean(input.description),
      reliabilityNotes: clean(input.reliabilityNotes),
      status: "unreviewed"
    };

    state.sources.push(source);
    touch();

    return {
      created: true,
      duplicate: false,
      source: clone(source)
    };
  }

  function reviewSource(sourceId, review) {
    const source = findSource(sourceId);

    if (!source) {
      throw new Error("Source not found.");
    }

    if (!review || typeof review !== "object") {
      throw new Error("Source review information is required.");
    }

    const allowed = [
      "unreviewed",
      "reviewed",
      "questionable",
      "rejected"
    ];

    if (!allowed.includes(review.status)) {
      throw new Error("Invalid source review status.");
    }

    source.status = review.status;
    source.reviewerNotes = clean(review.notes);
    source.reviewedAt = new Date().toISOString();

    touch();

    return clone(source);
  }

  function getSources() {
    return clone(state.sources);
  }

  // --------------------------------------------------
  // 2. RESEARCH RECORDS
  // --------------------------------------------------

  function beginResearch(recordId, notes = "") {
    const record = requireRecord(recordId);
    let research = findResearch(recordId);

    if (!research) {
      research = {
        id: makeId("RESEARCH", state.researchRecords),
        recordId,
        level: record.level,
        status: STATUS.RESEARCHING,
        notes: [],
        evidence: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      state.researchRecords.push(research);
    } else {
      research.status = STATUS.RESEARCHING;
      research.updatedAt = new Date().toISOString();
    }

    if (clean(notes)) {
      research.notes.push({
        text: clean(notes),
        addedAt: new Date().toISOString()
      });
    }

    touch();

    return clone(research);
  }

  function addResearchNote(recordId, note) {
    requireRecord(recordId);

    const text = clean(note);

    if (!text) {
      throw new Error("Research note cannot be empty.");
    }

    let research = findResearch(recordId);

    if (!research) {
      beginResearch(recordId);
      research = findResearch(recordId);
    }

    research.notes.push({
      text,
      addedAt: new Date().toISOString()
    });

    research.updatedAt = new Date().toISOString();
    touch();

    return clone(research);
  }

  function attachEvidence(recordId, input) {
    requireRecord(recordId);

    if (!input || typeof input !== "object") {
      throw new Error("Evidence information is required.");
    }

    const source = findSource(input.sourceId);

    if (!source) {
      throw new Error("Register the source before attaching evidence.");
    }

    const description = clean(input.description);

    if (!description) {
      throw new Error("Evidence description is required.");
    }

    let research = findResearch(recordId);

    if (!research) {
      beginResearch(recordId);
      research = findResearch(recordId);
    }

    const evidence = {
      id: makeId("EVIDENCE", research.evidence),
      sourceId: source.id,
      description,
      relevantSection: clean(input.relevantSection),
      supports: clean(input.supports),
      limitations: clean(input.limitations),
      addedAt: new Date().toISOString(),
      reviewStatus: "unreviewed"
    };

    research.evidence.push(evidence);
    research.updatedAt = new Date().toISOString();

    touch();

    return clone(evidence);
  }

  function reviewEvidence(recordId, evidenceId, review) {
    const research = findResearch(recordId);

    if (!research) {
      throw new Error("Research record not found.");
    }

    const evidence = research.evidence.find(
      item => item.id === evidenceId
    );

    if (!evidence) {
      throw new Error("Evidence record not found.");
    }

    const allowed = [
      "unreviewed",
      "supports",
      "partially-supports",
      "contradicts",
      "insufficient"
    ];

    if (!allowed.includes(review.status)) {
      throw new Error("Invalid evidence review status.");
    }

    evidence.reviewStatus = review.status;
    evidence.reviewerNotes = clean(review.notes);
    evidence.reviewedAt = new Date().toISOString();

    research.updatedAt = new Date().toISOString();
    touch();

    return clone(evidence);
  }

  function setResearchStatus(recordId, status, notes = "") {
    requireRecord(recordId);

    if (!VALID_STATUSES.includes(status)) {
      throw new Error("Invalid research status.");
    }

    let research = findResearch(recordId);

    if (!research) {
      beginResearch(recordId);
      research = findResearch(recordId);
    }

    // Academic verification must use the dedicated
    // human-review function.
    if (status === STATUS.VERIFIED) {
      throw new Error(
        "Use verifyRecord() for human-reviewed verification."
      );
    }

    research.status = status;
    research.updatedAt = new Date().toISOString();

    if (clean(notes)) {
      research.notes.push({
        text: clean(notes),
        addedAt: new Date().toISOString()
      });
    }

    touch();

    return clone(research);
  }

  // --------------------------------------------------
  // 3. HUMAN VERIFICATION WORKFLOW
  // --------------------------------------------------

  function submitForReview(recordId, notes = "") {
    const record = requireRecord(recordId);
    const research = findResearch(recordId);

    if (!research) {
      throw new Error("Research must begin before review.");
    }

    if (!research.evidence.length) {
      throw new Error("At least one evidence record is required.");
    }

    research.status = STATUS.UNDER_REVIEW;
    research.submittedAt = new Date().toISOString();
    research.updatedAt = new Date().toISOString();

    if (clean(notes)) {
      research.notes.push({
        text: clean(notes),
        addedAt: new Date().toISOString()
      });
    }

    touch();

    return {
      recordId,
      recordName: record.name || record.title,
      status: research.status,
      evidenceCount: research.evidence.length
    };
  }

  function verifyRecord(recordId, decision) {
    const record = requireRecord(recordId);
    const research = findResearch(recordId);

    if (!research || research.status !== STATUS.UNDER_REVIEW) {
      throw new Error(
        "Only records submitted for review can be verified."
      );
    }

    if (!decision || !clean(decision.reviewer)) {
      throw new Error("A reviewer identity or role is required.");
    }

    if (!clean(decision.notes)) {
      throw new Error("Verification notes are required.");
    }

    const acceptedEvidence = research.evidence.filter(item =>
      item.reviewStatus === "supports" ||
      item.reviewStatus === "partially-supports"
    );

    if (!acceptedEvidence.length) {
      throw new Error(
        "At least one evidence item must be reviewed as supporting."
      );
    }

    const outcome = decision.outcome;

    if (!["verified", "needs-revision", "rejected"].includes(outcome)) {
      throw new Error("Invalid verification outcome.");
    }

    research.status = outcome;
    research.reviewer = clean(decision.reviewer);
    research.verificationNotes = clean(decision.notes);
    research.updatedAt = new Date().toISOString();

    const history = {
      id: makeId("VERIFICATION", state.verificationHistory),
      recordId,
      outcome,
      reviewer: clean(decision.reviewer),
      notes: clean(decision.notes),
      evidenceIds: acceptedEvidence.map(item => item.id),
      decidedAt: new Date().toISOString()
    };

    state.verificationHistory.push(history);

    // Keep the catalog record's status synchronized.
    record.status = outcome;

    record.academicVerification =
      outcome === "verified" ? "human-reviewed" : outcome;

    record.verifiedAt =
      outcome === "verified" ? history.decidedAt : null;

    touch();

    return clone(history);
  }

  // --------------------------------------------------
  // 4. ALIAS MANAGEMENT
  // --------------------------------------------------

  function addAlias(recordId, alias, reason = "") {
    const record = requireRecord(recordId);
    const value = clean(alias);

    if (!value) {
      throw new Error("Alias cannot be empty.");
    }

    const key = normalize(value);

    const duplicate = state.aliases.find(item =>
      item.recordId === recordId &&
      normalize(item.value) === key
    );

    if (duplicate) {
      return {
        created: false,
        duplicate: true,
        alias: clone(duplicate)
      };
    }

    const entry = {
      id: makeId("ALIAS", state.aliases),
      recordId,
      value,
      normalizedValue: key,
      reason: clean(reason),
      status: "proposed",
      createdAt: new Date().toISOString()
    };

    state.aliases.push(entry);

    if (!Array.isArray(record.aliases)) {
      record.aliases = [];
    }

    if (!record.aliases.some(item => normalize(item) === key)) {
      record.aliases.push(value);
    }

    touch();

    return {
      created: true,
      duplicate: false,
      alias: clone(entry)
    };
  }

  function reviewAlias(aliasId, status, notes = "") {
    const alias = state.aliases.find(item => item.id === aliasId);

    if (!alias) {
      throw new Error("Alias not found.");
    }

    if (!["proposed", "accepted", "rejected"].includes(status)) {
      throw new Error("Invalid alias status.");
    }

    alias.status = status;
    alias.reviewNotes = clean(notes);
    alias.reviewedAt = new Date().toISOString();

    touch();

    return clone(alias);
  }

  // --------------------------------------------------
  // 5. INTERDISCIPLINARY RELATIONSHIPS
  // --------------------------------------------------

  function addRelationship(fromId, toId, type, description = "") {
    const from = requireRecord(fromId);
    const to = requireRecord(toId);

    if (fromId === toId) {
      throw new Error("A record cannot relate to itself.");
    }

    if (!RELATIONSHIP_TYPES.includes(type)) {
      throw new Error("Unsupported relationship type.");
    }

    const duplicate = state.relationships.find(item =>
      item.fromId === fromId &&
      item.toId === toId &&
      item.type === type
    );

    if (duplicate) {
      return {
        created: false,
        duplicate: true,
        relationship: clone(duplicate)
      };
    }

    const relationship = {
      id: makeId("RELATION", state.relationships),
      fromId,
      toId,
      fromName: from.name || from.title,
      toName: to.name || to.title,
      type,
      description: clean(description),
      status: "proposed",
      createdAt: new Date().toISOString()
    };

    state.relationships.push(relationship);
    touch();

    return {
      created: true,
      duplicate: false,
      relationship: clone(relationship)
    };
  }

  function reviewRelationship(id, status, notes = "") {
    const relationship = state.relationships.find(
      item => item.id === id
    );

    if (!relationship) {
      throw new Error("Relationship not found.");
    }

    if (!["proposed", "accepted", "rejected"].includes(status)) {
      throw new Error("Invalid relationship status.");
    }

    relationship.status = status;
    relationship.reviewNotes = clean(notes);
    relationship.reviewedAt = new Date().toISOString();

    touch();

    return clone(relationship);
  }

  function getRelationships(recordId) {
    requireRecord(recordId);

    return clone(state.relationships.filter(item =>
      item.fromId === recordId || item.toId === recordId
    ));
  }

  // --------------------------------------------------
  // 6. EXPECTED COVERAGE
  // --------------------------------------------------

  function registerCoverageTarget(input) {
    if (!input || typeof input !== "object") {
      throw new Error("Coverage target information is required.");
    }

    if (!LEVELS.includes(input.level)) {
      throw new Error("Invalid catalog level.");
    }

    const name = clean(input.name);

    if (!name) {
      throw new Error("Coverage target name is required.");
    }

    const key = normalize(name);

    const duplicate = state.coverageTargets.find(item =>
      item.level === input.level &&
      normalize(item.name) === key
    );

    if (duplicate) {
      return {
        created: false,
        duplicate: true,
        target: clone(duplicate)
      };
    }

    const target = {
      id: makeId("COVERAGE", state.coverageTargets),
      level: input.level,
      name,
      description: clean(input.description),
      parentId: clean(input.parentId) || null,
      sourceId: clean(input.sourceId) || null,
      status: "expected",
      createdAt: new Date().toISOString()
    };

    if (target.parentId) {
      requireRecord(target.parentId);
    }

    if (target.sourceId && !findSource(target.sourceId)) {
      throw new Error("Coverage source does not exist.");
    }

    state.coverageTargets.push(target);
    touch();

    return {
      created: true,
      duplicate: false,
      target: clone(target)
    };
  }

  function reviewCoverageTarget(targetId, status, notes = "") {
    const target = state.coverageTargets.find(
      item => item.id === targetId
    );

    if (!target) {
      throw new Error("Coverage target not found.");
    }

    if (!["expected", "identified", "covered", "not-applicable"].includes(status)) {
      throw new Error("Invalid coverage status.");
    }

    target.status = status;
    target.reviewNotes = clean(notes);
    target.reviewedAt = new Date().toISOString();

    touch();

    return clone(target);
  }

  // --------------------------------------------------
  // 7. COVERAGE AND RESEARCH REPORTS
  // --------------------------------------------------

  function getRecordResearchStatus(recordId) {
    const research = findResearch(recordId);

    return research ? research.status : STATUS.NOT_RESEARCHED;
  }

  function getResearchReport() {
    const records = [];

    for (const level of LEVELS) {
      for (const record of catalog[level]) {
        const research = findResearch(record.id);

        records.push({
          recordId: record.id,
          name: record.name || record.title,
          level,
          status: research ? research.status : STATUS.NOT_RESEARCHED,
          evidenceCount: research ? research.evidence.length : 0,
          notesCount: research ? research.notes.length : 0
        });
      }
    }

    const counts = {};

    for (const status of VALID_STATUSES) {
      counts[status] = records.filter(
        item => item.status === status
      ).length;
    }

    return {
      totalRecords: records.length,
      researchedRecords: records.filter(item =>
        item.status !== STATUS.NOT_RESEARCHED
      ).length,
      counts,
      records
    };
  }

  function getCoverageReport() {
    const targets = state.coverageTargets.map(target => {
      let matches = [];

      if (target.parentId) {
        const childLevel = target.level;

        const parentField = {
          subjects: "coreSubjectId",
          coreTopics: "subjectId",
          topics: "coreTopicId",
          lessons: "topicId"
        }[childLevel];

        matches = catalog[childLevel].filter(record =>
          record[parentField] === target.parentId &&
          normalize(record.name || record.title) === normalize(target.name)
        );
      } else {
        matches = catalog[target.level].filter(record =>
          normalize(record.name || record.title) === normalize(target.name)
        );
      }

      return {
        ...target,
        matchingRecordIds: matches.map(item => item.id),
        present: matches.length > 0
      };
    });

    const missing = targets.filter(target =>
      !target.present &&
      target.status !== "not-applicable"
    );

    const present = targets.filter(target => target.present);

    return {
      totalExpected: targets.length,
      present: present.length,
      missing: missing.length,
      notApplicable: targets.filter(
        item => item.status === "not-applicable"
      ).length,
      targets,
      missingTargets: missing
    };
  }

  function getVerificationQueue() {
    return clone(state.researchRecords.filter(item =>
      item.status === STATUS.UNDER_REVIEW
    ));
  }

  function getUnresearchedRecords() {
    const results = [];

    for (const level of LEVELS) {
      for (const record of catalog[level]) {
        if (!findResearch(record.id)) {
          results.push({
            id: record.id,
            name: record.name || record.title,
            level
          });
        }
      }
    }

    return results;
  }

  function getUnverifiedRecords() {
    return clone(getResearchReport().records.filter(item =>
      item.status !== STATUS.VERIFIED
    ));
  }

  function getDuplicateAliasCandidates() {
    const groups = new Map();

    for (const alias of state.aliases) {
      const key = normalize(alias.value);

      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(alias);
    }

    return Array.from(groups.entries())
      .filter(([, items]) => new Set(items.map(item => item.recordId)).size > 1)
      .map(([normalizedValue, items]) => ({
        normalizedValue,
        aliases: clone(items)
      }));
  }

  function getAudit() {
    const structural = engine.validate();
    const research = getResearchReport();
    const coverage = getCoverageReport();

    return {
      generatedAt: new Date().toISOString(),
      structural,
      research,
      coverage,
      sources: {
        total: state.sources.length,
        reviewed: state.sources.filter(
          item => item.status === "reviewed"
        ).length,
        unreviewed: state.sources.filter(
          item => item.status === "unreviewed"
        ).length
      },
      aliases: {
        total: state.aliases.length,
        proposed: state.aliases.filter(
          item => item.status === "proposed"
        ).length
      },
      relationships: {
        total: state.relationships.length,
        proposed: state.relationships.filter(
          item => item.status === "proposed"
        ).length,
        accepted: state.relationships.filter(
          item => item.status === "accepted"
        ).length
      },
      warnings: [
        "Coverage results only measure registered expectations.",
        "Unregistered fields may still be missing.",
        "A URL does not prove that a source supports a claim.",
        "Automated checks cannot establish academic accuracy.",
        "Human review is required for academic verification."
      ]
    };
  }

  // --------------------------------------------------
  // 8. EXPORT
  // --------------------------------------------------

  function exportResearchData() {
    return clone({
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      sources: state.sources,
      researchRecords: state.researchRecords,
      aliases: state.aliases,
      relationships: state.relationships,
      coverageTargets: state.coverageTargets,
      verificationHistory: state.verificationHistory
    });
  }

  function exportCompleteReport() {
    return clone({
      catalog: {
        version: catalog.version,
        counts: engine.getCoverageReport().counts
      },
      audit: getAudit(),
      researchData: exportResearchData()
    });
  }

  // --------------------------------------------------
  // 9. PUBLIC API
  // --------------------------------------------------

  window.PELDRA_RESEARCH_SYSTEM = Object.freeze({
    version: "1.0.0",
    statuses: STATUS,
    relationshipTypes: RELATIONSHIP_TYPES,

    registerSource,
    reviewSource,
    getSources,

    beginResearch,
    addResearchNote,
    attachEvidence,
    reviewEvidence,
    setResearchStatus,

    submitForReview,
    verifyRecord,

    addAlias,
    reviewAlias,

    addRelationship,
    reviewRelationship,
    getRelationships,

    registerCoverageTarget,
    reviewCoverageTarget,

    getRecordResearchStatus,
    getResearchReport,
    getCoverageReport,
    getVerificationQueue,
    getUnresearchedRecords,
    getUnverifiedRecords,
    getDuplicateAliasCandidates,
    getAudit,

    exportResearchData,
    exportCompleteReport
  });

  console.info(
    "PELDRA Research & Coverage System loaded."
  );
})();
