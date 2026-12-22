
/*
 * PELDRA — Learning Catalog Data
 * Version: 1.0.0
 *
 * Five-level hierarchy:
 * Core Subjects
 *   → Subjects
 *     → Core Topics
 *       → Topics
 *         → Lessons
 *
 * This is an empty starting catalog.
 * Do not mark the catalog complete until its contents
 * have been researched and independently verified.
 */

window.PELDRA_LEARNING_CATALOG = {
  version: "1.0.0",
  status: "foundation",
  hierarchy: [
    "coreSubjects",
    "subjects",
    "coreTopics",
    "topics",
    "lessons"
  ],

  coreSubjects: [],
  subjects: [],
  coreTopics: [],
  topics: [],
  lessons: [],

  metadata: {
    created: "2026-12-22",
    lastUpdated: "2026-12-22",
    verified: false,
    notes: [
      "No arbitrary limit on the number of catalog entries.",
      "All entries must have stable unique IDs.",
      "All hierarchy relationships must reference existing parents.",
      "Academic verification requires reliable supporting references.",
      "An empty catalog does not mean a subject or field does not exist."
    ]
  }
};
