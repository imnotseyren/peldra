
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
  showPage("overview");
}

$("logoutButton").addEventListener("click", () => {
  appData.user = null;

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
    notes: "My Notes",
    about: "About PELDRA",
    terms: "Terms and Conditions"
  };

  $("currentPageLabel").textContent =
    labels[pageName] || pageName;

  $("sidebar").classList.remove("open");

  if (pageName === "progress") renderProgress();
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
    const [catalogResponse, subjectResponse, coreTopicResponse, topicResponse] = await Promise.all([
      fetch("data.json"),
      fetch("subject-inventory.json"),
      fetch("core-topic-inventory.json"),
      fetch("topic-inventory.json")
    ]);

    if (!catalogResponse.ok || !subjectResponse.ok || !coreTopicResponse.ok || !topicResponse.ok) {
      throw new Error("Catalog data could not be loaded.");
    }

    const [data, inventoryData, coreTopicData, topicData] = await Promise.all([
      catalogResponse.json(),
      subjectResponse.json(),
      coreTopicResponse.json(),
      topicResponse.json()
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

    // Merge curated Core Topic groups by stable Subject ID. Existing groups
    // are retained; matching names are not duplicated.
    const coreTopicInventory = coreTopicData.coreTopics || {};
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

    // Merge curated Topics by Subject ID and Core Topic group name.
    // Preserve existing Topics and Lessons; append only distinct missing names.
    const topicInventory = topicData.topics || {};
    catalogData.forEach(core => {
      (core.subjects || []).forEach(subject => {
        const subjectTopics = topicInventory[subject.id] || {};
        Object.entries(subjectTopics).forEach(([groupName, topicNames]) => {
          const group = (subject.coreTopics || []).find(item =>
            String(item.name || "").trim().toLowerCase() === String(groupName || "").trim().toLowerCase()
          );
          if (!group || !Array.isArray(topicNames)) return;
          group.topics = group.topics || [];
          const existing = new Set(group.topics.map(topic =>
            String(topic.name || "").trim().toLowerCase()
          ));
          topicNames.forEach(name => {
            const cleanName = String(name || "").trim();
            const key = cleanName.toLowerCase();
            if (!cleanName || existing.has(key)) return;
            const slug = key.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            const groupSlug = String(group.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            group.topics.push({
              id: "topic-" + subject.id + "-" + groupSlug + "-" + slug,
              name: cleanName,
              lessons: []
            });
            existing.add(key);
          });
        });
      });
    });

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

  // Seven-second introduction.
  setTimeout(showAuthentication, 7000);
}

initializeApp();
