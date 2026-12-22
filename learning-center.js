
/*
 * PELDRA — Learning Center Application
 * Version: 1.0.0
 *
 * Connects:
 *   Learning Catalog
 *   Catalog Manager
 *   Catalog Research
 *   Catalog Expansion
 *
 * Session-only:
 *   Bookmarks
 *   Recently viewed
 *   Completion progress
 *
 * No localStorage, sessionStorage, cookies or backend.
 */

(function () {
  "use strict";

  if (window.PELDRA_LEARNING_CENTER) return;

  const manager = window.PELDRA_CATALOG_MANAGER;

  if (!manager) {
    throw new Error("PELDRA Catalog Manager is not loaded.");
  }

  const LEVELS = manager.levels;

  const LEVEL_LABELS = {
    coreSubjects: "Core Subjects",
    subjects: "Subjects",
    coreTopics: "Core Topics",
    topics: "Topics",
    lessons: "Lessons"
  };

  const LEVEL_DESCRIPTIONS = {
    coreSubjects: "Broad domains that organize the knowledge catalog.",
    subjects: "Major academic and knowledge disciplines.",
    coreTopics: "Major areas within a subject.",
    topics: "Specific areas of study within a core topic.",
    lessons: "Individual learning materials and lessons."
  };

  const state = {
    view: "home",
    currentLevel: "coreSubjects",
    currentParentId: null,
    currentLessonId: null,
    search: "",
    status: "active",
    page: 1,
    pageSize: 12,
    bookmarks: new Set(),
    recent: [],
    completed: new Set(),
    previousView: "explore"
  };

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  const clone = value =>
    JSON.parse(JSON.stringify(value));

  function text(value) {
    return String(value ?? "");
  }

  function titleOf(record) {
    return text(record.name || record.title || "Untitled entry");
  }

  function descriptionOf(record) {
    return text(record.description || record.summary || "");
  }

  function element(tag, className, content) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (content !== undefined) node.textContent = text(content);

    return node;
  }

  function clear(node) {
    if (node) node.replaceChildren();
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function getAll(level) {
    return manager.list(level).records;
  }

  function getAllRecords() {
    return LEVELS.flatMap(level => getAll(level));
  }

  function getRecord(id) {
    return manager.getRecord(id);
  }

  function getChildren(parentId) {
    return manager.getDirectChildren(parentId);
  }

  function isArchived(record) {
    return record.status === "archived";
  }

  function isVerified(record) {
    return record.academicVerification === "human-reviewed" ||
      record.status === "verified";
  }

  function getVisibleRecords(level) {
    let records;

    if (state.currentParentId) {
      records = getChildren(state.currentParentId)
        .filter(record => record.level === level);
    } else {
      records = getAll(level);
    }

    if (state.status === "active") {
      records = records.filter(record => !isArchived(record));
    } else if (state.status === "verified") {
      records = records.filter(isVerified);
    } else if (state.status !== "all") {
      records = records.filter(record => record.status === state.status);
    }

    return records;
  }

  function getSearchResults(query) {
    const normalized = query.trim().toLowerCase();

    if (!normalized) return [];

    return getAllRecords().filter(record => {
      if (state.status === "active" && isArchived(record)) return false;
      if (state.status === "verified" && !isVerified(record)) return false;
      if (
        state.status !== "active" &&
        state.status !== "all" &&
        state.status !== "verified" &&
        record.status !== state.status
      ) return false;

      const fields = [
        record.id,
        record.name,
        record.title,
        record.description,
        record.summary,
        ...(record.aliases || []),
        ...(record.keywords || [])
      ];

      return fields.some(value =>
        text(value).toLowerCase().includes(normalized)
      );
    });
  }

  function setView(view) {
    const allowed = [
      "home",
      "explore",
      "bookmarks",
      "recent",
      "progress",
      "lesson"
    ];

    if (!allowed.includes(view)) return;

    state.view = view;

    $$(".lc-view").forEach(section => {
      section.classList.toggle(
        "active",
        section.id === "view-" + view
      );
    });

    $$(".lc-nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.view === view
      );
    });

    const labels = {
      home: "Learning Center",
      explore: "Explore catalog",
      bookmarks: "Bookmarks",
      recent: "Recently viewed",
      progress: "Learning progress",
      lesson: "Lesson viewer"
    };

    $("#topbarTitle").textContent = labels[view] || "Learning Center";

    if (view === "home") renderHome();
    if (view === "explore") renderExplore();
    if (view === "bookmarks") renderBookmarks();
    if (view === "recent") renderRecent();
    if (view === "progress") renderProgress();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setCatalogLevel(level, parentId = null) {
    if (!LEVELS.includes(level)) return;

    state.currentLevel = level;
    state.currentParentId = parentId;
    state.search = "";
    state.page = 1;

    $("#catalogSearch").value = "";

    renderExplore();
  }

  function getLevelCount(level) {
    return getAll(level).filter(record => !isArchived(record)).length;
  }

  function makeEntryCard(record) {
    const card = element("article", "lc-entry-card");

    const type = element(
      "span",
      "lc-entry-type",
      LEVEL_LABELS[record.level] || record.level
    );

    const heading = element("h3", "", titleOf(record));
    const description = element(
      "p",
      "",
      descriptionOf(record) || "No description has been added yet."
    );

    const bottom = element("div", "lc-entry-bottom");
    const status = element(
      "span",
      "lc-entry-status",
      isVerified(record) ? "HUMAN VERIFIED" :
        text(record.status || "DRAFT").toUpperCase()
    );

    const open = element("button", "lc-entry-open", "Open →");
    open.type = "button";
    open.addEventListener("click", () => openRecord(record.id));

    bottom.append(status, open);
    card.append(type, heading, description, bottom);

    return card;
  }

  function renderEmpty(container, heading, description) {
    clear(container);

    const box = element("div", "lc-empty-card");
    const symbol = element("span", "lc-empty-symbol", "◇");
    const title = element("strong", "", heading);
    const detail = element("p", "", description);

    box.append(symbol, title, detail);
    container.append(box);
  }

  function renderHome() {
    const stats = manager.getStatistics();
    const lessons = getAll("lessons").filter(item => !isArchived(item));

    $("#statCatalog").textContent = stats.total;
    $("#statLessons").textContent = lessons.length;
    $("#statBookmarks").textContent = state.bookmarks.size;
    $("#statRecent").textContent = state.recent.length;

    $("#bookmarkCount").textContent = state.bookmarks.size;

    const levelsContainer = $("#homeLevels");
    clear(levelsContainer);

    const levelDescriptions = {
      coreSubjects: "Begin with broad knowledge domains.",
      subjects: "Explore the major disciplines.",
      coreTopics: "Discover the main areas within a subject.",
      topics: "Move into specific areas of study.",
      lessons: "Open individual learning materials."
    };

    let displayed = 0;

    LEVELS.forEach((level, index) => {
      const count = getLevelCount(level);

      if (!count) return;

      displayed++;

      const card = element("button", "lc-level-card");
      card.type = "button";
      card.style.textAlign = "left";
      card.style.cursor = "pointer";

      const number = element(
        "span",
        "lc-level-number",
        "LEVEL 0" + (index + 1)
      );

      const heading = element("h3", "", LEVEL_LABELS[level]);
      const description = element(
        "p",
        "",
        levelDescriptions[level]
      );

      const countLabel = element(
        "p",
        "",
        count + " active entries"
      );
      countLabel.style.marginTop = "13px";
      countLabel.style.color = "#a994ff";

      card.append(number, heading, description, countLabel);

      card.addEventListener("click", () => {
        state.currentParentId = null;
        setCatalogLevel(level);
        setView("explore");
      });

      levelsContainer.append(card);
    });

    if (!displayed) {
      renderEmpty(
        levelsContainer,
        "Your catalog is being prepared",
        "No entries are available yet. Approved catalog records will appear here."
      );
    }

    const recentContainer = $("#homeRecent");
    clear(recentContainer);

    const recentRecords = state.recent
      .slice(0, 3)
      .map(id => {
        try { return getRecord(id); }
        catch { return null; }
      })
      .filter(Boolean);

    if (!recentRecords.length) {
      renderEmpty(
        recentContainer,
        "Nothing viewed yet",
        "Open a catalog entry to start building your recent activity."
      );
    } else {
      recentRecords.forEach(record =>
        recentContainer.append(makeEntryCard(record))
      );
    }
  }

  function renderLevelFilters() {
    const container = $("#levelFilters");
    clear(container);

    LEVELS.forEach((level, index) => {
      const button = element(
        "button",
        "lc-filter-option" +
          (state.currentLevel === level ? " active" : ""),
        LEVEL_LABELS[level]
      );

      const count = element(
        "span",
        "",
        getLevelCount(level)
      );

      button.append(count);

      button.addEventListener("click", () => {
        setCatalogLevel(level);
      });

      container.append(button);
    });
  }

  function renderBreadcrumbs() {
    const container = $("#breadcrumbs");
    clear(container);

    const root = element(
      "button",
      "",
      "All Core Subjects"
    );

    root.addEventListener("click", () => {
      state.currentParentId = null;
      setCatalogLevel("coreSubjects");
    });

    container.append(root);

    if (!state.currentParentId) return;

    let chain = [];

    try {
      chain = manager.getHierarchy(state.currentParentId) || [];
    } catch {
      chain = [];
    }

    chain.forEach(item => {
      const separator = element("span", "", "›");
      const button = element(
        "button",
        "",
        titleOf(item)
      );

      button.addEventListener("click", () => {
        const index = LEVELS.indexOf(item.level);
        const nextLevel = LEVELS[index + 1];

        if (nextLevel) {
          setCatalogLevel(nextLevel, item.id);
        } else {
          openRecord(item.id);
        }
      });

      container.append(separator, button);
    });
  }

  function renderExplore() {
    renderLevelFilters();
    renderBreadcrumbs();

    const search = state.search.trim();
    let records;

    if (search) {
      records = getSearchResults(search);
    } else {
      records = getVisibleRecords(state.currentLevel);
    }

    $("#resultsTitle").textContent = search
      ? "Search results"
      : LEVEL_LABELS[state.currentLevel];

    $("#resultsDescription").textContent = search
      ? "Matching catalog entries across all five levels."
      : LEVEL_DESCRIPTIONS[state.currentLevel];

    $("#resultCount").textContent =
      records.length + (records.length === 1 ? " entry" : " entries");

    const container = $("#catalogResults");
    clear(container);

    const totalPages = Math.max(
      1,
      Math.ceil(records.length / state.pageSize)
    );

    state.page = Math.min(state.page, totalPages);

    const start = (state.page - 1) * state.pageSize;
    const pageRecords = records.slice(start, start + state.pageSize);

    if (!pageRecords.length) {
      renderEmpty(
        container,
        search ? "No matching entries" : "No entries at this level",
        search
          ? "Try another keyword or change the status filter."
          : "There are currently no entries here. Content will appear as the catalog is populated and reviewed."
      );
    } else {
      pageRecords.forEach(record => {
        container.append(makeEntryCard(record));
      });
    }

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const container = $("#catalogPagination");
    clear(container);

    if (totalPages <= 1) return;

    const previous = element("button", "", "← Previous");
    previous.disabled = state.page <= 1;
    previous.addEventListener("click", () => {
      state.page--;
      renderExplore();
    });

    const current = element(
      "button",
      "",
      "Page " + state.page + " of " + totalPages
    );
    current.disabled = true;

    const next = element("button", "", "Next →");
    next.disabled = state.page >= totalPages;
    next.addEventListener("click", () => {
      state.page++;
      renderExplore();
    });

    container.append(previous, current, next);
  }

  function addRecent(id) {
    state.recent = [
      id,
      ...state.recent.filter(existing => existing !== id)
    ].slice(0, 100);
  }

  function openRecord(id) {
    let record;

    try {
      record = getRecord(id);
    } catch {
      showToast("This catalog entry is no longer available.");
      return;
    }

    if (isArchived(record)) {
      showToast("This entry is archived.");
      return;
    }

    if (record.level === "lessons") {
      openLesson(id);
      return;
    }

    const index = LEVELS.indexOf(record.level);
    const nextLevel = LEVELS[index + 1];

    if (!nextLevel) {
      openLesson(id);
      return;
    }

    state.currentParentId = id;
    state.currentLevel = nextLevel;
    state.search = "";
    state.page = 1;

    setView("explore");
  }

  function safeArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function appendTextSection(container, heading, value) {
    if (value === undefined || value === null || value === "") return;

    const section = element("section", "lc-content-section");
    const title = element("h2", "", heading);
    section.append(title);

    if (Array.isArray(value)) {
      const list = element("ul");

      value.forEach(item => {
        const li = element(
          "li",
          "",
          typeof item === "object"
            ? item.text || item.name || JSON.stringify(item)
            : item
        );
        list.append(li);
      });

      section.append(list);
    } else if (typeof value === "object") {
      const paragraph = element(
        "p",
        "",
        value.text || value.description || JSON.stringify(value)
      );
      section.append(paragraph);
    } else {
      const paragraphs = String(value)
        .split(/\n{2,}/)
        .filter(Boolean);

      paragraphs.forEach(part => {
        section.append(element("p", "", part));
      });
    }

    container.append(section);
  }

  function appendStructuredSection(container, heading, value, fields) {
    if (!value) return;

    const section = element("section", "lc-content-section");
    section.append(element("h2", "", heading));

    if (Array.isArray(value)) {
      value.forEach(item => {
        const block = element("div");

        if (typeof item === "string") {
          block.append(element("p", "", item));
        } else {
          fields.forEach(field => {
            if (item[field]) {
              block.append(
                element(
                  field === "title" || field === "name" ? "h3" : "p",
                  "",
                  item[field]
                )
              );
            }
          });
        }

        section.append(block);
      });
    } else if (typeof value === "object") {
      fields.forEach(field => {
        if (value[field]) {
          section.append(
            element(
              field === "title" || field === "name" ? "h3" : "p",
              "",
              value[field]
            )
          );
        }
      });
    } else {
      section.append(element("p", "", value));
    }

    container.append(section);
  }

  function getLessonContent(record) {
    return record.content && typeof record.content === "object"
      ? record.content
      : record;
  }

  function renderLessonBody(record) {
    const container = $("#lessonContent");
    clear(container);

    const content = getLessonContent(record);

    const sections = [
      ["objectives", "Learning Objectives"],
      ["introduction", "Introduction"],
      ["explanation", "Detailed Explanation"],
      ["mainContent", "Main Content"],
      ["examples", "Examples and Worked Solutions"],
      ["keyTerms", "Key Terms"],
      ["activities", "Practice Activities"],
      ["practice", "Practice"],
      ["knowledgeCheck", "Knowledge Check"],
      ["assessment", "Assessment"],
      ["answers", "Answers and Explanations"],
      ["references", "References"]
    ];

    const fieldAliases = {
      objectives: ["objectives", "learningObjectives"],
      introduction: ["introduction", "overview"],
      explanation: ["explanation", "detailedExplanation"],
      mainContent: ["mainContent", "body", "lessonText"],
      examples: ["examples", "workedExamples"],
      keyTerms: ["keyTerms", "terms", "vocabulary"],
      activities: ["activities", "learningActivities"],
      practice: ["practice", "exercises"],
      knowledgeCheck: ["knowledgeCheck", "questions"],
      assessment: ["assessment", "quiz"],
      answers: ["answers", "answerKey", "explanations"],
      references: ["references", "sources", "bibliography"]
    };

    let rendered = 0;

    sections.forEach(([key, heading]) => {
      const aliases = fieldAliases[key];
      let value;

      for (const alias of aliases) {
        if (content[alias] !== undefined && content[alias] !== null) {
          value = content[alias];
          break;
        }
      }

      if (value === undefined || value === null || value === "") return;

      if (key === "examples" || key === "activities" ||
          key === "knowledgeCheck" || key === "assessment") {
        appendStructuredSection(
          container,
          heading,
          value,
          ["title", "name", "question", "prompt", "description", "solution", "explanation"]
        );
      } else {
        appendTextSection(container, heading, value);
      }

      rendered++;
    });

    if (!rendered) {
      const empty = element("div", "lc-empty-card");
      empty.append(
        element("span", "lc-empty-symbol", "◇"),
        element("strong", "", "Lesson content is not available yet"),
        element(
          "p",
          "",
          "This catalog entry exists, but its learning material has not been added. No lesson content has been generated or assumed."
        )
      );

      container.append(empty);
    }
  }

  function getLessonList() {
    return getAll("lessons")
      .filter(item => !isArchived(item))
      .sort((a, b) => titleOf(a).localeCompare(titleOf(b)));
  }

  function getLessonIndex(id) {
    return getLessonList().findIndex(item => item.id === id);
  }

  function updateLessonNavigation(id) {
    const lessons = getLessonList();
    const index = lessons.findIndex(item => item.id === id);

    $("#previousLesson").disabled = index <= 0;
    $("#nextLesson").disabled =
      index < 0 || index >= lessons.length - 1;
  }

  function renderLessonOutline(record) {
    const container = $("#lessonOutline");
    clear(container);

    const headings = [
      ["objectives", "Learning Objectives"],
      ["introduction", "Introduction"],
      ["explanation", "Detailed Explanation"],
      ["examples", "Examples"],
      ["keyTerms", "Key Terms"],
      ["practice", "Practice"],
      ["knowledgeCheck", "Knowledge Check"],
      ["references", "References"]
    ];

    const content = getLessonContent(record);
    let count = 0;

    headings.forEach(([key, label]) => {
      const exists = content[key] !== undefined ||
        content[
          key === "objectives" ? "learningObjectives" :
          key === "explanation" ? "detailedExplanation" :
          key
        ] !== undefined;

      if (!exists) return;

      count++;

      const link = element("a", "", label);
      link.href = "#";
      link.addEventListener("click", event => {
        event.preventDefault();

        const target = [...$("#lessonContent").children]
          .find(section => section.querySelector("h2")?.textContent === label);

        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      container.append(link);
    });

    if (!count) {
      container.append(
        element("p", "", "Lesson sections will appear here when content is available.")
      );
    }
  }

  function renderRelated(record) {
    const container = $("#relatedLessons");
    clear(container);

    const relatedIds = safeArray(record.relatedLessons)
      .concat(safeArray(record.relatedTopics))
      .concat(safeArray(record.relatedRecords))
      .map(item => typeof item === "string" ? item : item.id)
      .filter(Boolean);

    const related = relatedIds
      .map(id => {
        try { return getRecord(id); }
        catch { return null; }
      })
      .filter(Boolean);

    if (!related.length && record.topicId) {
      related.push(
        ...getChildren(record.topicId)
          .filter(item => item.id !== record.id)
          .slice(0, 4)
      );
    }

    if (!related.length) {
      container.append(
        element("p", "", "No related entries have been linked yet.")
      );
      return;
    }

    related.slice(0, 6).forEach(item => {
      const button = element("button", "lc-related-link");
      button.type = "button";
      button.append(
        element("strong", "", titleOf(item)),
        element("small", "", LEVEL_LABELS[item.level] || item.level)
      );

      button.addEventListener("click", () => openRecord(item.id));
      container.append(button);
    });
  }

  function updateLessonButtons(id) {
    const bookmarked = state.bookmarks.has(id);
    const completed = state.completed.has(id);

    $("#lessonBookmark").textContent = bookmarked
      ? "◆ Bookmarked"
      : "◇ Bookmark";

    $("#lessonComplete").textContent = completed
      ? "✓ Completed"
      : "Mark complete";
  }

  function openLesson(id) {
    let record;

    try {
      record = getRecord(id);
    } catch {
      showToast("Lesson not found.");
      return;
    }

    state.previousView = state.view === "lesson"
      ? state.previousView
      : state.view;

    state.currentLessonId = id;
    addRecent(id);

    $("#lessonTitle").textContent = titleOf(record);
    $("#lessonDescription").textContent =
      descriptionOf(record) || "No lesson description has been provided.";

    $("#lessonLevel").textContent =
      LEVEL_LABELS[record.level] || "LEARNING MATERIAL";

    const meta = $("#lessonMeta");
    clear(meta);

    const tags = [
      record.status || "draft",
      isVerified(record) ? "Human verified" : "Not academically verified",
      record.difficulty,
      record.estimatedDuration
    ].filter(Boolean);

    tags.forEach(tag => {
      meta.append(element("span", "lc-meta-tag", tag));
    });

    let breadcrumbs = [];

    try {
      breadcrumbs = manager.getHierarchy(id) || [];
    } catch {
      breadcrumbs = [];
    }

    const crumbContainer = $("#lessonBreadcrumbs");
    clear(crumbContainer);

    breadcrumbs.forEach((item, index) => {
      if (index) crumbContainer.append(element("span", "", "›"));

      const button = element("button", "", titleOf(item));
      button.addEventListener("click", () => openRecord(item.id));
      crumbContainer.append(button);
    });

    renderLessonBody(record);
    renderLessonOutline(record);
    renderRelated(record);
    updateLessonButtons(id);
    updateLessonNavigation(id);

    setView("lesson");
  }

  function toggleBookmark(id) {
    if (state.bookmarks.has(id)) {
      state.bookmarks.delete(id);
      showToast("Removed from bookmarks.");
    } else {
      state.bookmarks.add(id);
      showToast("Added to bookmarks.");
    }

    $("#bookmarkCount").textContent = state.bookmarks.size;
    updateLessonButtons(id);
    renderHome();
  }

  function toggleComplete(id) {
    if (state.completed.has(id)) {
      state.completed.delete(id);
      showToast("Completion status removed.");
    } else {
      state.completed.add(id);
      showToast("Lesson marked as completed.");
    }

    updateLessonButtons(id);
    renderHome();
  }

  function renderBookmarks() {
    const container = $("#bookmarkResults");
    clear(container);

    const records = [...state.bookmarks]
      .map(id => {
        try { return getRecord(id); }
        catch { return null; }
      })
      .filter(Boolean);

    if (!records.length) {
      renderEmpty(
        container,
        "No bookmarks yet",
        "Save a catalog entry or lesson using its bookmark control."
      );
      return;
    }

    records.forEach(record =>
      container.append(makeEntryCard(record))
    );
  }

  function renderRecent() {
    const container = $("#recentResults");
    clear(container);

    const records = state.recent
      .map(id => {
        try { return getRecord(id); }
        catch { return null; }
      })
      .filter(Boolean);

    if (!records.length) {
      renderEmpty(
        container,
        "No recent activity",
        "The entries you open will appear here."
      );
      return;
    }

    records.forEach(record =>
      container.append(makeEntryCard(record))
    );
  }

  function renderProgress() {
    const container = $("#progressResults");
    clear(container);

    const lessons = getLessonList();
    const completed = lessons.filter(item =>
      state.completed.has(item.id)
    );

    const percentage = lessons.length
      ? Math.round(completed.length / lessons.length * 100)
      : 0;

    $("#progressCompleted").textContent = completed.length;
    $("#progressTotal").textContent =
      lessons.length + " available lessons";

    $("#progressBar").style.width = percentage + "%";
    $("#progressPercent").textContent = percentage + "% complete";

    if (!completed.length) {
      renderEmpty(
        container,
        "Your progress starts here",
        "Mark a lesson as completed to see it in this section."
      );
      return;
    }

    completed.forEach(record =>
      container.append(makeEntryCard(record))
    );
  }

  function bindEvents() {
    $$(".lc-nav-item").forEach(button => {
      button.addEventListener("click", () => {
        setView(button.dataset.view);
        $("#sidebar").classList.remove("open");
      });
    });

    $$("[data-go]").forEach(button => {
      button.addEventListener("click", () => {
        setView(button.dataset.go);
      });
    });

    $("#mobileMenu").addEventListener("click", () => {
      $("#sidebar").classList.toggle("open");
    });

    $("#topSearchButton").addEventListener("click", () => {
      setView("explore");
      $("#catalogSearch").focus();
    });

    $("#catalogSearch").addEventListener("input", event => {
      state.search = event.target.value;
      state.page = 1;
      renderExplore();
    });

    $("#statusFilter").addEventListener("change", event => {
      state.status = event.target.value;
      state.page = 1;
      renderExplore();
    });

    $("#lessonBack").addEventListener("click", () => {
      setView(state.previousView || "explore");
    });

    $("#lessonBookmark").addEventListener("click", () => {
      if (state.currentLessonId) {
        toggleBookmark(state.currentLessonId);
      }
    });

    $("#lessonComplete").addEventListener("click", () => {
      if (state.currentLessonId) {
        toggleComplete(state.currentLessonId);
      }
    });

    $("#previousLesson").addEventListener("click", () => {
      const lessons = getLessonList();
      const index = getLessonIndex(state.currentLessonId);

      if (index > 0) openLesson(lessons[index - 1].id);
    });

    $("#nextLesson").addEventListener("click", () => {
      const lessons = getLessonList();
      const index = getLessonIndex(state.currentLessonId);

      if (index >= 0 && index < lessons.length - 1) {
        openLesson(lessons[index + 1].id);
      }
    });

    document.addEventListener("keydown", event => {
      const target = event.target;
      const typing = target &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);

      if (event.key === "/" && !typing) {
        event.preventDefault();
        setView("explore");
        $("#catalogSearch").focus();
      }

      if (event.key === "Escape") {
        $("#sidebar").classList.remove("open");
      }
    });
  }

  function refresh() {
    if (state.view === "home") renderHome();
    if (state.view === "explore") renderExplore();
    if (state.view === "bookmarks") renderBookmarks();
    if (state.view === "recent") renderRecent();
    if (state.view === "progress") renderProgress();
  }

  function initialize() {
    bindEvents();
    renderHome();
    renderExplore();
    setView("home");
  }

  window.PELDRA_LEARNING_CENTER = Object.freeze({
    version: "1.0.0",
    refresh,
    navigate: setView,
    openRecord,
    openLesson,
    getSessionState: () => ({
      view: state.view,
      bookmarks: [...state.bookmarks],
      recent: [...state.recent],
      completed: [...state.completed]
    })
  });

  initialize();

})();
