
/* =========================================================
   PELDRA — MAIN APPLICATION ENGINE
   File: script.js

   Prototype rules:
   - In-memory data only
   - No localStorage
   - No sessionStorage
   - No cookies
   - No IndexedDB
   - Refresh resets all prototype data
========================================================= */

(() => {
  "use strict";

  /* =======================================================
     1. APPLICATION STATE
  ======================================================= */

  const state = {
    user: null,
    currentPage: "home",
    darkMode: false,

    documents: [],
    folders: [],
    goals: [],
    activities: [],
    quizHistory: [],

    currentDocumentId: null,
    currentQuiz: null,
    currentQuestion: 0,
    selectedAnswer: null,
    quizAnswers: [],
    quizSubmitted: false,

    pendingQuizSource: null,
    selectedFolderId: null
  };

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  const makeId = (prefix = "item") =>
    prefix + "-" + Math.random().toString(36).slice(2, 10);

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const showMessage = (element, message, type = "") => {
    if (!element) return;

    element.textContent = message;
    element.className = type;
  };

  const show = element => {
    if (element) element.hidden = false;
  };

  const hide = element => {
    if (element) element.hidden = true;
  };

  /* =======================================================
     2. ACTIVITY TRACKING
  ======================================================= */

  function addActivity(message) {
    state.activities.unshift({
      id: makeId("activity"),
      message,
      date: new Date()
    });

    state.activities = state.activities.slice(0, 30);

    renderActivity();
    renderProgress();
  }

  function renderActivity() {
    const recent = $("#recent-activity");
    const history = $("#progress-history");

    const html = state.activities.length
      ? state.activities.map(item => `
          <div class="performance-row">
            <strong>${escapeHTML(item.message)}</strong>
            <p class="material-meta">
              ${item.date.toLocaleString()}
            </p>
          </div>
        `).join("")
      : "Your recent learning activity will appear here.";

    if (recent) recent.innerHTML = html;
    if (history) history.innerHTML = html;
  }

  /* =======================================================
     3. PAGE NAVIGATION
  ======================================================= */

  const pageAliases = {
    home: "home",
    "learning-center": "learning-center",
    reviewers: "reviewers",
    quizzes: "quizzes",
    progress: "progress",
    journey: "journey",
    profile: "profile",
    terms: "terms",
    privacy: "privacy",
    "acceptable-use": "acceptable-use",
    community: "community",
    disclaimer: "disclaimer",
    copyright: "copyright"
  };

  function openPage(pageName) {
    const page = pageAliases[pageName];

    if (!page) return;

    const target = $("#page-" + page);
    if (!target) return;

    $$(".page").forEach(element => {
      element.classList.remove("active");
      hide(element);
    });

    show(target);
    target.classList.add("active");

    state.currentPage = page;

    $$(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
      );
    });

    const navigation = $("#main-navigation");
    navigation?.classList.remove("open");

    if (page === "progress") renderProgress();
    if (page === "journey") renderGoals();
    if (page === "profile") renderProfile();
    if (page === "reviewers") renderWorkspace();
    if (page === "quizzes") renderQuizHistory();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setupNavigation() {
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-page]");

      if (!button) return;

      event.preventDefault();
      openPage(button.dataset.page);
    });

    $("#mobile-menu-button")?.addEventListener("click", () => {
      $("#main-navigation")?.classList.toggle("open");
    });

    $("#profile-shortcut")?.addEventListener("click", () => {
      openPage("profile");
    });

    $("#notification-button")?.addEventListener("click", () => {
      alert("You currently have no new notifications.");
    });
  }

  /* =======================================================
     4. AUTHENTICATION — DEMONSTRATION ONLY
  ======================================================= */

  function showAuthStep(step) {
    ["account-step", "login-step", "learning-step"].forEach(id => {
      const element = $("#" + id);
      if (!element) return;

      hide(element);
    });

    show($("#" + step));
  }

  function enterDashboard(user) {
    state.user = user;

    hide($("#auth-container"));
    show($("#dashboard"));

    $("#welcome-name").textContent =
      user.name || "Learner";

    renderProfile();
    addActivity("Opened the PELDRA learning dashboard");

    openPage("home");
  }

  function setupAuthentication() {
    $("#show-login")?.addEventListener("click", () => {
      showAuthStep("login-step");
    });

    $("#show-register")?.addEventListener("click", () => {
      showAuthStep("account-step");
    });

    $("#account-form")?.addEventListener("submit", event => {
      event.preventDefault();

      const name = $("#full-name").value.trim();
      const email = $("#email").value.trim();
      const password = $("#password").value;
      const confirmation = $("#confirm-password").value;
      const accepted = $("#terms-acceptance").checked;

      const error = $("#account-error");

      if (!name || !email || !password || !confirmation) {
        showMessage(error, "Please complete all required fields.", "error");
        return;
      }

      if (password.length < 6) {
        showMessage(error, "Use at least 6 characters for this test password.", "error");
        return;
      }

      if (password !== confirmation) {
        showMessage(error, "Your passwords do not match.", "error");
        return;
      }

      if (!accepted) {
        showMessage(error, "Please accept the Terms and Conditions.", "error");
        return;
      }

      state.user = {
        name,
        email,
        education: "",
        grade: "",
        school: "",
        calendar: "",
        academicPeriod: "",
        academicYear: ""
      };

      showMessage(error, "");
      showAuthStep("learning-step");
    });

    $("#learning-form")?.addEventListener("submit", event => {
      event.preventDefault();

      if (!state.user) return;

      state.user.education = $("#education-level").value;
      state.user.grade = $("#grade").value.trim();
      state.user.school = $("#school").value.trim();
      state.user.calendar = $("#calendar").value;
      state.user.academicPeriod = $("#academic-period").value.trim();
      state.user.academicYear = $("#academic-year").value.trim();

      if (!state.user.education) {
        showMessage(
          $("#learning-error"),
          "Please choose your education level.",
          "error"
        );
        return;
      }

      showMessage($("#learning-error"), "");
      enterDashboard(state.user);
    });

    $("#back-button")?.addEventListener("click", () => {
      showAuthStep("account-step");
    });

    $("#login-form")?.addEventListener("submit", event => {
      event.preventDefault();

      const email = $("#login-email").value.trim();
      const password = $("#login-password").value;

      if (!email || !password) {
        showMessage(
          $("#login-error"),
          "Enter your test email and password.",
          "error"
        );
        return;
      }

      const name = email.split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, letter => letter.toUpperCase());

      showMessage($("#login-error"), "");

      enterDashboard({
        name: name || "Learner",
        email,
        education: "Independent Learner",
        grade: "",
        school: ""
      });
    });

    ["google-signup", "google-login"].forEach(id => {
      $("#" + id)?.addEventListener("click", () => {
        alert(
          "Google sign-in is not connected yet. " +
          "A real Google authentication service must be configured."
        );
      });
    });
  }

  /* =======================================================
     5. PROFILE
  ======================================================= */

  function renderProfile() {
    if (!state.user) return;

    const fields = {
      "profile-name": state.user.name,
      "profile-email": state.user.email,
      "profile-education": state.user.education,
      "profile-grade": state.user.grade,
      "profile-school": state.user.school
    };

    Object.entries(fields).forEach(([id, value]) => {
      const element = $("#" + id);
      if (element) element.value = value || "";
    });

    $("#dark-mode-toggle").checked = state.darkMode;
  }

  function setupProfile() {
    $("#profile-form")?.addEventListener("submit", event => {
      event.preventDefault();

      if (!state.user) return;

      state.user.name = $("#profile-name").value.trim();
      state.user.email = $("#profile-email").value.trim();
      state.user.education = $("#profile-education").value.trim();
      state.user.grade = $("#profile-grade").value.trim();
      state.user.school = $("#profile-school").value.trim();

      $("#welcome-name").textContent = state.user.name;

      showMessage(
        $("#profile-message"),
        "Profile updated temporarily.",
        "profile-message"
      );

      addActivity("Updated learning profile");
    });

    $("#dark-mode-toggle")?.addEventListener("change", event => {
      state.darkMode = event.target.checked;
      document.body.classList.toggle("dark-mode", state.darkMode);
    });

    $("#logout-button")?.addEventListener("click", logout);
    $("#reset-application-button")?.addEventListener("click", logout);

    $("#delete-account-button")?.addEventListener("click", () => {
      if (!confirm("Delete this temporary demo account and restart?")) return;
      logout();
    });

    $("#reset-progress-button")?.addEventListener("click", () => {
      if (!confirm("Reset all temporary learning progress?")) return;

      state.activities = [];
      state.quizHistory = [];

      if (window.PELDRA_LEARNING?.resetProgress) {
        window.PELDRA_LEARNING.resetProgress();
      }

      renderActivity();
      renderProgress();
      addActivity("Reset temporary learning progress");
    });

    $("#clear-reviewers-button")?.addEventListener("click", () => {
      if (!confirm("Clear all temporary documents and folders?")) return;

      state.documents = [];
      state.folders = [];
      state.currentDocumentId = null;

      hide($("#document-editor"));

      renderWorkspace();
      addActivity("Cleared temporary reviewer workspace");
    });
  }

  function logout() {
    state.user = null;
    state.currentPage = "home";
    state.documents = [];
    state.folders = [];
    state.goals = [];
    state.activities = [];
    state.quizHistory = [];
    state.currentDocumentId = null;
    state.currentQuiz = null;
    state.pendingQuizSource = null;

    document.body.classList.remove("dark-mode");
    state.darkMode = false;

    $("#account-form")?.reset();
    $("#learning-form")?.reset();
    $("#login-form")?.reset();

    hide($("#dashboard"));
    show($("#auth-container"));

    showAuthStep("account-step");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =======================================================
     6. DOCUMENT WORKSPACE
  ======================================================= */

  function createDocument(title = "Untitled document", folderId = null) {
    const documentData = {
      id: makeId("document"),
      title,
      content: "<p>Start writing your document here...</p>",
      folderId,
      favorite: false,
      pinned: false,
      created: new Date(),
      updated: new Date(),
      versions: []
    };

    state.documents.push(documentData);
    addActivity("Created document: " + title);

    return documentData;
  }

  function createFolder(name, parentId = null) {
    const folder = {
      id: makeId("folder"),
      name,
      parentId
    };

    state.folders.push(folder);

    renderWorkspace();

    return folder;
  }

  function setupWorkspace() {
    $("#create-document-button")?.addEventListener("click", () => {
      const documentData = createDocument(
        "Untitled document",
        state.selectedFolderId
      );

      openDocument(documentData.id);
    });

    $("#create-tab-button")?.addEventListener("click", () => {
      const name = prompt("Enter a tab name:");
      if (!name?.trim()) return;

      createFolder(name.trim());
      addActivity("Created workspace tab: " + name.trim());
    });

    $("#create-reviewer-button")?.addEventListener("click", () => {
      const documentData = createDocument("New reviewer");
      openDocument(documentData.id);
    });

    $("#close-editor-button")?.addEventListener("click", () => {
      hide($("#document-editor"));
      show($("#reviewer-document-list"));
      show($("#reviewer-sidebar"));
      state.currentDocumentId = null;
    });

    $("#document-title")?.addEventListener("input", updateCurrentDocument);
    $("#document-content")?.addEventListener("input", updateCurrentDocument);

    $("#document-favorite-button")?.addEventListener("click", () => {
      const documentData = getCurrentDocument();
      if (!documentData) return;

      documentData.favorite = !documentData.favorite;

      $("#document-favorite-button").textContent =
        documentData.favorite ? "Remove favorite" : "Favorite";

      renderWorkspace();
    });

    $("#document-print-button")?.addEventListener("click", () => {
      window.print();
    });

    $("#document-history-button")?.addEventListener("click", showVersionHistory);

    $("#document-search")?.addEventListener("input", renderWorkspace);
    $("#document-filter")?.addEventListener("change", renderWorkspace);
    $("#document-sort")?.addEventListener("change", renderWorkspace);

    setupEditorToolbar();
  }

  function getCurrentDocument() {
    return state.documents.find(
      item => item.id === state.currentDocumentId
    ) || null;
  }

  function openDocument(id) {
    const documentData = state.documents.find(item => item.id === id);
    if (!documentData) return;

    state.currentDocumentId = id;

    hide($("#reviewer-document-list"));
    hide($("#reviewer-sidebar"));
    show($("#document-editor"));

    $("#document-title").value = documentData.title;
    $("#document-content").innerHTML = documentData.content;

    $("#document-save-status").textContent =
      "Prototype: changes exist only until refresh.";

    $("#document-favorite-button").textContent =
      documentData.favorite ? "Remove favorite" : "Favorite";

    $("#document-editor").scrollIntoView({ behavior: "smooth" });
  }

  function updateCurrentDocument() {
    const documentData = getCurrentDocument();
    if (!documentData) return;

    documentData.title =
      $("#document-title").value.trim() || "Untitled document";

    documentData.content = $("#document-content").innerHTML;
    documentData.updated = new Date();

    $("#document-save-status").textContent =
      "Temporary changes updated in memory.";

    renderWorkspace();
  }

  function renderWorkspace() {
    const list = $("#reviewer-document-list");
    const tree = $("#reviewer-folder-tree");

    if (!list || !tree) return;

    const search = ($("#document-search")?.value || "").toLowerCase();
    const filter = $("#document-filter")?.value || "all";
    const sort = $("#document-sort")?.value || "updated";

    let documents = [...state.documents];

    if (filter === "favorites") {
      documents = documents.filter(item => item.favorite);
    }

    if (filter === "pinned") {
      documents = documents.filter(item => item.pinned);
    }

    if (filter === "recent") {
      documents.sort((a, b) => b.updated - a.updated);
    }

    if (search) {
      documents = documents.filter(item =>
        item.title.toLowerCase().includes(search) ||
        item.content.toLowerCase().includes(search)
      );
    }

    if (sort === "name") {
      documents.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sort === "updated") {
      documents.sort((a, b) => b.updated - a.updated);
    }

    if (sort === "created") {
      documents.sort((a, b) => b.created - a.created);
    }

    list.innerHTML = documents.length
      ? documents.map(item => `
          <article class="material-card">
            <div class="material-top">
              <div class="material-icon">D</div>
              <div>
                <h3>${escapeHTML(item.title)}</h3>
                <span class="material-type">Document</span>
              </div>
            </div>

            <p class="material-meta">
              Edited ${item.updated.toLocaleString()}
            </p>

            <div class="button-row">
              <button class="primary-button"
                data-open-document="${item.id}">Open</button>

              <button class="secondary-button"
                data-delete-document="${item.id}">Delete</button>
            </div>
          </article>
        `).join("")
      : '<div class="empty-panel">No documents found. Create your first document.</div>';

    tree.innerHTML = state.folders.length
      ? state.folders.map(folder => `
          <button type="button" data-folder-id="${folder.id}">
            📁 ${escapeHTML(folder.name)}
          </button>
        `).join("")
      : '<p class="material-meta">Create a tab to organize your documents.</p>';

    $$("[data-open-document]", list).forEach(button => {
      button.addEventListener("click", () => {
        openDocument(button.dataset.openDocument);
      });
    });

    $$("[data-delete-document]", list).forEach(button => {
      button.addEventListener("click", () => {
        const id = button.dataset.deleteDocument;

        if (!confirm("Delete this temporary document?")) return;

        state.documents = state.documents.filter(item => item.id !== id);

        if (state.currentDocumentId === id) {
          state.currentDocumentId = null;
          hide($("#document-editor"));
        }

        renderWorkspace();
      });
    });

    $$("[data-folder-id]", tree).forEach(button => {
      button.addEventListener("click", () => {
        state.selectedFolderId = button.dataset.folderId;

        const folder = state.folders.find(
          item => item.id === state.selectedFolderId
        );

        if (!folder) return;

        list.innerHTML = "";

        const folderDocuments = state.documents.filter(
          item => item.folderId === folder.id
        );

        if (!folderDocuments.length) {
          list.innerHTML = '<div class="empty-panel">This tab has no documents yet.</div>';
          return;
        }

        list.innerHTML = folderDocuments.map(item => `
          <article class="material-card">
            <h3>${escapeHTML(item.title)}</h3>
            <button class="primary-button" data-open-document="${item.id}">Open</button>
          </article>
        `).join("");

        $$("[data-open-document]", list).forEach(openButton => {
          openButton.addEventListener("click", () => {
            openDocument(openButton.dataset.openDocument);
          });
        });
      });
    });
  }

  /* =======================================================
     7. DOCUMENT EDITOR TOOLS
  ======================================================= */

  function runEditorCommand(command, value = null) {
    $("#document-content")?.focus();

    try {
      document.execCommand(command, false, value);
      updateCurrentDocument();
    } catch (error) {
      console.error("Editor command failed:", error);
    }
  }

  function setupEditorToolbar() {
    $$("[data-editor-command]").forEach(button => {
      button.addEventListener("click", () => {
        runEditorCommand(button.dataset.editorCommand);
      });
    });

    $("#editor-font")?.addEventListener("change", event => {
      runEditorCommand("fontName", event.target.value);
    });

    $("#editor-font-size")?.addEventListener("change", event => {
      runEditorCommand("fontSize", event.target.value);
    });

    $("#editor-format")?.addEventListener("change", event => {
      runEditorCommand("formatBlock", event.target.value);
    });

    $("#editor-text-color")?.addEventListener("input", event => {
      runEditorCommand("foreColor", event.target.value);
    });

    $("#editor-highlight-color")?.addEventListener("input", event => {
      runEditorCommand("hiliteColor", event.target.value);
    });

    $("#editor-link-button")?.addEventListener("click", () => {
      const url = prompt("Enter the link URL:");
      if (!url) return;

      try {
        const parsed = new URL(url);
        if (!["http:", "https:"].includes(parsed.protocol)) {
          alert("Only HTTP and HTTPS links are supported.");
          return;
        }

        runEditorCommand("createLink", parsed.href);
      } catch {
        alert("Please enter a valid web address.");
      }
    });

    $("#editor-table-button")?.addEventListener("click", () => {
      const rows = Math.min(10, Math.max(1, Number(prompt("Number of rows:", "2")) || 2));
      const columns = Math.min(8, Math.max(1, Number(prompt("Number of columns:", "2")) || 2));

      let html = "<table><tbody>";

      for (let row = 0; row < rows; row++) {
        html += "<tr>";

        for (let column = 0; column < columns; column++) {
          html += "<td>&nbsp;</td>";
        }

        html += "</tr>";
      }

      html += "</tbody></table><p></p>";

      runEditorCommand("insertHTML", html);
    });

    $("#editor-image-button")?.addEventListener("click", () => {
      alert(
        "Image insertion requires a secure image upload service. " +
        "It will be connected in the backend stage."
      );
    });

    $("#editor-page-break-button")?.addEventListener("click", () => {
      runEditorCommand(
        "insertHTML",
        '<div style="page-break-after:always;border-top:1px dashed #999;margin:25px 0;"></div><p></p>'
      );
    });
  }

  function showVersionHistory() {
    const panel = $("#document-version-panel");
    const documentData = getCurrentDocument();

    if (!panel || !documentData) return;

    show(panel);

    panel.innerHTML = `
      <div class="dashboard-card">
        <h3>Version history</h3>
        <p>Prototype mode does not keep saved document versions.</p>
        <p>Real version history requires backend storage.</p>
      </div>
    `;
  }

  /* =======================================================
     8. DOCUMENT → QUIZ TRANSFER
  ======================================================= */

  function setupDocumentQuizTransfer() {
    $("#send-document-to-quiz")?.addEventListener("click", () => {
      const documentData = getCurrentDocument();

      if (!documentData) {
        alert("Open a document first.");
        return;
      }

      state.pendingQuizSource = {
        documentId: documentData.id,
        title: documentData.title,
        content: documentData.content,
        versionDate: documentData.updated
      };

      show($("#send-to-quiz-panel"));

      $("#quiz-source-status").textContent =
        "Your document is ready for quiz preparation.";
    });

    $("#cancel-send-to-quiz")?.addEventListener("click", () => {
      hide($("#send-to-quiz-panel"));
    });

    $("#confirm-send-to-quiz")?.addEventListener("click", () => {
      const source = state.pendingQuizSource;

      if (!source) return;

      const scope = $("#quiz-source-scope").value;

      let content = source.content;

      if (scope === "selection") {
        const selection = window.getSelection()?.toString().trim();

        if (!selection) {
          alert("Select some text in your document first.");
          return;
        }

        content = escapeHTML(selection);
      }

      state.pendingQuizSource = {
        ...source,
        content,
        questionCount: Number($("#quiz-question-count").value),
        difficulty: $("#quiz-source-difficulty").value,
        questionType: $("#quiz-source-type").value,
        explanations: $("#quiz-source-explanations").checked
      };

      hide($("#send-to-quiz-panel"));

      openPage("quizzes");

      show($("#quiz-source-banner"));

      $("#quiz-source-description").textContent =
        "Source: " + source.title +
        ". The document content is ready for an AI service to analyze.";

      alert(
        "Document transferred to the quiz preparation area. " +
        "Actual source-based question generation requires the SERYEN AI service. " +
        "No unsupported questions will be invented."
      );
    });
  }

  /* =======================================================
     9. QUIZ ENGINE
  ======================================================= */

  const demoQuestionBank = [
    {
      question: "Which of the following is a primary purpose of education?",
      type: "multiple-choice",
      choices: [
        "To develop knowledge and skills",
        "To avoid learning",
        "To prevent curiosity",
        "To eliminate research",
        "To discourage understanding"
      ],
      answer: 0,
      explanation: "Education develops knowledge, skills, and understanding."
    },
    {
      question: "A variable is a symbol that represents a value.",
      type: "true-false",
      choices: ["True", "False"],
      answer: 0,
      explanation: "A variable represents an unknown or changeable value."
    },
    {
      question: "What is the name for information gathered through observation or measurement?",
      type: "multiple-choice",
      choices: [
        "Data",
        "Opinion",
        "Decoration",
        "Prediction",
        "Conclusion"
      ],
      answer: 0,
      explanation: "Data is information collected through observation or measurement."
    }
  ];

  function setupQuizControls() {
    $("#create-quiz-button")?.addEventListener("click", () => {
      show($("#quiz-creation-panel"));
    });

    $("#cancel-create-quiz")?.addEventListener("click", () => {
      hide($("#quiz-creation-panel"));
    });

    $("#browse-quiz-bank")?.addEventListener("click", () => {
      $("#available-quizzes")?.scrollIntoView({ behavior: "smooth" });
    });

    $("#generate-quiz-button")?.addEventListener("click", createDemoQuiz);

    $("#quiz-submit-answer")?.addEventListener("click", submitAnswer);

    $("#quiz-next-question")?.addEventListener("click", nextQuestion);

    $("#quit-quiz-button")?.addEventListener("click", () => {
      if (!confirm("Exit this quiz? Your temporary attempt will be discarded.")) return;

      hide($("#quiz-player"));
      state.currentQuiz = null;
    });

    $("#retry-quiz-button")?.addEventListener("click", () => {
      if (!state.currentQuiz) return;

      startQuiz(state.currentQuiz);
    });

    $("#new-quiz-button")?.addEventListener("click", () => {
      hide($("#quiz-results"));
      show($("#quiz-creation-panel"));
    });

    renderAvailableQuizzes();
  }

  function createDemoQuiz() {
    const title = $("#quiz-title").value.trim() || "Practice Quiz";
    const count = Number($("#quiz-count").value);

    if (!Number.isInteger(count) || count < 1 || count > 100) {
      showMessage(
        $("#quiz-creation-error"),
        "Choose between 1 and 100 questions.",
        "error"
      );
      return;
    }

    const source = state.pendingQuizSource;

    if (source) {
      showMessage(
        $("#quiz-creation-error"),
        "Document-based quiz generation needs the connected SERYEN AI service. The source is ready, but questions cannot be generated reliably in this prototype.",
        "error"
      );
      return;
    }

    let questions = [...demoQuestionBank];

    if ($("#quiz-randomize").checked) {
      questions.sort(() => Math.random() - 0.5);
    }

    questions = questions.slice(0, Math.min(count, questions.length));

    const quiz = {
      id: makeId("quiz"),
      title,
      questions,
      subject: $("#quiz-subject").value.trim(),
      topic: $("#quiz-topic").value.trim(),
      difficulty: $("#quiz-difficulty").value,
      created: new Date()
    };

    startQuiz(quiz);
    hide($("#quiz-creation-panel"));

    addActivity("Started quiz: " + title);
  }

  function renderAvailableQuizzes() {
    const container = $("#available-quizzes");
    if (!container) return;

    container.innerHTML = `
      <article class="quiz-card">
        <h3>General Knowledge Practice</h3>
        <p>Try a short demonstration quiz.</p>
        <div class="quiz-meta">Beginner • Multiple question types</div>
        <button class="primary-button" id="start-demo-quiz">Start quiz</button>
      </article>
    `;

    $("#start-demo-quiz")?.addEventListener("click", () => {
      startQuiz({
        id: makeId("quiz"),
        title: "General Knowledge Practice",
        questions: [...demoQuestionBank],
        difficulty: "Beginner",
        created: new Date()
      });

      addActivity("Started General Knowledge Practice");
    });
  }

  function startQuiz(quiz) {
    state.currentQuiz = quiz;
    state.currentQuestion = 0;
    state.selectedAnswer = null;
    state.quizAnswers = [];
    state.quizSubmitted = false;

    hide($("#quiz-results"));
    show($("#quiz-player"));

    $("#quiz-player-title").textContent = quiz.title;

    renderQuestion();
    $("#quiz-player").scrollIntoView({ behavior: "smooth" });
  }

  function renderQuestion() {
    const quiz = state.currentQuiz;
    if (!quiz) return;

    const question = quiz.questions[state.currentQuestion];
    if (!question) return;

    state.selectedAnswer = null;
    state.quizSubmitted = false;

    $("#quiz-progress-label").textContent =
      `Question ${state.currentQuestion + 1} of ${quiz.questions.length}`;

    $("#quiz-progress-bar").style.width =
      `${((state.currentQuestion + 1) / quiz.questions.length) * 100}%`;

    $("#quiz-question").textContent = question.question;

    $("#quiz-answer-options").innerHTML =
      question.choices.map((choice, index) => `
        <label class="quiz-option">
          <input type="radio" name="quiz-answer" value="${index}">
          <span>${escapeHTML(choice)}</span>
        </label>
      `).join("");

    $("#quiz-feedback").textContent = "";
    $("#quiz-feedback").className = "";

    show($("#quiz-submit-answer"));
    hide($("#quiz-next-question"));

    $$('input[name="quiz-answer"]').forEach(input => {
      input.addEventListener("change", () => {
        state.selectedAnswer = Number(input.value);

        $$(".quiz-option").forEach(option => {
          option.classList.remove("selected");
        });

        input.closest(".quiz-option").classList.add("selected");
      });
    });
  }

  function submitAnswer() {
    const quiz = state.currentQuiz;
    if (!quiz || state.quizSubmitted) return;

    if (state.selectedAnswer === null) {
      alert("Please choose an answer first.");
      return;
    }

    const question = quiz.questions[state.currentQuestion];
    const correct = state.selectedAnswer === question.answer;

    state.quizAnswers[state.currentQuestion] = {
      question: question.question,
      selected: state.selectedAnswer,
      correct: question.answer,
      isCorrect: correct,
      explanation: question.explanation
    };

    state.quizSubmitted = true;

    const feedback = $("#quiz-feedback");

    feedback.textContent =
      (correct ? "Correct! " : "Not quite. ") +
      question.explanation;

    feedback.className = correct ? "correct" : "incorrect";

    hide($("#quiz-submit-answer"));
    show($("#quiz-next-question"));
  }

  function nextQuestion() {
    const quiz = state.currentQuiz;
    if (!quiz) return;

    state.currentQuestion++;

    if (state.currentQuestion >= quiz.questions.length) {
      finishQuiz();
      return;
    }

    renderQuestion();
  }

  function finishQuiz() {
    const quiz = state.currentQuiz;

    const correct = state.quizAnswers.filter(
      answer => answer.isCorrect
    ).length;

    const total = quiz.questions.length;
    const score = Math.round((correct / total) * 100);

    const result = {
      id: makeId("result"),
      title: quiz.title,
      score,
      correct,
      total,
      date: new Date(),
      answers: [...state.quizAnswers]
    };

    state.quizHistory.unshift(result);

    hide($("#quiz-player"));
    show($("#quiz-results"));

    $("#quiz-final-score").textContent = score + "%";
    $("#quiz-correct-count").textContent = correct;
    $("#quiz-total-count").textContent = total;

    $("#quiz-answer-review").innerHTML =
      result.answers.map((answer, index) => `
        <div class="performance-row">
          <h3>Question ${index + 1}</h3>
          <p>${escapeHTML(answer.question)}</p>
          <p>
            ${answer.isCorrect ? "Correct" : "Incorrect"}
          </p>
          <p class="material-meta">
            ${escapeHTML(answer.explanation)}
          </p>
        </div>
      `).join("");

    addActivity("Completed quiz: " + quiz.title);

    renderQuizHistory();
    renderProgress();
  }

  function renderQuizHistory() {
    const container = $("#quiz-history");
    if (!container) return;

    container.innerHTML = state.quizHistory.length
      ? state.quizHistory.map(result => `
          <div class="performance-row">
            <strong>${escapeHTML(result.title)}</strong>
            <p>Score: ${result.score}%</p>
            <p class="material-meta">
              ${result.correct}/${result.total} correct •
              ${result.date.toLocaleString()}
            </p>
          </div>
        `).join("")
      : "Your quiz attempts will appear here.";
  }

  /* =======================================================
     10. GOALS AND JOURNEY
  ======================================================= */

  function setupGoals() {
    $("#goal-form")?.addEventListener("submit", event => {
      event.preventDefault();

      const title = $("#goal-title").value.trim();
      const target = Number($("#goal-target").value);
      const period = $("#goal-period").value;

      if (!title || !Number.isInteger(target) || target < 1) {
        alert("Enter a goal name and a valid target.");
        return;
      }

      state.goals.push({
        id: makeId("goal"),
        title,
        target,
        period,
        completed: false
      });

      $("#goal-form").reset();

      renderGoals();
      addActivity("Created a learning goal: " + title);
    });
  }

  function renderGoals() {
    const list = $("#goal-list");
    if (!list) return;

    list.innerHTML = state.goals.length
      ? state.goals.map(goal => `
          <div class="performance-row">
            <div class="setting-row">
              <strong>${escapeHTML(goal.title)}</strong>
              <span>${goal.target} • ${escapeHTML(goal.period)}</span>
            </div>

            <div class="button-row">
              <button class="secondary-button"
                data-complete-goal="${goal.id}">
                ${goal.completed ? "Completed" : "Mark complete"}
              </button>

              <button class="secondary-button"
                data-delete-goal="${goal.id}">
                Delete
              </button>
            </div>
          </div>
        `).join("")
      : '<div class="empty-panel">You have not created any goals yet.</div>';

    $$("[data-complete-goal]", list).forEach(button => {
      button.addEventListener("click", () => {
        const goal = state.goals.find(
          item => item.id === button.dataset.completeGoal
        );

        if (!goal) return;

        goal.completed = !goal.completed;

        renderGoals();
        renderProgress();
      });
    });

    $$("[data-delete-goal]", list).forEach(button => {
      button.addEventListener("click", () => {
        state.goals = state.goals.filter(
          item => item.id !== button.dataset.deleteGoal
        );

        renderGoals();
        renderProgress();
      });
    });

    const completed = state.goals.filter(goal => goal.completed).length;

    $("#journey-milestones").textContent =
      `${completed} of ${state.goals.length} goals completed.`;

    $("#journey-streak").textContent =
      "Learning streak tracking will be connected to the backend.";
  }

  /* =======================================================
     11. PROGRESS
  ======================================================= */

  function renderProgress() {
    const lessonProgress =
      window.PELDRA_LEARNING?.getProgress?.() || {
        completed: 0
      };

    const completedLessons =
      lessonProgress.completed || 0;

    const totalQuizzes = state.quizHistory.length;

    const average = totalQuizzes
      ? Math.round(
          state.quizHistory.reduce((sum, item) => sum + item.score, 0) /
          totalQuizzes
        )
      : 0;

    $("#progress-lessons").textContent = completedLessons;
    $("#progress-quizzes").textContent = totalQuizzes;
    $("#progress-average").textContent = average + "%";

    $("#progress-goals").textContent =
      state.goals.filter(goal => goal.completed).length;

    $("#home-progress-summary").textContent =
      `${completedLessons} lessons completed and ${totalQuizzes} quizzes taken.`;

    $("#daily-goal-summary").textContent =
      state.goals.length
        ? `${state.goals.length} active learning goals.`
        : "Set a goal for today's learning.";

    $("#subject-performance").innerHTML =
      state.quizHistory.length
        ? state.quizHistory.map(result => `
            <div class="performance-row">
              <strong>${escapeHTML(result.title)}</strong>
              <div class="empty-track">
                <div style="width:${result.score}%"></div>
              </div>
              <span>${result.score}%</span>
            </div>
          `).join("")
        : '<div class="empty-panel">Complete a quiz to see your performance.</div>';

    $("#activity-chart").textContent =
      state.activities.length
        ? `${state.activities.length} recorded activities in this session.`
        : "Your learning activity will appear here.";

    $("#progress-achievements").innerHTML = `
      <article class="material-card">
        <h3>Getting started</h3>
        <p>Explore your first lesson and begin learning.</p>
      </article>
      <article class="material-card">
        <h3>Practice makes progress</h3>
        <p>Complete quizzes to check your understanding.</p>
      </article>
    `;

    renderActivity();
  }

  /* =======================================================
     12. SERYEN AI INTERFACE PLACEHOLDERS
  ======================================================= */

  function setupAIInterfaces() {
    $("#learning-ai-form")?.addEventListener("submit", event => {
      event.preventDefault();

      const input = $("#learning-ai-input");
      const response = $("#learning-ai-response");

      if (!input.value.trim()) return;

      response.textContent =
        "The SERYEN AI service is not connected yet. Your question was not sent or saved.";

      input.value = "";
    });

    $$("[data-ai-prompt]").forEach(button => {
      button.addEventListener("click", () => {
        $("#learning-ai-input").value = button.dataset.aiPrompt;
        $("#learning-ai-input").focus();
      });
    });

    $("#document-ai-form")?.addEventListener("submit", event => {
      event.preventDefault();

      const input = $("#document-ai-input");
      const response = $("#document-ai-response");

      if (!input.value.trim()) return;

      response.textContent =
        "The SERYEN AI service is not connected yet. Document analysis is not available in this prototype.";

      input.value = "";
    });

    $$("[data-document-ai]").forEach(button => {
      button.addEventListener("click", () => {
        const task = button.dataset.documentAi;

        $("#document-ai-input").value =
          "Please " + task + " for this document.";

        $("#document-ai-input").focus();
      });
    });
  }

  /* =======================================================
     13. APPLICATION INITIALIZATION
  ======================================================= */

  function initialize() {
    setupNavigation();
    setupAuthentication();
    setupProfile();
    setupWorkspace();
    setupDocumentQuizTransfer();
    setupQuizControls();
    setupGoals();
    setupAIInterfaces();

    renderWorkspace();
    renderGoals();
    renderProgress();
    renderActivity();

    showAuthStep("account-step");

    console.info("PELDRA initialized successfully.");
    console.info("Prototype mode: no persistent browser storage.");
  }

  /* =======================================================
     14. PUBLIC API
  ======================================================= */

  window.PELDRA = {
    openPage,
    addActivity,

    getProfile() {
      return state.user;
    },

    getProgress() {
      return {
        activities: state.activities.length,
        quizzes: state.quizHistory.length,
        completedGoals: state.goals.filter(goal => goal.completed).length
      };
    },

    getDocuments() {
      return [...state.documents];
    },

    getState() {
      return {
        currentPage: state.currentPage,
        loggedIn: Boolean(state.user),
        documentCount: state.documents.length,
        goalCount: state.goals.length,
        quizCount: state.quizHistory.length
      };
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
