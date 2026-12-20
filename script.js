
/* =========================================================
   PELDRA APPLICATION ENGINE
   File: script.js
   Version: 2.0
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =======================================================
     1. CONFIGURATION AND STORAGE
     ======================================================= */

  const KEYS = {
    profile: "peldra_profile",
    reviewers: "peldra_reviewers",
    goals: "peldra_goals",
    progress: "peldra_progress",
    theme: "peldra_theme"
  };

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function createId() {
    return Date.now().toString(36) +
      Math.random().toString(36).slice(2, 8);
  }

  function getElement(id) {
    return document.getElementById(id);
  }

  function show(element) {
    if (element) element.classList.remove("hidden");
  }

  function hide(element) {
    if (element) element.classList.add("hidden");
  }

  function setMessage(element, message, type = "") {
    if (!element) return;
    element.textContent = message;
    element.className = "form-message " + type;
  }

  /* =======================================================
     2. ELEMENT REFERENCES
     ======================================================= */

  const registration = getElement("registration");
  const dashboard = getElement("dashboard");

  const accountForm = getElement("account-form");
  const learningForm = getElement("learning-form");
  const backButton = getElement("back-button");

  const accountError = getElement("account-error");
  const learningError = getElement("learning-error");

  const fullNameInput = getElement("full-name");
  const emailInput = getElement("email");
  const passwordInput = getElement("password");
  const confirmPasswordInput = getElement("confirm-password");

  const educationLevel = getElement("education-level");
  const gradeSelect = getElement("grade");

  const profileForm = getElement("profile-form");
  const profileName = getElement("profile-name");
  const profileEmail = getElement("profile-email");
  const profileEducation = getElement("profile-education");
  const profileGrade = getElement("profile-grade");
  const profileSchool = getElement("profile-school");
  const profileYear = getElement("profile-year");
  const profileMessage = getElement("profile-message");

  const welcomeHeading = getElement("welcome-heading");

  const calendarSelect = getElement("calendar");
  const academicPeriod = getElement("academic-period");

  const menuToggle = getElement("menu-toggle");
  const sidebar = getElement("sidebar");
  const themeToggle = getElement("dark-mode-toggle");

  /* =======================================================
     3. EDUCATION LEVEL DATA
     ======================================================= */

  const gradeOptions = {
    "Early Childhood Education": [
      "Nursery",
      "Kindergarten"
    ],

    "Elementary School": [
      "Grade 1",
      "Grade 2",
      "Grade 3",
      "Grade 4",
      "Grade 5",
      "Grade 6"
    ],

    "Junior High School": [
      "Grade 7",
      "Grade 8",
      "Grade 9",
      "Grade 10"
    ],

    "Senior High School": [
      "Grade 11",
      "Grade 12"
    ],

    "Technical-Vocational Education (TVET)": [
      "Certificate",
      "NC I",
      "NC II",
      "NC III",
      "NC IV",
      "Diploma"
    ],

    "College / University": [
      "1st Year",
      "2nd Year",
      "3rd Year",
      "4th Year",
      "5th Year",
      "6th Year"
    ],

    "Postgraduate Education": [
      "Master's Degree",
      "Doctoral Degree",
      "Postdoctoral Study"
    ],

    "Professional Development": [
      "Certificate Program",
      "Continuing Education",
      "Professional Training",
      "Specialized Training"
    ],

    "Independent Learner": [
      "Beginner",
      "Intermediate",
      "Advanced",
      "Specialized Learning"
    ]
  };

  function populateGrades(select, level, selected = "") {
    if (!select) return;

    select.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select your level";
    select.appendChild(placeholder);

    const options = gradeOptions[level] || [];

    options.forEach(item => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      select.appendChild(option);
    });

    if (options.includes(selected)) {
      select.value = selected;
    }
  }

  if (educationLevel) {
    educationLevel.addEventListener("change", () => {
      populateGrades(gradeSelect, educationLevel.value);
    });
  }

  if (profileEducation) {
    profileEducation.addEventListener("change", () => {
      populateGrades(
        profileGrade,
        profileEducation.value
      );
    });
  }

  /* =======================================================
     4. ACADEMIC CALENDAR
     ======================================================= */

  const calendarPeriods = {
    Semester: [
      "Semester 1",
      "Semester 2"
    ],

    Trimester: [
      "Trimester 1",
      "Trimester 2",
      "Trimester 3"
    ],

    Quarter: [
      "Quarter 1",
      "Quarter 2",
      "Quarter 3",
      "Quarter 4"
    ],

    Term: [
      "Term 1",
      "Term 2",
      "Term 3"
    ],

    Annual: [
      "Full Academic Year"
    ],

    Flexible: [
      "Self-paced"
    ]
  };

  function populatePeriods(selected = "") {
    if (!calendarSelect || !academicPeriod) return;

    academicPeriod.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select academic period";
    academicPeriod.appendChild(placeholder);

    const periods = calendarPeriods[calendarSelect.value] || [];

    periods.forEach(period => {
      const option = document.createElement("option");
      option.value = period;
      option.textContent = period;
      academicPeriod.appendChild(option);
    });

    if (periods.includes(selected)) {
      academicPeriod.value = selected;
    }
  }

  if (calendarSelect) {
    calendarSelect.addEventListener("change", () => {
      populatePeriods();
    });
  }

  /* =======================================================
     5. PROFILE MANAGEMENT
     ======================================================= */

  let profile = readStorage(KEYS.profile, null);

  function updateWelcome(name) {
    if (welcomeHeading) {
      welcomeHeading.textContent = name
        ? `Welcome, ${name}!`
        : "Welcome to PELDRA";
    }
  }

  function fillProfileFields(data) {
    if (!data) return;

    if (profileName) profileName.value = data.name || "";
    if (profileEmail) profileEmail.value = data.email || "";

    if (profileEducation) {
      profileEducation.value = data.educationLevel || "";
      populateGrades(
        profileGrade,
        data.educationLevel || "",
        data.grade || ""
      );
    }

    if (profileSchool) {
      profileSchool.value = data.school || "";
    }

    if (profileYear) {
      profileYear.value = data.academicYear || "";
    }

    updateWelcome(data.name || "");
  }

  function saveCurrentProfile() {
    if (!profile) profile = {};

    profile.name = profileName?.value.trim() || profile.name || "";
    profile.email = profileEmail?.value.trim() || profile.email || "";
    profile.educationLevel = profileEducation?.value || "";
    profile.grade = profileGrade?.value || "";
    profile.school = profileSchool?.value.trim() || "";
    profile.academicYear = profileYear?.value.trim() || "";

    const success = writeStorage(KEYS.profile, profile);

    if (success) {
      updateWelcome(profile.name);
      setMessage(profileMessage, "Profile saved successfully.", "success");
    } else {
      setMessage(
        profileMessage,
        "Unable to save. Browser storage may be unavailable.",
        "error"
      );
    }
  }

  /* =======================================================
     6. REGISTRATION — ACCOUNT STEP
     ======================================================= */

  if (accountForm) {
    accountForm.addEventListener("submit", event => {
      event.preventDefault();

      setMessage(accountError, "");

      const name = fullNameInput?.value.trim() || "";
      const email = emailInput?.value.trim() || "";
      const password = passwordInput?.value || "";
      const confirmation = confirmPasswordInput?.value || "";

      if (!name || !email || !password || !confirmation) {
        setMessage(
          accountError,
          "Please complete all required fields.",
          "error"
        );
        return;
      }

      if (password.length < 8) {
        setMessage(
          accountError,
          "Your demonstration password must have at least 8 characters.",
          "error"
        );
        return;
      }

      if (password !== confirmation) {
        setMessage(
          accountError,
          "The passwords do not match.",
          "error"
        );
        return;
      }

      // Never save the password in this frontend prototype.
      profile = {
        name,
        email,
        createdAt: new Date().toISOString()
      };

      hide(accountForm.closest(".registration-card"));
      show(learningForm?.closest(".registration-card"));

      setMessage(learningError, "");

      const label = document.querySelector(".registration-heading .eyebrow");
      if (label) label.textContent = "PERSONALIZE YOUR EXPERIENCE";
    });
  }

  /* =======================================================
     7. REGISTRATION — BACK BUTTON
     ======================================================= */

  if (backButton) {
    backButton.addEventListener("click", () => {
      hide(learningForm?.closest(".registration-card"));
      show(accountForm?.closest(".registration-card"));
      setMessage(accountError, "");
    });
  }

  /* =======================================================
     8. REGISTRATION — LEARNING SETUP
     ======================================================= */

  if (learningForm) {
    learningForm.addEventListener("submit", event => {
      event.preventDefault();

      setMessage(learningError, "");

      const level = educationLevel?.value || "";

      if (!level) {
        setMessage(
          learningError,
          "Please select your education level.",
          "error"
        );
        return;
      }

      profile = {
        ...profile,

        educationLevel: level,
        grade: gradeSelect?.value || "",
        school: getElement("school")?.value.trim() || "",
        calendar: calendarSelect?.value || "",
        academicPeriod: academicPeriod?.value || "",
        academicYear: getElement("academic-year")?.value.trim() || ""
      };

      if (!writeStorage(KEYS.profile, profile)) {
        setMessage(
          learningError,
          "Unable to save your profile in this browser.",
          "error"
        );
        return;
      }

      fillProfileFields(profile);

      hide(registration);
      show(dashboard);

      openPage("page-home");
      updateProgressDisplay();
    });
  }

  /* =======================================================
     9. RESTORE EXISTING PROFILE
     ======================================================= */

  if (profile && profile.name) {
    fillProfileFields(profile);
    hide(registration);
    show(dashboard);
  }

  /* =======================================================
     10. PAGE NAVIGATION
     ======================================================= */

  const validPages = [
    "page-home",
    "page-learning-center",
    "page-reviewers",
    "page-quizzes",
    "page-progress",
    "page-journey",
    "page-profile",
    "page-terms",
    "page-privacy"
  ];

  function openPage(pageId) {
    if (!validPages.includes(pageId)) return;

    document.querySelectorAll(".page").forEach(page => {
      hide(page);
    });

    show(getElement(pageId));

    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.open === pageId
      );
    });

    sidebar?.classList.remove("open");

    if (pageId === "page-progress") {
      updateProgressDisplay();
    }

    if (pageId === "page-reviewers") {
      renderReviewers();
    }

    if (pageId === "page-journey") {
      renderGoals();
    }
  }

  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.dataset.open);
    });
  });

  /* =======================================================
     11. MOBILE SIDEBAR
     ======================================================= */

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  document.addEventListener("click", event => {
    if (!sidebar || !menuToggle) return;

    if (
      window.innerWidth <= 700 &&
      !sidebar.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      sidebar.classList.remove("open");
    }
  });

  /* =======================================================
     12. DARK MODE
     ======================================================= */

  function applyTheme(theme) {
    const dark = theme === "dark";

    document.body.classList.toggle("dark-mode", dark);

    if (themeToggle) {
      themeToggle.checked = dark;
    }
  }

  const savedTheme = localStorage.getItem(KEYS.theme) || "light";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("change", () => {
      const theme = themeToggle.checked ? "dark" : "light";

      localStorage.setItem(KEYS.theme, theme);
      applyTheme(theme);
    });
  }

  /* =======================================================
     13. REVIEWERS
     ======================================================= */

  let reviewers = readStorage(KEYS.reviewers, []);

  const reviewerForm = getElement("reviewer-form");
  const addReviewerButton = getElement("add-reviewer");
  const cancelReviewerButton = getElement("cancel-reviewer");
  const reviewerList = getElement("reviewer-list");
  const reviewerSearch = getElement("reviewer-search");

  function renderReviewers(filter = "") {
    if (!reviewerList) return;

    reviewerList.innerHTML = "";

    const query = filter.toLowerCase();

    const filtered = reviewers.filter(item => {
      return (
        item.title.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      reviewerList.textContent = reviewers.length
        ? "No matching reviewers found."
        : "You have not created any reviewers yet.";
      return;
    }

    filtered.forEach(item => {
      const article = document.createElement("article");
      article.className = "content-item";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const subject = document.createElement("small");
      subject.textContent = item.subject || "Uncategorized";

      const content = document.createElement("p");
      content.textContent = item.content;

      const actions = document.createElement("div");
      actions.className = "content-item-actions";

      const remove = document.createElement("button");
      remove.className = "danger-button";
      remove.type = "button";
      remove.textContent = "Delete";

      remove.addEventListener("click", () => {
        reviewers = reviewers.filter(r => r.id !== item.id);
        writeStorage(KEYS.reviewers, reviewers);
        renderReviewers(reviewerSearch?.value || "");
        updateProgressDisplay();
      });

      actions.appendChild(remove);

      article.append(title, subject, content, actions);
      reviewerList.appendChild(article);
    });
  }

  addReviewerButton?.addEventListener("click", () => {
    show(reviewerForm);
    getElement("reviewer-title")?.focus();
  });

  cancelReviewerButton?.addEventListener("click", () => {
    hide(reviewerForm);
    reviewerForm?.reset();
  });

  reviewerForm?.addEventListener("submit", event => {
    event.preventDefault();

    const title = getElement("reviewer-title")?.value.trim() || "";
    const subject = getElement("reviewer-subject")?.value.trim() || "";
    const content = getElement("reviewer-content")?.value.trim() || "";

    if (!title || !content) return;

    reviewers.unshift({
      id: createId(),
      title,
      subject,
      content,
      createdAt: new Date().toISOString()
    });

    writeStorage(KEYS.reviewers, reviewers);

    reviewerForm.reset();
    hide(reviewerForm);

    renderReviewers();
    updateProgressDisplay();
  });

  reviewerSearch?.addEventListener("input", () => {
    renderReviewers(reviewerSearch.value);
  });

  /* =======================================================
     14. LEARNING PROGRESS
     ======================================================= */

  let progress = readStorage(KEYS.progress, {
    lessonsCompleted: [],
    quizzesCompleted: 0,
    activities: []
  });

  function addActivity(title, type) {
    progress.activities.unshift({
      id: createId(),
      title,
      type,
      date: new Date().toISOString()
    });

    progress.activities = progress.activities.slice(0, 50);
    writeStorage(KEYS.progress, progress);
    updateProgressDisplay();
  }

  function updateProgressDisplay() {
    progress = readStorage(KEYS.progress, progress);

    const lessons = getElement("lessons-completed");
    const quizzes = getElement("quizzes-completed");
    const reviewerCount = getElement("reviewers-created");

    if (lessons) {
      lessons.textContent = progress.lessonsCompleted.length;
    }

    if (quizzes) {
      quizzes.textContent = progress.quizzesCompleted;
    }

    if (reviewerCount) {
      reviewerCount.textContent = reviewers.length;
    }

    const activityArea = getElement("progress-activity");

    if (activityArea) {
      activityArea.innerHTML = "";

      if (!progress.activities.length) {
        activityArea.textContent = "No learning activity recorded yet.";
      } else {
        progress.activities.forEach(activity => {
          const item = document.createElement("article");
          item.className = "content-item";

          const title = document.createElement("h3");
          title.textContent = activity.title;

          const type = document.createElement("small");
          type.textContent = activity.type;

          item.append(title, type);
          activityArea.appendChild(item);
        });
      }
    }
  }

  /* =======================================================
     15. JOURNEY AND GOALS
     ======================================================= */

  let goals = readStorage(KEYS.goals, []);

  const goalForm = getElement("goal-form");
  const goalList = getElement("journey-goals");

  function renderGoals() {
    if (!goalList) return;

    goalList.innerHTML = "";

    if (!goals.length) {
      goalList.textContent = "No learning goals created yet.";
      return;
    }

    goals.forEach(goal => {
      const article = document.createElement("article");
      article.className = "content-item";

      const title = document.createElement("h3");
      title.textContent = goal.title;

      const description = document.createElement("p");
      description.textContent = goal.description || "No description.";

      const actions = document.createElement("div");
      actions.className = "content-item-actions";

      const status = document.createElement("button");
      status.type = "button";
      status.className = "secondary-button";
      status.textContent = goal.completed
        ? "Completed"
        : "Mark complete";

      status.addEventListener("click", () => {
        goal.completed = !goal.completed;
        writeStorage(KEYS.goals, goals);
        renderGoals();
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "danger-button";
      remove.textContent = "Delete";

      remove.addEventListener("click", () => {
        goals = goals.filter(g => g.id !== goal.id);
        writeStorage(KEYS.goals, goals);
        renderGoals();
      });

      actions.append(status, remove);
      article.append(title, description, actions);
      goalList.appendChild(article);
    });
  }

  goalForm?.addEventListener("submit", event => {
    event.preventDefault();

    const title = getElement("goal-title")?.value.trim() || "";
    const description = getElement("goal-description")?.value.trim() || "";

    if (!title) return;

    goals.unshift({
      id: createId(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString()
    });

    writeStorage(KEYS.goals, goals);

    goalForm.reset();
    renderGoals();
  });

  /* =======================================================
     16. PROFILE SETTINGS
     ======================================================= */

  profileForm?.addEventListener("submit", event => {
    event.preventDefault();
    saveCurrentProfile();
  });

  /* =======================================================
     17. LOGOUT
     ======================================================= */

  getElement("logout-button")?.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Log out of this demonstration? Your saved browser data will remain."
    );

    if (!confirmed) return;

    hide(dashboard);
    show(registration);

    hide(learningForm?.closest(".registration-card"));
    show(accountForm?.closest(".registration-card"));

    accountForm?.reset();
    learningForm?.reset();
  });

  /* =======================================================
     18. INITIALIZATION
     ======================================================= */

  renderReviewers();
  renderGoals();
  updateProgressDisplay();

  if (dashboard && !dashboard.classList.contains("hidden")) {
    openPage("page-home");
  }

  /* =======================================================
     19. PUBLIC APPLICATION API
     ======================================================= */

  window.PELDRA = {
    openPage,
    addActivity,

    completeLesson(lessonId, lessonTitle) {
      if (!lessonId) return;

      if (!progress.lessonsCompleted.includes(lessonId)) {
        progress.lessonsCompleted.push(lessonId);

        writeStorage(KEYS.progress, progress);

        addActivity(
          lessonTitle || "Completed lesson",
          "Lesson completed"
        );
      }
    },

    getProfile() {
      return profile;
    },

    getProgress() {
      return progress;
    }
  };

});
