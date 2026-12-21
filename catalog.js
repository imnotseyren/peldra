
/*
  PELDRA UNIVERSAL KNOWLEDGE CATALOG
  Version: 1.0.0

  Hierarchy:
  Core Subject
    -> Subject
      -> Core Topic
        -> Topic
          -> Lessons

  No fixed category limits.
  No browser storage.
*/

(function () {
  "use strict";

  const catalog = {
    name: "PELDRA Universal Knowledge Catalog",
    version: "1.0.0",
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

  const parentTypes = {
    subject: "coreSubject",
    coreTopic: "subject",
    topic: "coreTopic",
    lesson: "topic"
  };

  function createNode(type, data) {
    return {
      id: data.id,
      name: data.name,
      description: data.description || "",
      aliases: Array.isArray(data.aliases) ? data.aliases : [],
      relatedIds: Array.isArray(data.relatedIds)
        ? data.relatedIds
        : [],
      references: Array.isArray(data.references)
        ? data.references
        : [],
      coverageStatus: data.coverageStatus || "not-reviewed",
      ...(type === "lesson"
        ? {
            learningObjectives: data.learningObjectives || [],
            keyTerms: data.keyTerms || [],
            explanation: data.explanation || "",
            examples: data.examples || [],
            practiceActivities: data.practiceActivities || [],
            knowledgeChecks: data.knowledgeChecks || [],
            answersAndExplanations:
              data.answersAndExplanations || []
          }
        : {}),
      ...(childCollections[type]
        ? { [childCollections[type]]: [] }
        : {})
    };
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
            parentTypes[type] || "coreSubject"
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

  function addChild(parentId, type, data) {
    if (!data || !data.id || !data.name) {
      throw new Error("Every catalog entry needs an ID and name.");
    }

    if (idExists(data.id)) {
      throw new Error("Duplicate catalog ID: " + data.id);
    }

    const parent = findById(parentId);

    if (!parent) {
      throw new Error("Parent not found: " + parentId);
    }

    if (parent.type !== parentTypes[type]) {
      throw new Error("Incorrect parent type for " + type);
    }

    const collection = childCollections[parent.type];

    const newNode = createNode(type, data);

    parent.node[collection].push(newNode);

    return newNode;
  }

  function addCoreSubject(data) {
    if (!data || !data.id || !data.name) {
      throw new Error("A Core Subject needs an ID and name.");
    }

    if (idExists(data.id)) {
      throw new Error("Duplicate catalog ID: " + data.id);
    }

    const newNode = createNode("coreSubject", data);

    catalog.coreSubjects.push(newNode);

    return newNode;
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
        counts[type + "s"]++;

        const collection = childCollections[type];

        if (collection) {
          const nextType = {
            coreSubject: "subject",
            subject: "coreTopic",
            coreTopic: "topic",
            topic: "lesson"
          }[type];

          count(node[collection], nextType);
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

          const nextType = {
            coreSubject: "subject",
            subject: "coreTopic",
            coreTopic: "topic",
            topic: "lesson"
          }[type];

          inspect(children, nextType, currentPath);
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
          const nextType = {
            coreSubject: "subject",
            subject: "coreTopic",
            coreTopic: "topic",
            topic: "lesson"
          }[type];

          checkRelations(node[collection] || [], nextType);
        }
      }
    }

    checkRelations(catalog.coreSubjects, "coreSubject");

    return {
      passed: issues.length === 0,
      issueCount: issues.length,
      issues: issues,
      counts: getSummary()
    };
  }

  window.PELDRA_CATALOG = {
    data: catalog,
    addCoreSubject,
    addSubject,
    addCoreTopic,
    addTopic,
    addLesson,
    findById,
    getSummary,
    audit: auditCatalog
  };

})();
