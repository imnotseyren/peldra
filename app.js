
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
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Catalog could not be loaded.");
    }

    const data = await response.json();

    catalogData = data.catalog || [];
    renderCatalog();
  } catch (error) {
    $("catalogContainer").innerHTML =
      '<p class="empty-state">The catalog could not be loaded. Open this website through GitHub Pages or a local web server.</p>';
  }
}

function renderCatalog(searchTerm = "") {
  const container = $("catalogContainer");

  if (!container) return;

  const search = searchTerm.toLowerCase();

  const filtered = catalogData.map(core => {
    const subjects = (core.subjects || []).map(subject => {
      const matchingTopics = (subject.coreTopics || [])
        .map(coreTopic => {
          const topics = (coreTopic.topics || []).filter(topic => {
            const lessonMatch = (topic.lessons || []).some(lesson =>
              (lesson.title || "").toLowerCase().includes(search) ||
              (lesson.description || "").toLowerCase().includes(search)
            );

            return !search ||
              (topic.name || "").toLowerCase().includes(search) ||
              lessonMatch;
          });

          return {
            ...coreTopic,
            topics: topics.filter(topic =>
              !search ||
              (coreTopic.name || "").toLowerCase().includes(search) ||
              (topic.name || "").toLowerCase().includes(search)
            )
          };
        })
        .filter(item => item.topics.length);

      return {
        ...subject,
        coreTopics: matchingTopics,
        matchesSubject: (subject.name || "")
          .toLowerCase().includes(search)
      };
    }).filter(subject =>
      !search ||
      subject.matchesSubject ||
      subject.coreTopics.length
    );

    return { ...core, subjects };
  }).filter(core =>
    !search ||
    (core.coreSubject || "").toLowerCase().includes(search) ||
    core.subjects.length
  );

  if (!filtered.length) {
    container.innerHTML =
      '<p class="empty-state">No matching catalog entries found.</p>';
    return;
  }

  container.innerHTML = filtered.map((core, index) => `
    <div class="catalog-group">
      <button class="catalog-toggle" data-catalog-toggle="${index}">
        ${escapeHTML(core.coreSubject)} <span>＋</span>
      </button>
      <div class="catalog-children hidden" id="catalog-group-${index}">
        ${core.subjects.map(subject => `
          <div class="catalog-subject">
            <strong>${escapeHTML(subject.name)}</strong>
            ${subject.coreTopics.map(coreTopic => `
              <div class="catalog-topic">
                <small>Core Topic: ${escapeHTML(coreTopic.name)}</small>
                ${coreTopic.topics.map(topic => `
                  <div class="catalog-topic">
                    <small>Topic: ${escapeHTML(topic.name)}</small>
                    ${(topic.lessons || []).map(lesson => `
                      <div class="lesson-row">
                        <span>Lesson: ${escapeHTML(lesson.title)}</span>
                        <button class="small-button" data-lesson="${escapeHTML(lesson.title)}">Mark complete</button>
                      </div>
                    `).join("")}
                  </div>
                `).join("")}
              </div>
            `).join("")}
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");

  container.querySelectorAll("[data-catalog-toggle]")
    .forEach(button => {
      button.addEventListener("click", () => {
        const target = $("catalog-group-" +
          button.dataset.catalogToggle);

        target.classList.toggle("hidden");
      });
    });

  container.querySelectorAll("[data-lesson]")
    .forEach(button => {
      button.addEventListener("click", () => {
        const title = button.dataset.lesson;

        if (!appData.completedLessons.includes(title)) {
          appData.completedLessons.push(title);
          recordActivity("Completed lesson: " + title);
        }

        button.textContent = "Completed";
        button.disabled = true;
        updateStatistics();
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
