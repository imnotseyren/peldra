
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
  user: null
};

let temporaryAccounts = [];
let catalogData = [];
let isRegistering = false;
let editingDocumentId = null;
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const $ = id => document.getElementById(id);

const sampleQuestions = [
  {
    question: "Which branch of mathematics deals with variables and equations?",
    choices: ["Geometry", "Algebra", "Statistics", "Trigonometry"],
    answer: 1,
    explanation: "Algebra uses symbols and variables to represent numbers and relationships."
  },
  {
    question: "Which particle has a negative electrical charge?",
    choices: ["Proton", "Neutron", "Electron", "Nucleus"],
    answer: 2,
    explanation: "Electrons have a negative electrical charge."
  },
  {
    question: "What is the basic unit of life?",
    choices: ["Atom", "Cell", "Tissue", "Organ"],
    answer: 1,
    explanation: "The cell is the basic structural and functional unit of life."
  }
];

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

  appData.activities = appData.activities.slice(0, 50);

  renderActivity();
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
    const [catalogResponse, subjectResponse] = await Promise.all([
      fetch("data.json"),
      fetch("subject-inventory.json")
    ]);

    if (!catalogResponse.ok || !subjectResponse.ok) {
      throw new Error("Catalog data could not be loaded.");
    }

    const [data, inventoryData] = await Promise.all([
      catalogResponse.json(),
      subjectResponse.json()
    ]);

    catalogData = data.catalog || [];

    // Merge the independently maintained Subject inventory into the
    // matching Core Subjects without replacing existing hierarchy data.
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

        const id = "subject-" + key
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

        core.subjects = core.subjects || [];
        core.subjects.push({ id, name: cleanName, coreTopics: [] });
        existing.add(key);
      });
    });

    renderCatalog();
  } catch (error) {
    $("catalogContainer").innerHTML =
      '<p class="empty-state">The catalog could not be loaded. Open this website through GitHub Pages or a local web server.</p>';
  }
}
function renderCatalog(searchTerm = "") {
  const container = $("catalogContainer");
  if (!container) return;

  const search = String(searchTerm || "").trim().toLowerCase();
  const matches = value => String(value || "").toLowerCase().includes(search);

  // Search identifies relevant Core Subjects, but their Subjects stay hidden
  // until the learner deliberately opens the Core Subject.
  const filtered = (catalogData || []).map((core, originalIndex) => {
    const nestedMatch = (core.subjects || []).some(subject =>
      matches(subject.name) || (subject.coreTopics || []).some(group =>
        matches(group.name) || (group.topics || []).some(topic =>
          matches(topic.name) || (topic.lessons || []).some(lesson =>
            matches(lesson.title) || matches(lesson.description) ||
            (lesson.objectives || []).some(matches) ||
            (lesson.sections || []).some(section =>
              matches(section.heading) || matches(section.content)
            )
          )
        )
      )
    );
    return { ...core, originalIndex, hasMatch: !search || matches(core.coreSubject) || nestedMatch };
  }).filter(core => core.hasMatch);

  if (!filtered.length) {
    container.innerHTML = '<p class="empty-state">No matching Core Subjects found. Try another keyword.</p>';
    return;
  }

  const totalCoreSubjects = (catalogData || []).length;
  container.innerHTML = `
    <div class="catalog-directory-heading">
      <div>
        <span class="catalog-level-label">KNOWLEDGE DIRECTORY</span>
        <h2>Explore Core Subjects</h2>
      </div>
      <span class="catalog-directory-total">${totalCoreSubjects} Core Subjects</span>
    </div>
    <div class="catalog-directory">
      ${filtered.map((core, displayIndex) => {
        const coreIndex = core.originalIndex;
        return `
          <section class="catalog-domain" data-domain-index="${coreIndex}">
            <button class="catalog-core-subject-button" type="button"
              data-core-open="${coreIndex}" aria-expanded="false"
              aria-controls="catalog-core-subjects-${coreIndex}">
              <span class="catalog-domain-copy">
                <span class="catalog-domain-kicker">CORE SUBJECT ${String(coreIndex + 1).padStart(3, "0")}</span>
                <strong>${escapeHTML(core.coreSubject)}</strong>
                <small>${(core.subjects || []).length} subjects</small>
              </span>
              <span class="catalog-core-subject-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="catalog-core-subject-contents hidden" id="catalog-core-subjects-${coreIndex}">
              ${(core.subjects || []).length ? `
                <div class="catalog-subject-grid">
                  ${(core.subjects || []).map((subject, subjectIndex) => `
                    <button class="catalog-subject-card" type="button"
                      data-subject-open="${coreIndex}-${subjectIndex}" aria-expanded="false">
                      <span class="catalog-subject-card-copy">
                        <strong>${escapeHTML(subject.name)}</strong>
                        <small>${(subject.coreTopics || []).length} core topic groups</small>
                      </span>
                      <span class="catalog-subject-arrow" aria-hidden="true">↗</span>
                    </button>
                  `).join("")}
                </div>` : `
                <p class="catalog-empty-subjects">Subjects for this Core Subject are being organized and will be added in the next catalog expansion.</p>
              `}
              <div class="catalog-subject-detail hidden" id="catalog-subject-detail-${coreIndex}"></div>
            </div>
          </section>
        `;
      }).join("")}
    </div>
  `;

  const renderSubjectDetail = subject => `
    <div class="catalog-detail-heading">
      <div><span class="catalog-level-label">SUBJECT</span><h4>${escapeHTML(subject.name)}</h4></div>
      <span class="catalog-detail-hierarchy">Core Topics → Topics → Lessons</span>
    </div>
    ${(subject.coreTopics || []).map(group => `
      <section class="catalog-core-topic">
        <h5>Core Topic · ${escapeHTML(group.name)}</h5>
        ${(group.topics || []).map(topic => `
          <details class="catalog-topic-accordion">
            <summary><span>${escapeHTML(topic.name)}</span><small>${(topic.lessons || []).length} lessons</small></summary>
            <div class="catalog-lesson-list">
              ${(topic.lessons || []).map(lesson => {
                const lessonId = lesson.id || lesson.title;
                const completed = appData.completedLessons.includes(lessonId);
                return `
                  <article class="catalog-lesson-card">
                    <div class="catalog-lesson-heading">
                      <div><span class="catalog-level-label">LESSON</span><h6>${escapeHTML(lesson.title)}</h6><p>${escapeHTML(lesson.description || "")}</p></div>
                      <button class="small-button catalog-complete-button" type="button"
                        data-lesson-id="${escapeHTML(lessonId)}"
                        data-lesson-title="${escapeHTML(lesson.title)}"
                        ${completed ? "disabled" : ""}>${completed ? "Completed" : "Mark complete"}</button>
                    </div>
                    ${(lesson.objectives || []).length ? `
                      <div class="catalog-detail-block"><strong>Learning objectives</strong>
                        <ul>${lesson.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
                      </div>` : ""}
                    ${(lesson.sections || []).map(section => `
                      <details class="catalog-lesson-section"><summary>${escapeHTML(section.heading)}</summary><p>${escapeHTML(section.content)}</p></details>
                    `).join("")}
                    ${lesson.example ? `<details class="catalog-lesson-section"><summary>Guided example</summary><p>${escapeHTML(lesson.example)}</p></details>` : ""}
                    ${(lesson.practice || []).length ? `
                      <details class="catalog-lesson-section"><summary>Practice activities</summary>
                        <ol>${lesson.practice.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ol>
                      </details>` : ""}
                  </article>`;
              }).join("")}
            </div>
          </details>
        `).join("")}
      </section>
    `).join("")}
  `;

  container.querySelectorAll("[data-core-open]").forEach(button => {
    button.addEventListener("click", () => {
      const coreIndex = Number(button.dataset.coreOpen);
      const contents = $("catalog-core-subjects-" + coreIndex);
      if (!contents) return;

      const willOpen = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(willOpen));
      contents.classList.toggle("hidden", !willOpen);
      const arrow = button.querySelector(".catalog-core-subject-arrow");
      if (arrow) arrow.textContent = willOpen ? "⌃" : "⌄";
    });
  });

  container.querySelectorAll("[data-subject-open]").forEach(button => {
    button.addEventListener("click", () => {
      const [coreIndexText, subjectIndexText] = button.dataset.subjectOpen.split("-");
      const coreIndex = Number(coreIndexText);
      const subjectIndex = Number(subjectIndexText);
      const core = (catalogData || [])[coreIndex];
      const subject = core && core.subjects[subjectIndex];
      const detail = $("catalog-subject-detail-" + coreIndex);
      if (!subject || !detail) return;

      const wasOpen = button.getAttribute("aria-expanded") === "true";
      const parent = button.closest(".catalog-core-subject-contents");
      parent.querySelectorAll(".catalog-subject-card").forEach(card => {
        card.setAttribute("aria-expanded", "false");
      });
      detail.classList.add("hidden");
      detail.innerHTML = "";

      if (wasOpen) return;
      button.setAttribute("aria-expanded", "true");
      detail.innerHTML = renderSubjectDetail(subject);
      detail.classList.remove("hidden");
      detail.querySelectorAll("[data-lesson-id]").forEach(completeButton => {
        completeButton.addEventListener("click", () => {
          const lessonId = completeButton.dataset.lessonId;
          const title = completeButton.dataset.lessonTitle;
          if (!appData.completedLessons.includes(lessonId)) {
            appData.completedLessons.push(lessonId);
            recordActivity("Completed lesson: " + title);
          }
          completeButton.textContent = "Completed";
          completeButton.disabled = true;
          updateStatistics();
        });
      });
    });
  });
}

