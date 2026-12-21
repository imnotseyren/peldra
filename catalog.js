
/*
=========================================================
 PELDRA UNIVERSAL KNOWLEDGE CATALOG
 Version: 1.0.1

 HIERARCHY:
 Core Subject
   -> Subject
      -> Core Topic
         -> Topic
            -> Individual Lessons

 No arbitrary limits.
 No persistent browser storage.
=========================================================
*/

(function () {
  "use strict";

  const catalog = {
    name: "PELDRA Universal Knowledge Catalog",
    version: "1.0.1",
    hierarchy: [
      "coreSubject",
      "subject",
      "coreTopic",
      "topic",
      "lesson"
    ],
    coreSubjects: []
  };

  const childCollections = {
    coreSubject: "subjects",
    subject: "coreTopics",
    coreTopic: "topics",
    topic: "lessons"
  };

  const nextType = {
    coreSubject: "subject",
    subject: "coreTopic",
    coreTopic: "topic",
    topic: "lesson"
  };

  const parentTypes = {
    subject: "coreSubject",
    coreTopic: "subject",
    topic: "coreTopic",
    lesson: "topic"
  };

  const validStatuses = [
    "not-reviewed",
    "researching",
    "in-progress",
    "reviewed",
    "verified"
  ];

  function validateData(type, data) {
    if (!data || typeof data !== "object") {
      throw new Error("Catalog entry must be an object.");
    }

    if (
      typeof data.id !== "string" ||
      !data.id.trim()
    ) {
      throw new Error("Every entry requires a unique ID.");
    }

    if (
      typeof data.name !== "string" ||
      !data.name.trim()
    ) {
      throw new Error("Every entry requires a name.");
    }

    if (
      data.references !== undefined &&
      !Array.isArray(data.references)
    ) {
      throw new Error("References must be an array.");
    }

    if (
      data.aliases !== undefined &&
      !Array.isArray(data.aliases)
    ) {
      throw new Error("Aliases must be an array.");
    }

    if (
      data.relatedIds !== undefined &&
      !Array.isArray(data.relatedIds)
    ) {
      throw new Error("Related IDs must be an array.");
    }

    if (
      data.coverageStatus &&
      !validStatuses.includes(data.coverageStatus)
    ) {
      throw new Error("Invalid coverage status.");
    }

    if (type === "lesson") {
      const lessonArrays = [
        "learningObjectives",
        "keyTerms",
        "examples",
        "practiceActivities",
        "knowledgeChecks",
        "answersAndExplanations"
      ];

      for (const field of lessonArrays) {
        if (
          data[field] !== undefined &&
          !Array.isArray(data[field])
        ) {
          throw new Error(field + " must be an array.");
        }
      }
    }
  }

  function createNode(type, data) {
    validateData(type, data);

    const node = {
      id: data.id.trim(),
      name: data.name.trim(),
      description: data.description || "",
      aliases: data.aliases || [],
      relatedIds: data.relatedIds || [],
      references: data.references || [],
      coverageStatus:
        data.coverageStatus || "not-reviewed"
    };

    if (type === "lesson") {
      Object.assign(node, {
        learningObjectives: data.learningObjectives || [],
        keyTerms: data.keyTerms || [],
        explanation: data.explanation || "",
        examples: data.examples || [],
        practiceActivities: data.practiceActivities || [],
        knowledgeChecks: data.knowledgeChecks || [],
        answersAndExplanations:
          data.answersAndExplanations || []
      });
    }

    if (childCollections[type]) {
      node[childCollections[type]] = [];
    }

    return node;
  }

  function findById(id) {
    function search(nodes, type) {
      for (const node of nodes) {
        if (node.id === id) {
          return { node, type };
        }

        const collection = childCollections[type];

        if (collection && node[collection]) {
          const result = search(
            node[collection],
            nextType[type]
          );

          if (result) return result;
        }
      }

      return null;
    }

    return search(catalog.coreSubjects, "coreSubject");
  }

  function idExists(id) {
    return Boolean(findById(id));
  }

  function addCoreSubject(data) {
    if (!data || !data.id || !data.name) {
      throw new Error("Core Subject requires an ID and name.");
    }

    if (idExists(data.id)) {
      throw new Error("Duplicate ID: " + data.id);
    }

    const node = createNode("coreSubject", data);

    catalog.coreSubjects.push(node);

    return node;
  }

  function addChild(parentId, type, data) {
    if (!parentTypes[type]) {
      throw new Error("Unknown catalog entry type: " + type);
    }

    const parent = findById(parentId);

    if (!parent) {
      throw new Error("Parent not found: " + parentId);
    }

    if (parent.type !== parentTypes[type]) {
      throw new Error(
        "Incorrect parent type. Expected " +
        parentTypes[type] +
        ", received " +
        parent.type
      );
    }

    if (idExists(data && data.id)) {
      throw new Error("Duplicate ID: " + data.id);
    }

    const node = createNode(type, data);

    const collection = childCollections[parent.type];

    parent.node[collection].push(node);

    return node;
  }

  function addSubject(coreSubjectId, data) {
    return addChild(coreSubjectId, "subject", data);
  }

  function addCoreTopic(subjectId, data) {
    return addChild(subjectId, "coreTopic", data);
  }

  function addTopic(coreTopicId, data) {
    return addChild(coreTopicId, "topic", data);
  }

  function addLesson(topicId, data) {
    return addChild(topicId, "lesson", data);
  }

  function getSummary() {
    const counts = {
      coreSubjects: 0,
      subjects: 0,
      coreTopics: 0,
      topics: 0,
      lessons: 0
    };

    function count(nodes, type) {
      for (const node of nodes) {
        const countKey = {
          coreSubject: "coreSubjects",
          subject: "subjects",
          coreTopic: "coreTopics",
          topic: "topics",
          lesson: "lessons"
        }[type];

        counts[countKey]++;

        const collection = childCollections[type];

        if (collection) {
          count(node[collection], nextType[type]);
        }
      }
    }

    count(catalog.coreSubjects, "coreSubject");

    return counts;
  }

  function auditCatalog() {
    const issues = [];
    const seenIds = new Set();
    const allIds = new Set();

    function inspect(nodes, type, path) {
      for (const node of nodes) {
        const currentPath = path + " / " + node.name;

        if (!node.id || !node.name) {
          issues.push({
            type: "missing-information",
            path: currentPath,
            message: "Missing ID or name."
          });
        }

        if (seenIds.has(node.id)) {
          issues.push({
            type: "duplicate-id",
            path: currentPath,
            message: "Duplicate ID: " + node.id
          });
        }

        seenIds.add(node.id);
        allIds.add(node.id);

        if (!node.references || node.references.length === 0) {
          issues.push({
            type: "missing-references",
            path: currentPath,
            message: "No references recorded."
          });
        }

        if (node.coverageStatus !== "verified") {
          issues.push({
            type: "not-verified",
            path: currentPath,
            message: "Entry has not been verified."
          });
        }

        const collection = childCollections[type];

        if (collection) {
          const children = node[collection] || [];

          if (children.length === 0) {
            issues.push({
              type: "empty-section",
              path: currentPath,
              message: "No entries under " + collection + "."
            });
          }

          inspect(
            children,
            nextType[type],
            currentPath
          );
        }
      }
    }

    inspect(catalog.coreSubjects, "coreSubject", "PELDRA");

    function checkRelations(nodes, type) {
      for (const node of nodes) {
        for (const relatedId of node.relatedIds || []) {
          if (!allIds.has(relatedId)) {
            issues.push({
              type: "broken-relationship",
              path: node.name,
              message: "Related ID not found: " + relatedId
            });
          }
        }

        const collection = childCollections[type];

        if (collection) {
          checkRelations(
            node[collection] || [],
            nextType[type]
          );
        }
      }
    }

    checkRelations(catalog.coreSubjects, "coreSubject");

    return {
      passed: issues.length === 0,
      issueCount: issues.length,
      issues,
      counts: getSummary()
    };
  }

  function exportCatalog() {
    return JSON.parse(JSON.stringify(catalog));
  }

  function getChildren(id) {
    const result = findById(id);

    if (!result) return null;

    const collection = childCollections[result.type];

    if (!collection) return [];

    return result.node[collection];
  }

  function searchCatalog(query) {
    if (typeof query !== "string" || !query.trim()) {
      return [];
    }

    const term = query.toLowerCase().trim();
    const results = [];

    function search(nodes, type, path) {
      for (const node of nodes) {
        const currentPath = [...path, node.name];

        const searchableText = [
          node.name,
          node.description,
          ...(node.aliases || [])
        ].join(" ").toLowerCase();

        if (searchableText.includes(term)) {
          results.push({
            id: node.id,
            name: node.name,
            type,
            path: currentPath
          });
        }

        const collection = childCollections[type];

        if (collection) {
          search(
            node[collection],
            nextType[type],
            currentPath
          );
        }
      }
    }

    search(catalog.coreSubjects, "coreSubject", []);

    return results;
  }

  window.PELDRA_CATALOG = Object.freeze({
    data: catalog,
    addCoreSubject,
    addSubject,
    addCoreTopic,
    addTopic,
    addLesson,
    findById,
    getChildren,
    getSummary,
    search: searchCatalog,
    audit: auditCatalog,
    export: exportCatalog
  });

})();
