
/*
 * PELDRA — Learning Center Final Integration Layer
 * Version: 1.0.0
 *
 * Purpose:
 * - Connect catalog modules through one central interface.
 * - Coordinate importer, manager, research and expansion modules.
 * - Provide unified reports and review queues.
 * - Refresh the Learning Center after catalog changes.
 *
 * No AI calls.
 * No browser storage.
 * No backend requests.
 * No automatic academic verification.
 */

(function () {
  "use strict";

  if (window.PELDRA_LEARNING_CENTER_INTEGRATION) return;

  const MODULE_CANDIDATES = {
    catalog: [
      "PELDRA_LEARNING_CATALOG",
      "PELDRA_CATALOG"
    ],
    manager: [
      "PELDRA_CATALOG_MANAGER",
      "PELDRA_LEARNING_CATALOG_MANAGER"
    ],
    importer: [
      "PELDRA_LEARNING_CATALOG_IMPORTER",
      "PELDRA_CATALOG_IMPORTER"
    ],
    research: [
      "PELDRA_RESEARCH_SYSTEM",
      "PELDRA_LEARNING_RESEARCH"
    ],
    expansion: [
      "PELDRA_KNOWLEDGE_EXPANSION",
      "PELDRA_LEARNING_EXPANSION",
      "PELDRA_CATALOG_EXPANSION"
    ],
    application: [
      "PELDRA_LEARNING_CENTER"
    ]
  };

  const LEVELS = [
    "coreSubjects",
    "subjects",
    "coreTopics",
    "topics",
    "lessons"
  ];

  const LEVEL_LABELS = {
    coreSubjects: "Core Subjects",
    subjects: "Subjects",
    coreTopics: "Core Topics",
    topics: "Topics",
    lessons: "Lessons"
  };

  const state = {
    initialized: false,
    initializedAt: null,
    lastRefresh: null,
    operations: [],
    errors: [],
    listeners: new Set()
  };

  function resolveModule(names) {
    for (const name of names) {
      const value = window[name];

      if (value && typeof value === "object") {
        return {
          name,
          api: value
        };
      }
    }

    return null;
  }

  function getModules() {
    const result = {};

    Object.entries(MODULE_CANDIDATES).forEach(([key, names]) => {
      result[key] = resolveModule(names);
    });

    return result;
  }

  function getApi(key) {
    return getModules()[key]?.api || null;
  }

  function getMethods(api) {
    if (!api) return [];

    const methods = new Set();

    let current = api;

    while (current && current !== Object.prototype) {
      Object.getOwnPropertyNames(current).forEach(name => {
        if (name !== "constructor" && typeof api[name] === "function") {
          methods.add(name);
        }
      });

      current = Object.getPrototypeOf(current);
    }

    return [...methods].sort();
  }

  function callFirst(api, names, args = []) {
    if (!api) {
      return {
        available: false,
        method: null,
        value: null
      };
    }

    for (const name of names) {
      if (typeof api[name] === "function") {
        return {
          available: true,
          method: name,
          value: api[name](...args)
        };
      }
    }

    return {
      available: false,
      method: null,
      value: null
    };
  }

  function recordOperation(name, status, details = {}) {
    const entry = {
      name,
      status,
      details,
      timestamp: new Date().toISOString()
    };

    state.operations.unshift(entry);
    state.operations = state.operations.slice(0, 200);

    state.listeners.forEach(listener => {
      try {
        listener({
          type: "operation",
          entry
        });
      } catch (error) {
        recordError("listener", error);
      }
    });

    return entry;
  }

  function recordError(operation, error) {
    const entry = {
      operation,
      message: error?.message || String(error),
      timestamp: new Date().toISOString()
    };

    state.errors.unshift(entry);
    state.errors = state.errors.slice(0, 100);

    return entry;
  }

  function execute(name, callback) {
    try {
      const value = callback();

      recordOperation(name, "completed");

      return {
        success: true,
        value
      };
    } catch (error) {
      recordError(name, error);
      recordOperation(name, "failed", {
        message: error?.message || String(error)
      });

      return {
        success: false,
        error: error?.message || String(error)
      };
    }
  }

  function safeCall(key, methods, args = []) {
    const api = getApi(key);

    if (!api) {
      return {
        available: false,
        success: false,
        reason: key + " module is not loaded."
      };
    }

    try {
      const result = callFirst(api, methods, args);

      if (!result.available) {
        return {
          available: true,
          success: false,
          reason: "No compatible method was found.",
          availableMethods: getMethods(api)
        };
      }

      return {
        available: true,
        success: true,
        method: result.method,
        value: result.value
      };
    } catch (error) {
      recordError(key, error);

      return {
        available: true,
        success: false,
        method: null,
        reason: error?.message || String(error)
      };
    }
  }

  function normalizeRecords(value) {
    if (Array.isArray(value)) return value;

    if (value && Array.isArray(value.records)) {
      return value.records;
    }

    if (value && Array.isArray(value.items)) {
      return value.items;
    }

    if (value && Array.isArray(value.data)) {
      return value.data;
    }

    return [];
  }

  function getCatalogRecords(level) {
    if (!LEVELS.includes(level)) {
      throw new Error("Invalid catalog level: " + level);
    }

    const manager = getApi("manager");

    if (manager && typeof manager.list === "function") {
      return normalizeRecords(manager.list(level));
    }

    const engine = getApi("catalog");

    if (engine) {
      const result = callFirst(
        engine,
        ["list", "getRecords", "getAll"],
        [level]
      );

      if (result.available) {
        return normalizeRecords(result.value);
      }
    }

    return [];
  }

  function getAllRecords() {
    return LEVELS.flatMap(level => getCatalogRecords(level));
  }

  function getCatalogSummary() {
    const counts = {};
    let total = 0;

    LEVELS.forEach(level => {
      const records = getCatalogRecords(level);
      const active = records.filter(
        record => record.status !== "archived"
      );

      counts[level] = {
        total: records.length,
        active: active.length,
        archived: records.length - active.length
      };

      total += records.length;
    });

    const all = getAllRecords();

    const statuses = {};

    all.forEach(record => {
      const status = record.status || "unspecified";
      statuses[status] = (statuses[status] || 0) + 1;
    });

    return {
      total,
      levels: counts,
      statuses,
      humanVerified: all.filter(record =>
        record.academicVerification === "human-reviewed" ||
        record.status === "verified"
      ).length,
      unverified: all.filter(record =>
        record.academicVerification !== "human-reviewed" &&
        record.status !== "verified"
      ).length
    };
  }

  function getModuleStatus() {
    const modules = getModules();
    const result = {};

    Object.entries(modules).forEach(([key, module]) => {
      result[key] = {
        loaded: Boolean(module),
        globalName: module?.name || null,
        methods: module ? getMethods(module.api) : []
      };
    });

    return result;
  }

  function getSystemStatus() {
    const modules = getModuleStatus();

    const required = [
      "manager",
      "application"
    ];

    const missingRequired = required.filter(
      key => !modules[key].loaded
    );

    const optional = [
      "catalog",
      "importer",
      "research",
      "expansion"
    ];

    const missingOptional = optional.filter(
      key => !modules[key].loaded
    );

    return {
      version: "1.0.0",
      initialized: state.initialized,
      initializedAt: state.initializedAt,
      lastRefresh: state.lastRefresh,
      ready: missingRequired.length === 0,
      missingRequired,
      missingOptional,
      modules
    };
  }

  function getUnifiedReport() {
    const summary = getCatalogSummary();
    const research = getApi("research");
    const expansion = getApi("expansion");

    const researchReport = safeCall(
      "research",
      [
        "getCoverageReport",
        "getResearchReport",
        "getSummary",
        "getReport"
      ]
    );

    const expansionReport = safeCall(
      "expansion",
      [
        "getCoverageReport",
        "getExpansionReport",
        "getGapAnalysis",
        "getSummary",
        "getReport"
      ]
    );

    return {
      generatedAt: new Date().toISOString(),
      catalog: summary,
      research: researchReport,
      expansion: expansionReport,
      moduleStatus: getModuleStatus()
    };
  }

  function getReviewQueues() {
    const research = safeCall(
      "research",
      [
        "getReviewQueue",
        "getEvidenceReviewQueue",
        "getPendingReviews"
      ]
    );

    const expansion = safeCall(
      "expansion",
      [
        "getReviewQueue",
        "getExpansionReviewQueue",
        "getPendingProposals"
      ]
    );

    const quality = safeCall(
      "catalog",
      [
        "getReviewQueue",
        "getQualityReviewQueue"
      ]
    );

    return {
      research,
      expansion,
      catalog: quality
    };
  }

  function getCoverageReport() {
    const research = safeCall(
      "research",
      [
        "getCoverageReport",
        "getCoverage",
        "getCoverageSummary"
      ]
    );

    const catalog = safeCall(
      "catalog",
      [
        "getCoverageReport",
        "getCoverage"
      ]
    );

    const summary = getCatalogSummary();

    return {
      generatedAt: new Date().toISOString(),
      catalogSummary: summary,
      catalogCoverage: catalog,
      researchCoverage: research
    };
  }

  function previewImport(input, options = {}) {
    const importer = getApi("importer");

    if (!importer) {
      return {
        success: false,
        reason: "The catalog importer is not loaded."
      };
    }

    return execute("import-preview", () => {
      const result = callFirst(
        importer,
        [
          "preview",
          "previewImport",
          "prepareImport",
          "importPreview"
        ],
        [input, options]
      );

      if (!result.available) {
        throw new Error(
          "No compatible preview method exists on the importer."
        );
      }

      return {
        method: result.method,
        preview: result.value
      };
    });
  }

  function commitImport(previewId, options = {}) {
    const importer = getApi("importer");

    if (!importer) {
      return {
        success: false,
        reason: "The catalog importer is not loaded."
      };
    }

    return execute("import-commit", () => {
      const result = callFirst(
        importer,
        [
          "commit",
          "commitImport",
          "applyImport",
          "confirmImport"
        ],
        [previewId, options]
      );

      if (!result.available) {
        throw new Error(
          "No compatible commit method exists on the importer."
        );
      }

      refreshApplication();

      return {
        method: result.method,
        result: result.value
      };
    });
  }

  function discardImport(previewId) {
    const importer = getApi("importer");

    if (!importer) {
      return {
        success: false,
        reason: "The catalog importer is not loaded."
      };
    }

    return execute("import-discard", () => {
      const result = callFirst(
        importer,
        [
          "discard",
          "discardImport",
          "cancelImport"
        ],
        [previewId]
      );

      if (!result.available) {
        throw new Error(
          "No compatible discard method exists on the importer."
        );
      }

      return result.value;
    });
  }

  function proposeExpansion(input, options = {}) {
    const expansion = getApi("expansion");

    if (!expansion) {
      return {
        success: false,
        reason: "The expansion module is not loaded."
      };
    }

    return execute("expansion-proposal", () => {
      const result = callFirst(
        expansion,
        [
          "propose",
          "createProposal",
          "proposeExpansion",
          "addCandidate",
          "createCandidate"
        ],
        [input, options]
      );

      if (!result.available) {
        throw new Error(
          "No compatible proposal method exists on the expansion module."
        );
      }

      return {
        method: result.method,
        proposal: result.value
      };
    });
  }

  function addListener(callback) {
    if (typeof callback !== "function") {
      throw new TypeError("Listener must be a function.");
    }

    state.listeners.add(callback);

    return () => state.listeners.delete(callback);
  }

  function refreshApplication() {
    const app = getApi("application");

    if (app && typeof app.refresh === "function") {
      app.refresh();
    }

    state.lastRefresh = new Date().toISOString();

    state.listeners.forEach(listener => {
      try {
        listener({
          type: "refresh",
          timestamp: state.lastRefresh
        });
      } catch (error) {
        recordError("refresh-listener", error);
      }
    });

    return state.lastRefresh;
  }

  function exportReport() {
    const report = getUnifiedReport();

    return {
      format: "json",
      filename: "peldra-learning-center-report.json",
      data: report,
      serialized: JSON.stringify(report, null, 2)
    };
  }

  function exportCatalog() {
    const manager = getApi("manager");

    if (manager) {
      const result = callFirst(
        manager,
        ["export", "exportCatalog", "exportAll"],
        []
      );

      if (result.available) return result.value;
    }

    return {
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      levels: Object.fromEntries(
        LEVELS.map(level => [level, getCatalogRecords(level)])
      )
    };
  }

  function getActivityLog(options = {}) {
    const limit = Number.isInteger(options.limit)
      ? Math.max(0, options.limit)
      : state.operations.length;

    return {
      operations: state.operations.slice(0, limit),
      errors: state.errors.slice(0, limit)
    };
  }

  function initialize() {
    const status = getSystemStatus();

    state.initialized = true;
    state.initializedAt = new Date().toISOString();

    recordOperation("integration-initialize", "completed", {
      ready: status.ready,
      missingRequired: status.missingRequired,
      missingOptional: status.missingOptional
    });

    if (!status.ready) {
      recordError(
        "integration-initialize",
        new Error(
          "Required modules are missing: " +
          status.missingRequired.join(", ")
        )
      );
    }

    return status;
  }

  const api = {
    version: "1.0.0",
    levels: LEVELS.slice(),
    levelLabels: { ...LEVEL_LABELS },

    initialize,
    getSystemStatus,
    getModuleStatus,
    getCatalogSummary,
    getCatalogRecords,
    getAllRecords,

    getUnifiedReport,
    getCoverageReport,
    getReviewQueues,

    previewImport,
    commitImport,
    discardImport,

    proposeExpansion,

    refreshApplication,
    exportReport,
    exportCatalog,
    getActivityLog,

    subscribe: addListener
  };

  window.PELDRA_LEARNING_CENTER_INTEGRATION =
    Object.freeze(api);

  initialize();

})();