$("catalogSearch").addEventListener("input", event => {
  renderCatalog(event.target.value);
});

/* =========================================
   SYSTEM 002 — DOCUMENTS
========================================= */

function renderDocuments(searchTerm = "") {
  const container = $("documentsList");
  const search = searchTerm.toLowerCase();

  const documents = appData.documents.filter(document =>
    document.title.toLowerCase().includes(search) ||
    document.content.toLowerCase().includes(search)
  );

  if (!documents.length) {
    container.innerHTML =
      '<p class="empty-state">No documents yet. Create your first document.</p>';
    return;
  }

  container.innerHTML = documents.map(document => `
    <article class="document-item">
      <h3>${escapeHTML(document.title)}</h3>
      <p>${escapeHTML(document.content.slice(0, 180))}${document.content.length > 180 ? "..." : ""}</p>
      <p>Last saved: ${formatDate(document.updatedAt)}</p>
      <div class="item-actions">
        <button class="small-button" data-edit-document="${document.id}">Edit</button>
        <button class="small-button" data-delete-document="${document.id}">Delete</button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-edit-document]")
    .forEach(button => {
      button.addEventListener("click", () => {
        editDocument(button.dataset.editDocument);
      });
    });

  container.querySelectorAll("[data-delete-document]")
    .forEach(button => {
      button.addEventListener("click", () => {
        deleteDocument(button.dataset.deleteDocument);
      });
    });
}

function openDocumentEditor(document = null) {
  editingDocumentId = document?.id || null;

  $("documentTitle").value = document?.title || "";
  $("documentContent").value = document?.content || "";

  $("documentEditor").classList.remove("hidden");
  $("documentTitle").focus();
}

$("newDocument").addEventListener("click", () => {
  openDocumentEditor();
});

$("cancelDocument").addEventListener("click", () => {
  $("documentEditor").classList.add("hidden");
  editingDocumentId = null;
});

$("saveDocument").addEventListener("click", () => {
  const title = $("documentTitle").value.trim();
  const content = $("documentContent").value.trim();

  if (!title) {
    alert("Please enter a document title.");
    return;
  }

  if (editingDocumentId) {
    const document = appData.documents.find(item =>
      item.id === editingDocumentId
    );

    if (document) {
      document.title = title;
      document.content = content;
      document.updatedAt = new Date().toISOString();
    }
  } else {
    appData.documents.unshift({
      id: createId(),
      title,
      content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    recordActivity("Created document: " + title);
  }

  renderDocuments();
  updateStatistics();

  $("documentEditor").classList.add("hidden");
  editingDocumentId = null;
});

function editDocument(id) {
  const document = appData.documents.find(item =>
    item.id === id
  );

  if (document) openDocumentEditor(document);
}

function deleteDocument(id) {
  const document = appData.documents.find(item =>
    item.id === id
  );

  if (!document || !confirm("Delete this document?")) return;

  appData.documents = appData.documents.filter(item =>
    item.id !== id
  );

  renderDocuments();
  updateStatistics();
}

$("documentSearch").addEventListener("input", event => {
  renderDocuments(event.target.value);
});

/* =========================================
   SYSTEM 003 — QUIZZES
========================================= */

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  $("quizStart").classList.add("hidden");
  $("quizResult").classList.add("hidden");
  $("quizArea").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  const question = sampleQuestions[quizIndex];

  $("quizCounter").textContent =
    `Question ${quizIndex + 1} of ${sampleQuestions.length}`;

  $("quizScoreLive").textContent = `Score: ${quizScore}`;
  $("quizQuestion").textContent = question.question;
  $("quizFeedback").textContent = "";
  $("nextQuestion").classList.add("hidden");

  quizAnswered = false;

  $("quizChoices").innerHTML = question.choices.map((choice, index) => `
    <button class="quiz-choice" data-answer="${index}">
      ${String.fromCharCode(65 + index)}. ${escapeHTML(choice)}
    </button>
  `).join("");

  $("quizChoices").querySelectorAll("[data-answer]")
    .forEach(button => {
      button.addEventListener("click", () => {
        selectAnswer(Number(button.dataset.answer));
      });
    });
}

function selectAnswer(answer) {
  if (quizAnswered) return;

  quizAnswered = true;

  const question = sampleQuestions[quizIndex];
  const correct = answer === question.answer;

  if (correct) quizScore++;

  $("quizChoices").querySelectorAll("button")
    .forEach(button => {
      button.disabled = true;

      if (Number(button.dataset.answer) === question.answer) {
        button.classList.add("selected");
      }
    });

  $("quizFeedback").textContent =
    (correct ? "Correct! " : "Not quite. ") +
    question.explanation;

  $("nextQuestion").textContent =
    quizIndex === sampleQuestions.length - 1
      ? "See results"
      : "Next question";

  $("nextQuestion").classList.remove("hidden");
}

$("startQuiz").addEventListener("click", startQuiz);

$("nextQuestion").addEventListener("click", () => {
  quizIndex++;

  if (quizIndex < sampleQuestions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  const percentage = Math.round(
    (quizScore / sampleQuestions.length) * 100
  );

  appData.quizAttempts.unshift({
    id: createId(),
    score: quizScore,
    total: sampleQuestions.length,
    percentage,
    date: new Date().toISOString()
  });

  recordActivity(
    `Completed a sample quiz with ${percentage}%.`
  );

  $("quizArea").classList.add("hidden");
  $("quizResult").classList.remove("hidden");

  $("quizFinalScore").textContent =
    `${quizScore} / ${sampleQuestions.length} (${percentage}%)`;

  $("quizFinalMessage").textContent =
    percentage >= 80
      ? "Great work! Keep building your understanding."
      : "Keep practicing. Every attempt is a chance to improve.";

  updateStatistics();
  renderProgress();
}

$("retryQuiz").addEventListener("click", () => {
  $("quizResult").classList.add("hidden");
  $("quizStart").classList.remove("hidden");
});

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
  $("statDocuments").textContent =
    appData.documents.length;

  $("statQuizzes").textContent =
    appData.quizAttempts.length;

  $("statLessons").textContent =
    appData.completedLessons.length;

  $("statNotes").textContent =
    appData.notes.length;

  $("progressLessons").textContent =
    appData.completedLessons.length;

  $("progressAttempts").textContent =
    appData.quizAttempts.length;

  $("progressDocuments").textContent =
    appData.documents.length;

  const attempts = appData.quizAttempts;

  const average = attempts.length
    ? Math.round(
        attempts.reduce(
          (sum, item) => sum + item.percentage,
          0
        ) / attempts.length
      )
    : 0;

  $("progressAverage").textContent = average + "%";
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
