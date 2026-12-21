
/*
=========================================================
 PELDRA KNOWLEDGE AI PROVIDER
 Version: 1.0.0

 Purpose:
 - Connect PELDRA to a secure AI backend
 - Support multiple AI providers through adapters
 - Generate structured knowledge proposals
 - Generate lesson outlines
 - Validate AI responses
 - Track generation metadata

 SECURITY:
 - Never store API keys in frontend code.
 - Never send API keys from the browser.
 - All provider credentials belong on the backend.

 Requires:
 knowledge-expansion.js

=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_KNOWLEDGE_AI) {
    console.warn("Knowledge AI Provider already loaded.");
    return;
  }

  const expansion = window.PELDRA_KNOWLEDGE_EXPANSION;

  if (!expansion) {
    throw new Error(
      "Load knowledge-expansion.js before knowledge-ai-provider.js."
    );
  }

  const config = {
    endpoint: "/api/knowledge-ai",
    timeout: 60000,
    maxRetries: 1,
    configured: false
  };

  const providers = new Map();
  const requestHistory = [];

  const requestTypes = [
    "expand-knowledge",
    "suggest-subjects",
    "suggest-topics",
    "generate-lesson-outline",
    "analyze-coverage"
  ];

  function clean(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .trim();
  }

  function createRequestId() {
    return "ai-request-" +
      Date.now().toString(36) + "-" +
      Math.random().toString(36).slice(2, 9);
  }

  /*
  BACKEND CONFIGURATION

  The endpoint is a server route, not an AI provider URL.
  The backend handles credentials and provider requests.
  */

  function configure(options) {
    if (!options || typeof options !== "object") {
      throw new Error("Configuration object required.");
    }

    if (options.endpoint !== undefined) {
      const endpoint = clean(options.endpoint);

      if (
        !endpoint.startsWith("/") &&
        !endpoint.startsWith("https://")
      ) {
        throw new Error(
          "Endpoint must be a relative path or HTTPS URL."
        );
      }

      config.endpoint = endpoint;
    }

    if (options.timeout !== undefined) {
      const timeout = Number(options.timeout);

      if (!Number.isFinite(timeout) || timeout < 1000) {
        throw new Error("Invalid timeout.");
      }

      config.timeout = Math.min(timeout, 120000);
    }

    if (options.maxRetries !== undefined) {
      const retries = Number(options.maxRetries);

      if (
        !Number.isInteger(retries) ||
        retries < 0 ||
        retries > 3
      ) {
        throw new Error("Retries must be between 0 and 3.");
      }

      config.maxRetries = retries;
    }

    config.configured = true;

    return getConfiguration();
  }

  function getConfiguration() {
    return {
      endpoint: config.endpoint,
      timeout: config.timeout,
      maxRetries: config.maxRetries,
      configured: config.configured
    };
  }

  /*
  PROVIDER REGISTRY

  Provider details are descriptive metadata.
  Actual provider communication happens on the backend.
  */

  function registerProvider(provider) {
    if (!provider || typeof provider !== "object") {
      throw new Error("Provider information is required.");
    }

    const id = clean(provider.id);
    const name = clean(provider.name);

    if (!id || !name) {
      throw new Error("Provider ID and name are required.");
    }

    if (providers.has(id)) {
      throw new Error("Provider already registered.");
    }

    const entry = {
      id,
      name,
      models: Array.isArray(provider.models)
        ? provider.models.map(clean).filter(Boolean)
        : [],
      capabilities: Array.isArray(provider.capabilities)
        ? provider.capabilities.map(clean).filter(Boolean)
        : [],
      status: "registered"
    };

    providers.set(id, entry);

    return { ...entry };
  }

  function getProviders() {
    return Array.from(providers.values()).map(
      provider => ({ ...provider })
    );
  }

  /*
  REQUEST VALIDATION
  */

  function validateRequest(type, payload) {
    if (!requestTypes.includes(type)) {
      throw new Error("Unsupported AI request type.");
    }

    if (!payload || typeof payload !== "object") {
      throw new Error("Request payload is required.");
    }

    const serialized = JSON.stringify(payload);

    if (serialized.length > 100000) {
      throw new Error("Request payload is too large.");
    }

    return true;
  }

  /*
  BACKEND COMMUNICATION

  The backend must:
  1. Authenticate and authorize the caller.
  2. Validate request type and input.
  3. Select an allowed provider/model.
  4. Use server-side credentials.
  5. Apply rate limits and usage controls.
  6. Return a structured JSON response.
  */

  async function sendRequest(type, payload) {
    validateRequest(type, payload);

    if (!config.configured) {
      throw new Error(
        "AI backend is not configured yet."
      );
    }

    const requestId = createRequestId();
    const startedAt = Date.now();

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      config.timeout
    );

    let lastError = null;

    try {
      for (
        let attempt = 0;
        attempt <= config.maxRetries;
        attempt++
      ) {
        try {
          const response = await fetch(config.endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            credentials: "same-origin",
            signal: controller.signal,

            body: JSON.stringify({
              requestId,
              type,
              payload,
              clientVersion: "1.0.0"
            })
          });

          if (!response.ok) {
            throw new Error(
              "AI backend returned HTTP " + response.status
            );
          }

          const result = await response.json();

          if (
            !result ||
            result.success !== true ||
            !result.data
          ) {
            throw new Error(
              result?.error || "Invalid backend response."
            );
          }

          const metadata = {
            requestId,
            type,
            provider: clean(result.provider),
            model: clean(result.model),
            durationMs: Date.now() - startedAt,
            completedAt: new Date().toISOString(),
            status: "success"
          };

          requestHistory.push(metadata);

          return {
            data: result.data,
            metadata
          };

        } catch (error) {
          lastError = error;

          if (
            controller.signal.aborted ||
            attempt === config.maxRetries
          ) {
            throw error;
          }
        }
      }

      throw lastError || new Error("AI request failed.");

    } catch (error) {
      const failed = {
        requestId,
        type,
        durationMs: Date.now() - startedAt,
        completedAt: new Date().toISOString(),
        status: "error",
        error: error.name === "AbortError"
          ? "Request timed out."
          : error.message
      };

      requestHistory.push(failed);

      throw new Error(failed.error);

    } finally {
      clearTimeout(timeoutId);
    }
  }

  /*
  KNOWLEDGE EXPANSION
  */

  async function expandKnowledge(input) {
    const result = await sendRequest(
      "expand-knowledge",
      input
    );

    if (!Array.isArray(result.data.proposals)) {
      throw new Error(
        "AI response must contain a proposals array."
      );
    }

    const created = [];

    for (const item of result.data.proposals) {
      created.push(
        expansion.propose(item)
      );
    }

    return {
      proposals: created,
      metadata: result.metadata
    };
  }

  /*
  SUBJECT SUGGESTIONS
  */

  async function suggestSubjects(input) {
    const result = await sendRequest(
      "suggest-subjects",
      input
    );

    if (!Array.isArray(result.data.suggestions)) {
      throw new Error(
        "AI response must contain a suggestions array."
      );
    }

    return {
      suggestions: result.data.suggestions,
      metadata: result.metadata,
      verification: "not-verified"
    };
  }

  /*
  TOPIC SUGGESTIONS
  */

  async function suggestTopics(input) {
    const result = await sendRequest(
      "suggest-topics",
      input
    );

    if (!Array.isArray(result.data.suggestions)) {
      throw new Error(
        "AI response must contain a suggestions array."
      );
    }

    return {
      suggestions: result.data.suggestions,
      metadata: result.metadata,
      verification: "not-verified"
    };
  }

  /*
  LESSON OUTLINE GENERATION
  */

  async function generateLessonOutline(input) {
    const result = await sendRequest(
      "generate-lesson-outline",
      input
    );

    const outline = result.data.outline;

    if (
      !outline ||
      typeof outline !== "object" ||
      !Array.isArray(outline.sections)
    ) {
      throw new Error(
        "AI returned an invalid lesson outline."
      );
    }

    return {
      outline,
      metadata: result.metadata,
      verification: "not-verified"
    };
  }

  /*
  COVERAGE ANALYSIS
  */

  async function analyzeCoverage(input) {
    const result = await sendRequest(
      "analyze-coverage",
      input
    );

    if (!Array.isArray(result.data.findings)) {
      throw new Error(
        "AI coverage response must contain findings."
      );
    }

    return {
      findings: result.data.findings,
      metadata: result.metadata,
      verification: "requires-research"
    };
  }

  /*
  HISTORY AND DIAGNOSTICS
  */

  function getHistory() {
    return requestHistory.map(item => ({ ...item }));
  }

  function getStatistics() {
    return {
      totalRequests: requestHistory.length,

      successful: requestHistory.filter(
        item => item.status === "success"
      ).length,

      failed: requestHistory.filter(
        item => item.status === "error"
      ).length,

      providersRegistered: providers.size
    };
  }

  function clearHistory() {
    requestHistory.length = 0;
  }

  /*
  PUBLIC API
  */

  window.PELDRA_KNOWLEDGE_AI = Object.freeze({
    version: "1.0.0",

    configure,
    getConfiguration,

    registerProvider,
    getProviders,

    sendRequest,

    expandKnowledge,
    suggestSubjects,
    suggestTopics,
    generateLessonOutline,
    analyzeCoverage,

    getHistory,
    getStatistics,
    clearHistory
  });

})();
