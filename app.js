
/* =========================================
   PELDRA — TEMPORARY TESTING VERSION
   No permanent browser storage.
========================================= */

const appData = {
  documents: [],
  notes: [],
  activities: [],
  quizAttempts: [],
  completedLessons: [],
  exploredSubjects: [],
  learningHistory: [],
  taskSubjects: [],
  tasks: [],
  user: null
};

let temporaryAccounts = [];
let catalogData = [];
let catalogPath = [];
let isRegistering = false;
let editingDocumentId = null;

const $ = id => document.getElementById(id);

function createId() {
  return Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* =========================================
   TEMPORARY TESTING STORAGE
========================================= */

// Data exists only in JavaScript memory.
// Refreshing or closing the page clears it.

function loadData() {
  appData.documents = [];
  appData.notes = [];
  appData.activities = [];
  appData.quizAttempts = [];
  appData.completedLessons = [];
  appData.exploredSubjects = [];
  appData.learningHistory = [];
  appData.taskSubjects = [];
  appData.tasks = [];
  appData.user = null;
}

function saveData() {
  // Intentionally disabled during testing.
}

function getAccounts() {
  return temporaryAccounts;
}

function saveAccounts(accounts) {
  temporaryAccounts = accounts;
}

function recordActivity(message) {
  appData.activities.unshift({
    id: createId(),
    message,
    date: new Date().toISOString()
  });

  appData.activities = appData.activities.slice(0, 100);
  renderActivity();
  updateStatistics();
}

function recordLearningHistory(type, title, detail = "") {
  appData.learningHistory.unshift({ id: createId(), type, title: String(title || "Learning activity"), detail: String(detail || ""), date: new Date().toISOString() });
  appData.learningHistory = appData.learningHistory.slice(0, 100);
  renderProgressHistory();
}

function trackSubjectExploration(subject) {
  if (!subject) return;
  const id = subject.id || subject.name;
  if (!appData.exploredSubjects.some(item => item.id === id)) appData.exploredSubjects.push({ id, name: subject.name });
  recordLearningHistory("subject", subject.name, "Explored a subject");
  recordActivity("Explored subject: " + subject.name);
}

function renderProgressHistory() {
  const host = $("progressLearningHistory");
  if (!host) return;
  if (!appData.learningHistory.length) { host.innerHTML = '<p class="empty-state">Your learning history will appear here as you explore PELDRA.</p>'; return; }
  host.innerHTML = appData.learningHistory.slice(0,30).map(item => {
    const icon = item.type === "completed" ? "✓" : item.type === "lesson" ? "▤" : item.type === "subject" ? "⌘" : "•";
    return '<article class="progress-history-item"><span class="progress-history-icon">'+icon+'</span><div><strong>'+escapeHTML(item.title)+'</strong><small>'+escapeHTML(item.detail)+'</small></div><time>'+formatDate(item.date)+'</time></article>';
  }).join("");
}

function formatDate(date) {
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

/* =========================================
   INTRO AND AUTHENTICATION
========================================= */

function showAuthentication() {
  $("intro").classList.add("hidden");

  if (appData.user) {
    showApplication();
  } else {
    $("authScreen").classList.remove("hidden");
  }
}

function setAuthMode(registering) {
  isRegistering = registering;

  $("authTitle").textContent = registering
    ? "Create your account."
    : "Welcome back.";

  $("authDescription").textContent = registering
    ? "Create a temporary testing account."
    : "Sign in to continue your learning journey.";

  $("nameField").classList.toggle("hidden", !registering);
  $("authName").required = registering;

  $("termsAgreement").classList.toggle("hidden", !registering);
  $("acceptTerms").required = registering;
  $("acceptTerms").checked = false;

  $("authSubmit").textContent = registering
    ? "Create account"
    : "Sign in";

  $("authSwitchText").textContent = registering
    ? "Already have an account?"
    : "New to PELDRA?";

  $("authSwitch").textContent = registering
    ? "Sign in"
    : "Create account";

  $("authMessage").textContent = "";
  $("googleMessage").textContent = "";
}

$("authSwitch").addEventListener("click", () => {
  setAuthMode(!isRegistering);
});

$("authForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("authEmail").value.trim().toLowerCase();
  const password = $("authPassword").value;
  const name = $("authName").value.trim();

  if (isRegistering) {
    if (!name) {
      $("authMessage").textContent =
        "Please enter your display name.";
      return;
    }

    if (!$("acceptTerms").checked) {
      $("authMessage").textContent =
        "Please accept the Terms and Conditions first.";
      return;
    }

    if (temporaryAccounts.some(account => account.email === email)) {
      $("authMessage").textContent =
        "This temporary account already exists in this session.";
      return;
    }

    temporaryAccounts.push({
      id: createId(),
      name,
      email,
      password
    });

    appData.user = { name, email };

    showApplication();
    recordActivity("Created a temporary PELDRA account.");
    return;
  }

  const account = temporaryAccounts.find(item =>
    item.email === email && item.password === password
  );

  if (!account) {
    $("authMessage").textContent =
      "Incorrect email or password, or no temporary account exists.";
    return;
  }

  appData.user = {
    name: account.name,
    email: account.email
  };

  showApplication();
  recordActivity("Signed in to PELDRA.");
});

/* GOOGLE SIGN-IN */

$("googleSignIn").addEventListener("click", () => {
  $("googleMessage").textContent =
    "Google sign-in is not connected yet. OAuth setup is required before this feature can work.";
});

/* TERMS LINKS */

document.querySelectorAll("[data-open-terms]").forEach(button => {
  button.addEventListener("click", () => {
    if (!$("appShell").classList.contains("hidden")) {
      showPage("terms");
    } else {
      $("authScreen").classList.add("hidden");
      $("appShell").classList.remove("hidden");
      showPage("terms");
    }
  });
});

function showApplication() {
  $("authScreen").classList.add("hidden");
  $("appShell").classList.remove("hidden");

  const name = appData.user?.name || "Learner";

  $("welcomeName").textContent = name;
  $("sidebarUser").textContent = name;
  $("userAvatar").textContent = name.charAt(0).toUpperCase();

  if (typeof loadDocumentsForUser === "function") loadDocumentsForUser();
  updateStatistics();
  renderDocuments();
  renderNotes();
  renderActivity();
  renderProgress();
  renderTasks();
  startTaskReminderLoop();
  showPage("overview");
}

$("logoutButton").addEventListener("click", () => {
  appData.user = null;
  appData.taskSubjects = [];
  appData.tasks = [];
  stopTaskReminderLoop();
  renderTasks();

  $("appShell").classList.add("hidden");
  $("authScreen").classList.remove("hidden");

  $("authForm").reset();
  setAuthMode(false);
});

/* =========================================
   NAVIGATION
========================================= */

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active-page");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  const target = $("page-" + pageName);

  if (!target) return;

  target.classList.add("active-page");

  const labels = {
    overview: "Overview",
    learning: "Learning Center",
    documents: "Documents",
    quizzes: "Quizzes",
    progress: "My Progress",
    tasks: "Tasks & Checklist",
    notes: "My Notes",
    about: "About PELDRA",
    plans: "Plans & Access",
    terms: "Terms and Conditions"
  };

  $("currentPageLabel").textContent =
    labels[pageName] || pageName;

  $("sidebar").classList.remove("open");

  if (pageName === "progress") renderProgress();
  if (pageName === "tasks") renderTasks();
  if (pageName === "learning") renderCatalog();
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

$("menuButton").addEventListener("click", () => {
  $("sidebar").classList.toggle("open");
});

/* =========================================
   SYSTEM 001 — CATALOG
========================================= */

async function loadCatalog() {
  try {
    const [catalogResponse, subjectResponse, coreTopicResponse, topicResponse, lessonResponse, supplementalLessonResponse] = await Promise.all([
      fetch("data.json"),
      fetch("subject-inventory.json"),
      fetch("core-topic-inventory.json"),
      fetch("topic-inventory.json"),
      fetch("lesson-inventory.json"),
      fetch("lesson-inventory-batch-2026-12-23-250.json")
    ]);

    if (!catalogResponse.ok || !subjectResponse.ok || !coreTopicResponse.ok || !topicResponse.ok || !lessonResponse.ok || !supplementalLessonResponse.ok) {
      throw new Error("Catalog data could not be loaded.");
    }

    const [data, inventoryData, coreTopicData, topicData, lessonData, supplementalLessonData] = await Promise.all([
      catalogResponse.json(),
      subjectResponse.json(),
      coreTopicResponse.json(),
      topicResponse.json(),
      lessonResponse.json(),
      supplementalLessonResponse.json()
    ]);

    catalogData = data.catalog || [];

    // Merge the independently maintained Subject inventory without
    // replacing existing hierarchy data. Prefix generated IDs with the
    // parent Core Subject ID so identically named Subjects cannot collide.
    const subjectInventory = inventoryData.subjects || {};
    catalogData.forEach(core => {
      const names = subjectInventory[core.id] || [];
      const existing = new Set((core.subjects || []).map(subject =>
        String(subject.name || "").trim().toLowerCase()
      ));

      names.forEach(name => {
        const cleanName = String(name || "").trim();
        const key = cleanName.toLowerCase();
        if (!cleanName || existing.has(key)) return;

        const slug = key.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        const id = "subject-" + core.id + "-" + slug;

        core.subjects = core.subjects || [];
        core.subjects.push({ id, name: cleanName, coreTopics: [] });
        existing.add(key);
      });
    });

    // Ensure every inventory Subject ID has a real Subject node.
    // This repairs older inventory entries whose Subject was not included
    // in the independently maintained Subject inventory.
    const coreTopicInventory = coreTopicData.coreTopics || {};
    const topicInventory = topicData.topics || {};
    const inventorySubjectIds = new Set([
      ...Object.keys(coreTopicInventory),
      ...Object.keys(topicInventory).filter(id => id !== "neuroscience")
    ]);
    const subjectNameOverrides = {
      "subject-core-business-management-and-finance-accounting-information-systems": "Accounting Information Systems",
      "subject-core-business-management-and-finance-financial-reporting": "Financial Reporting",
      "subject-core-business-management-and-finance-real-estate-finance": "Real Estate Finance",
      "subject-core-law-governance-and-public-service-public-integrity": "Public Integrity"
    };

    inventorySubjectIds.forEach(subjectId => {
      const alreadyExists = catalogData.some(core =>
        (core.subjects || []).some(subject => subject.id === subjectId)
      );
      if (alreadyExists) return;

      const parentCore = catalogData.find(core =>
        subjectId.startsWith("subject-" + core.id + "-")
      );
      if (!parentCore) return;

      const suffix = subjectId.slice(("subject-" + parentCore.id + "-").length);
      const subjectName = subjectNameOverrides[subjectId] ||
        suffix.split("-").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
      parentCore.subjects = parentCore.subjects || [];
      parentCore.subjects.push({ id: subjectId, name: subjectName, coreTopics: [] });
    });

    // Merge curated Core Topic groups by stable Subject ID. Existing groups
    // are retained; matching names are not duplicated.
    catalogData.forEach(core => {
      (core.subjects || []).forEach(subject => {
        const names = coreTopicInventory[subject.id] || [];
        const existing = new Set((subject.coreTopics || []).map(group =>
          String(group.name || "").trim().toLowerCase()
        ));

        names.forEach(name => {
          const cleanName = String(name || "").trim();
          const key = cleanName.toLowerCase();
          if (!cleanName || existing.has(key)) return;

          const slug = key.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          subject.coreTopics = subject.coreTopics || [];
          subject.coreTopics.push({
            id: "core-topic-" + subject.id + "-" + slug,
            name: cleanName,
            topics: []
          });
          existing.add(key);
        });
      });
    });

    // Add Topics without discarding valid inventory content. If an inventory
    // group name is absent from the Core Topic list, create that Core Topic
    // group rather than silently dropping its Topics.
    function mergeTopicsIntoSubject(subject, subjectTopics) {
      if (!subject || !subjectTopics || typeof subjectTopics !== "object") return;

      Object.entries(subjectTopics).forEach(([groupName, topicNames]) => {
        if (!Array.isArray(topicNames)) return;
        const cleanGroupName = String(groupName || "").trim();
        if (!cleanGroupName) return;

        subject.coreTopics = subject.coreTopics || [];
        let group = subject.coreTopics.find(item =>
          String(item.name || "").trim().toLowerCase() === cleanGroupName.toLowerCase()
        );

        if (!group) {
          const groupSlug = cleanGroupName.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          group = {
            id: "core-topic-" + subject.id + "-" + groupSlug,
            name: cleanGroupName,
            topics: []
          };
          subject.coreTopics.push(group);
        }

        group.topics = group.topics || [];
        const existing = new Set(group.topics.map(topic =>
          String(topic.name || "").trim().toLowerCase()
        ));

        topicNames.forEach(name => {
          const cleanName = String(name || "").trim();
          const key = cleanName.toLowerCase();
          if (!cleanName || existing.has(key)) return;
          const slug = key.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          const groupSlug = String(group.name || "").toLowerCase()
            .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          group.topics.push({
            id: "topic-" + subject.id + "-" + groupSlug + "-" + slug,
            name: cleanName,
            lessons: []
          });
          existing.add(key);
        });
      });
    }

    // Merge all Subject-keyed Topic inventories, including groups that need
    // to be restored as Core Topics.
    catalogData.forEach(core => {
      (core.subjects || []).forEach(subject => {
        mergeTopicsIntoSubject(subject, topicInventory[subject.id] || {});
      });
    });

    // Legacy Neuroscience inventory: its ten group labels belong under the
    // Molecular Neuroscience and Cellular Neuroscience Subjects.
    const neuroscienceCore = catalogData.find(core => core.id === "core-neuroscience");
    const neuroscienceSubjects = neuroscienceCore?.subjects || [];
    const molecularNeuroscience = neuroscienceSubjects.find(subject =>
      subject.id === "subject-core-neuroscience-molecular-neuroscience"
    );
    const cellularNeuroscience = neuroscienceSubjects.find(subject =>
      subject.id === "subject-core-neuroscience-cellular-neuroscience"
    );
    const legacyNeuroscience = topicInventory.neuroscience || {};
    const molecularGroups = [
      "Neuronal and glial molecular architecture",
      "Neurotransmitters and neuromodulators",
      "Molecular signaling pathways",
      "Gene expression and epigenetic regulation",
      "Synaptic proteins and plasticity",
      "Molecular mechanisms of neurological disease"
    ];
    const cellularGroups = [
      "Neuronal cell types and morphology",
      "Glial cell biology",
      "Membrane excitability",
      "Synaptic transmission"
    ];

    const molecularTopics = {};
    const cellularTopics = {};
    molecularGroups.forEach(name => {
      if (legacyNeuroscience[name]) molecularTopics[name] = legacyNeuroscience[name];
    });
    cellularGroups.forEach(name => {
      if (legacyNeuroscience[name]) cellularTopics[name] = legacyNeuroscience[name];
    });
    mergeTopicsIntoSubject(molecularNeuroscience, molecularTopics);
    mergeTopicsIntoSubject(cellularNeuroscience, cellularTopics);

    // Merge independently maintained Lesson content after all Topic nodes
    // have been reconstructed from the base catalog and Topic inventory.
    const lessonInventory = lessonData.lessons || {};
    const supplementalLessonInventory = supplementalLessonData.lessons || {};
    Object.entries(supplementalLessonInventory).forEach(([subjectId, groups]) => {
      const subjectTarget = lessonInventory[subjectId] || (lessonInventory[subjectId] = {});
      Object.entries(groups || {}).forEach(([groupName, topics]) => {
        const groupTarget = subjectTarget[groupName] || (subjectTarget[groupName] = {});
        Object.entries(topics || {}).forEach(([topicName, records]) => {
          groupTarget[topicName] = [...(groupTarget[topicName] || []), ...(records || [])];
        });
      });
    });
    let mergedLessonCount = 0;
    catalogData.forEach(core => {
      (core.subjects || []).forEach(subject => {
        const subjectLessons = lessonInventory[subject.id] || {};
        (subject.coreTopics || []).forEach(group => {
          const groupLessons = subjectLessons[group.name] || {};
          (group.topics || []).forEach(topic => {
            const lessons = groupLessons[topic.name];
            if (!Array.isArray(lessons) || !lessons.length) return;
            topic.lessons = topic.lessons || [];
            const existing = new Set(topic.lessons.map(lesson =>
              String(lesson.id || lesson.title || "").trim().toLowerCase()
            ));
            lessons.forEach(lesson => {
              const key = String(lesson.id || lesson.title || "").trim().toLowerCase();
              if (!key || existing.has(key)) return;
              topic.lessons.push(lesson);
              existing.add(key);
              mergedLessonCount++;
            });
          });
        });
      });
    });
    console.info("PELDRA Lesson inventory loaded:", mergedLessonCount, "lessons.");

    catalogPath = [];
    renderCatalog();
  } catch (error) {
    $("catalogContainer").innerHTML =
      '<p class="empty-state">The catalog could not be loaded. Open this website through GitHub Pages or a local web server.</p>';
  }
}
function renderCatalog(searchTerm = "") {
  if (arguments.length > 0) catalogPath = [];
  renderCatalogScreen(String(searchTerm || "").trim().toLowerCase());
}

function renderCatalogScreen(search = "") {
  const container = $("catalogContainer");
  if (!container) return;

  const matches = value => String(value || "").toLowerCase().includes(search);
  const core = catalogPath.length
    ? catalogData[catalogPath[0].coreIndex]
    : null;
  const subject = catalogPath.length > 1
    ? core?.subjects?.[catalogPath[1].subjectIndex]
    : null;
  const group = catalogPath.length > 2
    ? subject?.coreTopics?.[catalogPath[2].groupIndex]
    : null;
  const topic = catalogPath.length > 3
    ? group?.topics?.[catalogPath[3].topicIndex]
    : null;
  const lesson = catalogPath.length > 4
    ? topic?.lessons?.[catalogPath[4].lessonIndex]
    : null;

  const breadcrumb = () => {
    const labels = ["Learning Center"];
    if (core) labels.push(core.coreSubject);
    if (subject) labels.push(subject.name);
    if (group) labels.push(group.name);
    if (topic) labels.push(topic.name);
    if (lesson) labels.push(lesson.title);
    return `
      <nav class="catalog-breadcrumbs" aria-label="Catalog navigation">
        ${labels.map((label, index) => index === labels.length - 1
          ? `<span class="catalog-breadcrumb-current">${escapeHTML(label)}</span>`
          : `<button type="button" data-catalog-crumb="${index}" class="catalog-breadcrumb-button">${escapeHTML(label)}</button><span aria-hidden="true">/</span>`
        ).join("")}
      </nav>`;
  };

  const header = (eyebrow, title, count = "") => `
    <div class="catalog-screen-header">
      <div>
        <span class="catalog-level-label">${escapeHTML(eyebrow)}</span>
        <h2>${escapeHTML(title)}</h2>
      </div>
      ${count ? `<span class="catalog-directory-total">${escapeHTML(count)}</span>` : ""}
    </div>`;

  const backButton = () => catalogPath.length
    ? '<button type="button" class="catalog-back-button" data-catalog-action="back">← Back</button>'
    : "";

  const empty = message => `<p class="empty-state catalog-empty-state">${escapeHTML(message)}</p>`;

  const card = (action, index, title, meta, extra = "") => `
    <button type="button" class="catalog-navigation-card"
      data-catalog-action="${action}" data-catalog-index="${index}">
      <span class="catalog-navigation-card-copy">
        <strong>${escapeHTML(title)}</strong>
        <small>${escapeHTML(meta)}</small>
      </span>
      <span class="catalog-navigation-arrow" aria-hidden="true">↗</span>
      ${extra}
    </button>`;

  let content = "";

  if (!catalogPath.length) {
    const filtered = (catalogData || []).map((item, index) => ({ ...item, index }))
      .filter(item => {
        if (!search) return true;
        return matches(item.coreSubject) || (item.subjects || []).some(itemSubject =>
          matches(itemSubject.name) || (itemSubject.coreTopics || []).some(itemGroup =>
            matches(itemGroup.name) || (itemGroup.topics || []).some(itemTopic =>
              matches(itemTopic.name) || (itemTopic.lessons || []).some(itemLesson =>
                matches(itemLesson.title) || matches(itemLesson.description)
              )
            )
          )
        );
      });

    content = header("KNOWLEDGE DIRECTORY", "Explore Core Subjects",
      `${catalogData.length} Core Subjects`) +
      (filtered.length
        ? `<div class="catalog-navigation-grid">${filtered.map(item =>
            card("core", item.index, item.coreSubject,
              `${(item.subjects || []).length} Subjects`)
          ).join("")}</div>`
        : empty("No matching Core Subjects found. Try another keyword."));
  } else if (catalogPath.length === 1) {
    const items = core?.subjects || [];
    content = backButton() + header("CORE SUBJECT", core?.coreSubject || "Core Subject",
      `${items.length} Subjects`) +
      (items.length
        ? `<div class="catalog-navigation-grid">${items.map((item, index) =>
            card("subject", index, item.name,
              `${(item.coreTopics || []).length} Core Topics`)
          ).join("")}</div>`
        : empty("Subjects for this Core Subject are being organized."));
  } else if (catalogPath.length === 2) {
    const items = subject?.coreTopics || [];
    content = backButton() + header("SUBJECT", subject?.name || "Subject",
      `${items.length} Core Topics`) +
      (items.length
        ? `<div class="catalog-navigation-grid">${items.map((item, index) =>
            card("group", index, item.name,
              `${(item.topics || []).length} Topics`)
          ).join("")}</div>`
        : empty("Core Topics for this Subject are being expanded. This section will fill as the audited topic inventory is added."));
  } else if (catalogPath.length === 3) {
    const items = group?.topics || [];
    content = backButton() + header("CORE TOPIC", group?.name || "Core Topic",
      `${items.length} Topics`) +
      (items.length
        ? `<div class="catalog-navigation-grid">${items.map((item, index) =>
            card("topic", index, item.name,
              `${(item.lessons || []).length} Lessons`)
          ).join("")}</div>`
        : empty("Topics within this Core Topic are the next level of catalog development."));
  } else if (catalogPath.length === 4) {
    const items = topic?.lessons || [];
    content = backButton() + header("TOPIC", topic?.name || "Topic",
      `${items.length} Lessons`) +
      (items.length
        ? `<div class="catalog-navigation-grid">${items.map((item, index) =>
            card("lesson", index, item.title,
              item.description || "Open lesson")
          ).join("")}</div>`
        : empty("Lessons for this Topic are being developed."));
  } else if (catalogPath.length === 5 && lesson) {
    const lessonId = lesson.id || lesson.title;
    const completed = appData.completedLessons.includes(lessonId);
    content = backButton() + `
      <article class="catalog-lesson-detail">
        <span class="catalog-level-label">LESSON</span>
        <h2>${escapeHTML(lesson.title)}</h2>
        <p class="catalog-lesson-description">${escapeHTML(lesson.description || "")}</p>
        <button class="small-button catalog-complete-button" type="button"
          data-catalog-action="complete" ${completed ? "disabled" : ""}>
          ${completed ? "Completed" : "Mark lesson complete"}
        </button>
        ${(lesson.objectives || []).length ? `
          <section class="catalog-detail-block"><strong>Learning objectives</strong>
            <ul>${lesson.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
          </section>` : ""}
        ${(lesson.sections || []).map(section => `
          <section class="catalog-lesson-section">
            <h3>${escapeHTML(section.heading)}</h3>
            <p>${escapeHTML(section.content)}</p>
          </section>`).join("")}
        ${lesson.example ? `
          <section class="catalog-lesson-section"><h3>Guided example</h3>
            <p>${escapeHTML(lesson.example)}</p></section>` : ""}
        ${(lesson.practice || []).length ? `
          <section class="catalog-lesson-section"><h3>Practice activities</h3>
            <ol>${lesson.practice.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ol>
          </section>` : ""}
      </article>`;
  } else {
    catalogPath = [];
    renderCatalogScreen(search);
    return;
  }

  container.innerHTML = breadcrumb() + content;

  if (!container.dataset.catalogNavigationBound) {
    container.dataset.catalogNavigationBound = "true";
    container.addEventListener("click", event => {
      const button = event.target.closest("[data-catalog-action], [data-catalog-crumb]");
      if (!button || !container.contains(button)) return;

      if (button.hasAttribute("data-catalog-crumb")) {
        const crumbIndex = Number(button.dataset.catalogCrumb);
        catalogPath = catalogPath.slice(0, crumbIndex);
        renderCatalogScreen();
        return;
      }

      const action = button.dataset.catalogAction;
      const index = Number(button.dataset.catalogIndex);

      if (action === "back") {
        catalogPath.pop();
      } else if (action === "core") {
        catalogPath = [{ level: "subjects", coreIndex: index }];
      } else if (action === "subject") {
        catalogPath.push({ level: "coreTopics", subjectIndex: index });
        const openedSubject = catalogData[catalogPath[0]?.coreIndex]?.subjects?.[index];
        if (openedSubject) trackSubjectExploration(openedSubject);
      } else if (action === "group") {
        catalogPath.push({ level: "topics", groupIndex: index });
      } else if (action === "topic") {
        catalogPath.push({ level: "lessons", topicIndex: index });
      } else if (action === "lesson") {
        catalogPath.push({ level: "lesson", lessonIndex: index });
        const openedCore = catalogData[catalogPath[0]?.coreIndex];
        const openedSubject = openedCore?.subjects?.[catalogPath[1]?.subjectIndex];
        const openedTopic = openedSubject?.coreTopics?.[catalogPath[2]?.groupIndex]?.topics?.[catalogPath[3]?.topicIndex];
        const openedLesson = openedTopic?.lessons?.[index];
        if (openedLesson) { recordLearningHistory("lesson", openedLesson.title, "Opened lesson · " + (openedSubject?.name || "Learning Center")); recordActivity("Opened lesson: " + openedLesson.title); }
      } else if (action === "complete") {
        const currentCore = catalogData[catalogPath[0]?.coreIndex];
        const currentSubject = currentCore?.subjects?.[catalogPath[1]?.subjectIndex];
        const currentGroup = currentSubject?.coreTopics?.[catalogPath[2]?.groupIndex];
        const currentTopic = currentGroup?.topics?.[catalogPath[3]?.topicIndex];
        const currentLesson = currentTopic?.lessons?.[catalogPath[4]?.lessonIndex];
        const id = currentLesson?.id || currentLesson?.title;
        if (id && !appData.completedLessons.includes(id)) {
          appData.completedLessons.push(id);
          recordLearningHistory("completed", currentLesson.title, "Completed lesson");
          recordActivity("Completed lesson: " + currentLesson.title);
          updateStatistics();
        }
      }

      renderCatalogScreen();
    });
  }
}
$("catalogSearch").addEventListener("input", event => {
  renderCatalog(event.target.value);
});

/* SYSTEM 002 document functions are implemented in documents.js. */

/* SYSTEM 003 — Quizzes are implemented in quizzes.js. */

/* =========================================
   MY NOTES
========================================= */

function renderNotes() {
  const container = $("notesList");

  if (!appData.notes.length) {
    container.innerHTML =
      '<p class="empty-state">Your personal notes will appear here.</p>';
    return;
  }

  container.innerHTML = appData.notes.map(note => `
    <article class="note-card">
      <h3>${escapeHTML(note.title)}</h3>
      <p>${escapeHTML(note.content)}</p>
      <p>Updated: ${formatDate(note.updatedAt)}</p>
      <div class="item-actions">
        <button class="small-button" data-edit-note="${note.id}">Edit</button>
        <button class="small-button" data-delete-note="${note.id}">Delete</button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-edit-note]")
    .forEach(button => {
      button.addEventListener("click", () => {
        editNote(button.dataset.editNote);
      });
    });

  container.querySelectorAll("[data-delete-note]")
    .forEach(button => {
      button.addEventListener("click", () => {
        deleteNote(button.dataset.deleteNote);
      });
    });
}

$("addNote").addEventListener("click", () => {
  const title = $("noteTitle").value.trim();
  const content = $("noteContent").value.trim();

  if (!title || !content) {
    alert("Please enter both a note title and content.");
    return;
  }

  appData.notes.unshift({
    id: createId(),
    title,
    content,
    updatedAt: new Date().toISOString()
  });

  $("noteTitle").value = "";
  $("noteContent").value = "";

  renderNotes();
  updateStatistics();
  recordActivity("Created note: " + title);
});

function editNote(id) {
  const note = appData.notes.find(item => item.id === id);

  if (!note) return;

  const title = prompt("Edit note title:", note.title);
  if (title === null) return;

  const content = prompt("Edit note content:", note.content);
  if (content === null) return;

  if (!title.trim() || !content.trim()) return;

  note.title = title.trim();
  note.content = content.trim();
  note.updatedAt = new Date().toISOString();

  renderNotes();
}

function deleteNote(id) {
  if (!confirm("Delete this note?")) return;

  appData.notes = appData.notes.filter(item =>
    item.id !== id
  );

  renderNotes();
  updateStatistics();
}

/* =========================================
   SYSTEM 005 — TASKS & CHECKLIST
   Demo-only in-memory data and in-app reminders.
========================================= */

let taskReminderTimer = null;
let taskReminderIntervalMs = 30 * 60 * 1000;
let taskNextReminderAt = 0;
let taskBrowserNotificationsEnabled = false;

function addTaskSubject(name) {
  const clean = String(name || "").trim();
  if (!clean) return;
  if (appData.taskSubjects.some(item => item.name.toLowerCase() === clean.toLowerCase())) {
    $("taskSubjectName").setCustomValidity("That subject is already on your list.");
    $("taskSubjectName").reportValidity();
    return;
  }
  $("taskSubjectName").setCustomValidity("");
  appData.taskSubjects.push({ id: createId(), name: clean, done: false });
  $("taskSubjectName").value = "";
  renderTasks();
  recordActivity("Added subject checklist: " + clean);
}

function addTask(data) {
  const title = String(data.title || "").trim();
  if (!title) return;
  appData.tasks.unshift({
    id: createId(),
    title,
    type: data.type || "task",
    subjectId: data.subjectId || "",
    deadline: data.deadline || "",
    priority: data.priority || "normal",
    details: data.details || "",
    done: false,
    createdAt: new Date().toISOString()
  });
  renderTasks();
  recordActivity("Added to checklist: " + title);
}

function taskDeadlineState(task) {
  if (!task.deadline || task.done) return "none";
  const time = new Date(task.deadline).getTime();
  if (!Number.isFinite(time)) return "none";
  if (time < Date.now()) return "overdue";
  if (time - Date.now() <= 48 * 60 * 60 * 1000) return "soon";
  return "upcoming";
}

function renderTasks() {
  const subjectHost = $("taskSubjectList");
  const taskHost = $("taskList");
  if (!subjectHost || !taskHost) return;

  subjectHost.innerHTML = appData.taskSubjects.length
    ? appData.taskSubjects.map(subject => '<div class="task-subject-row '+(subject.done?'is-done':'')+'"><input type="checkbox" data-task-subject-toggle="'+escapeHTML(subject.id)+'" '+(subject.done?'checked':'')+' aria-label="Mark '+escapeHTML(subject.name)+' as completed"><span>'+escapeHTML(subject.name)+'</span><button type="button" class="task-remove-button" data-task-subject-delete="'+escapeHTML(subject.id)+'" aria-label="Remove '+escapeHTML(subject.name)+'">×</button></div>').join("")
    : '<p class="empty-state">Add the subjects you are currently studying.</p>';

  const select = $("taskSubjectSelect");
  if (select) {
    const current = select.value;
    select.innerHTML = '<option value="">No subject</option>' + appData.taskSubjects.map(subject => '<option value="'+escapeHTML(subject.id)+'">'+escapeHTML(subject.name)+'</option>').join("");
    if (appData.taskSubjects.some(subject => subject.id === current)) select.value = current;
  }

  const filter = $("taskFilter")?.value || "all";
  const filtered = appData.tasks.filter(task => {
    if (filter === "pending") return !task.done;
    if (filter === "completed") return task.done;
    if (filter === "project") return task.type === "project";
    if (filter === "overdue") return taskDeadlineState(task) === "overdue";
    return true;
  });
  taskHost.innerHTML = filtered.length ? filtered.map(task => {
    const subject = appData.taskSubjects.find(item => item.id === task.subjectId);
    const deadlineState = taskDeadlineState(task);
    const deadlineText = task.deadline ? new Date(task.deadline).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "No deadline";
    const typeLabel = task.type === "project" ? "Project" : task.type === "study" ? "Study / Review" : "Task / Assignment";
    return '<article class="task-item '+(task.done?'is-done':'')+'"><label class="task-check-wrap"><input type="checkbox" data-task-toggle="'+escapeHTML(task.id)+'" '+(task.done?'checked':'')+' aria-label="Mark '+escapeHTML(task.title)+' as '+(task.done?'not completed':'completed')+'"></label><div class="task-item-content"><div class="task-item-top"><span class="task-type-tag">'+typeLabel+'</span><span class="task-priority '+escapeHTML(task.priority)+'">'+escapeHTML(task.priority)+' priority</span></div><h3>'+escapeHTML(task.title)+'</h3><p class="task-item-subject">'+escapeHTML(subject?.name || "No subject assigned")+'</p>'+(task.details?'<p class="task-item-details">'+escapeHTML(task.details)+'</p>':'')+'<div class="task-item-meta"><span class="task-deadline '+deadlineState+'">◷ '+escapeHTML(deadlineText)+(deadlineState==="overdue"?" · Overdue":deadlineState==="soon"?" · Due soon":"")+'</span></div></div><button type="button" class="task-remove-button task-delete" data-task-delete="'+escapeHTML(task.id)+'" aria-label="Delete '+escapeHTML(task.title)+'">×</button></article>';
  }).join("") : '<p class="empty-state">'+(appData.tasks.length?'No items match this filter.':'Add an assignment, project, or study task to get started.')+'</p>';

  const completed = appData.tasks.filter(task => task.done).length;
  const pending = appData.tasks.length - completed;
  const upcoming = appData.tasks.filter(task => !task.done && ["soon","upcoming","overdue"].includes(taskDeadlineState(task))).length;
  const set = (id, value) => { const node = $(id); if (node) node.textContent = value; };
  set("taskCompletedCount", completed);
  set("taskPendingCount", pending);
  set("taskUpcomingCount", upcoming);
  set("taskSubjectCount", appData.taskSubjects.length);
}

function showTaskReminder() {
  const pending = appData.tasks.filter(task => !task.done);
  if (!pending.length) return;
  const overdue = pending.filter(task => taskDeadlineState(task) === "overdue").length;
  const dueSoon = pending.filter(task => taskDeadlineState(task) === "soon").length;
  const message = overdue
    ? "You have " + overdue + " overdue item" + (overdue === 1 ? "" : "s") + ". Take a look at your checklist."
    : dueSoon
      ? dueSoon + " task" + (dueSoon === 1 ? " is" : "s are") + " due within 48 hours. Keep going!"
      : "A quick check-in: you have " + pending.length + " unfinished task" + (pending.length === 1 ? "" : "s") + ".";
  const toast = $("taskReminderToast");
  if (toast) {
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.add("hidden"), 9000);
  }
  if (taskBrowserNotificationsEnabled && "Notification" in window && Notification.permission === "granted") {
    new Notification("PELDRA reminder", { body: message, tag: "peldra-task-reminder" });
  }
}

function startTaskReminderLoop() {
  stopTaskReminderLoop();
  taskNextReminderAt = Date.now() + taskReminderIntervalMs;
  taskReminderTimer = setInterval(() => {
    if (Date.now() >= taskNextReminderAt) {
      showTaskReminder();
      taskNextReminderAt = Date.now() + taskReminderIntervalMs;
    }
  }, 15000);
}

function stopTaskReminderLoop() {
  if (taskReminderTimer) clearInterval(taskReminderTimer);
  taskReminderTimer = null;
  taskNextReminderAt = 0;
}

$("taskSubjectForm")?.addEventListener("submit", event => {
  event.preventDefault();
  addTaskSubject($("taskSubjectName").value);
});

$("taskCreateForm")?.addEventListener("submit", event => {
  event.preventDefault();
  addTask({
    title: $("taskTitle").value,
    type: $("taskType").value,
    subjectId: $("taskSubjectSelect").value,
    deadline: $("taskDeadline").value,
    priority: $("taskPriority").value,
    details: $("taskDetails").value.trim()
  });
  $("taskCreateForm").reset();
});

$("taskFilter")?.addEventListener("change", renderTasks);
$("taskReminderInterval")?.addEventListener("change", event => {
  taskReminderIntervalMs = Math.max(1, Number(event.target.value) || 30) * 60 * 1000;
  if (taskReminderTimer) startTaskReminderLoop();
  $("taskReminderStatus").textContent = "In-app reminders will appear every " + event.target.options[event.target.selectedIndex].text + " while this demo is open.";
});

$("enableTaskNotifications")?.addEventListener("click", async () => {
  if (!("Notification" in window)) {
    $("taskReminderStatus").textContent = "Browser notifications are not supported here. In-app reminders will still work.";
    return;
  }
  const permission = await Notification.requestPermission();
  taskBrowserNotificationsEnabled = permission === "granted";
  $("taskReminderStatus").textContent = taskBrowserNotificationsEnabled
    ? "Browser notifications enabled for this open demo session."
    : "Notifications were not enabled. In-app reminders will still work.";
});

document.addEventListener("change", event => {
  const subjectToggle = event.target.closest("[data-task-subject-toggle]");
  if (subjectToggle) {
    const subject = appData.taskSubjects.find(item => item.id === subjectToggle.dataset.taskSubjectToggle);
    if (subject) { subject.done = subjectToggle.checked; renderTasks(); }
    return;
  }
  const taskToggle = event.target.closest("[data-task-toggle]");
  if (taskToggle) {
    const task = appData.tasks.find(item => item.id === taskToggle.dataset.taskToggle);
    if (task) {
      task.done = taskToggle.checked;
      renderTasks();
      recordActivity((task.done ? "Completed: " : "Reopened: ") + task.title);
    }
  }
});

document.addEventListener("click", event => {
  const subjectDelete = event.target.closest("[data-task-subject-delete]");
  if (subjectDelete) {
    const id = subjectDelete.dataset.taskSubjectDelete;
    appData.taskSubjects = appData.taskSubjects.filter(item => item.id !== id);
    appData.tasks.forEach(task => { if (task.subjectId === id) task.subjectId = ""; });
    renderTasks();
    return;
  }
  const taskDelete = event.target.closest("[data-task-delete]");
  if (taskDelete) {
    appData.tasks = appData.tasks.filter(item => item.id !== taskDelete.dataset.taskDelete);
    renderTasks();
  }
});

/* =========================================
   SYSTEM 004 — MY PROGRESS
========================================= */

function updateStatistics() {
  const attempts=appData.quizAttempts||[], lessons=appData.completedLessons||[], subjects=appData.exploredSubjects||[];
  const documents=appData.documents.length;
  const average=attempts.length?Math.round(attempts.reduce((s,x)=>s+Number(x.percentage||0),0)/attempts.length):0;
  const total=attempts.reduce((s,x)=>s+Number(x.total||0),0), correct=attempts.reduce((s,x)=>s+Number(x.score||0),0);
  const accuracy=total?Math.round(correct/total*100):0;
  $("statDocuments").textContent=documents;$("statQuizzes").textContent=attempts.length;$("statLessons").textContent=lessons.length;$("statNotes").textContent=appData.notes.length;
  $("progressLessons").textContent=lessons.length;$("progressAttempts").textContent=attempts.length;$("progressAverage").textContent=average+"%";$("progressDocuments").textContent=documents;
  const set=(id,value)=>{const el=$(id);if(el)el.textContent=value;};
  set("progressSubjects",subjects.length);set("progressActivity",appData.activities.length);set("progressAccuracy",accuracy+"% accuracy");set("progressLessonStat",lessons.length);set("progressSubjectStat",subjects.length);set("progressQuestionsAnswered",total);set("progressCorrectAnswers",correct);
  const best=attempts.length?Math.max(...attempts.map(x=>Number(x.percentage||0))):null,latest=attempts.length?Number(attempts[0].percentage||0):null;
  const improvement=attempts.length>=2?latest-Number(attempts[attempts.length-1].percentage||0):null;
  set("progressBestScore",best===null?"—":best+"%");set("progressLatestScore",latest===null?"—":latest+"%");set("progressImprovement",improvement===null?"Need 2 attempts":(improvement>0?"+":"")+improvement+"%");
  const chart=$("progressScoreChart");
  if(chart)chart.innerHTML=attempts.length?attempts.slice(0,8).map((item,i)=>{const score=Math.max(0,Math.min(100,Number(item.percentage||0)));return '<div class="progress-score-row"><div class="progress-score-label"><strong>'+escapeHTML(item.title||("Quiz attempt "+(i+1)))+'</strong><span>'+score+'% · '+escapeHTML(item.mode||"quiz")+'</span></div><div class="progress-score-track"><span style="width:'+score+'%"></span></div></div>';}).join(""):'<p class="empty-state">Complete a quiz to see your score history.</p>';
}


function renderActivity() {
  const activityHTML = appData.activities.length
    ? appData.activities.slice(0, 8).map(item => `
      <div class="activity-item">
        ${escapeHTML(item.message)}
        <small>${formatDate(item.date)}</small>
      </div>
    `).join("")
    : '<p class="empty-state">Your learning activity will appear here.</p>';

  $("recentActivity").innerHTML = activityHTML;

  if ($("progressHistory")) {
    $("progressHistory").innerHTML = activityHTML;
  }
}

function renderProgress() {
  updateStatistics();
  renderActivity();
  renderProgressHistory();
}

/* =========================================
   STARTUP
========================================= */

function initializeApp() {
  loadData();
  loadCatalog();

  // Play the cinematic intro automatically, then continue to authentication.
  setTimeout(showAuthentication, 12800);
}

initializeApp();
