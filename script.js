// ========================================
// PELDRA — MAIN APPLICATION SCRIPT
// Registration, Profile, Navigation & Theme
// ========================================

document.addEventListener("DOMContentLoaded", () => {

  // ======================================
  // ELEMENTS
  // ======================================

  const registration = document.getElementById("registration");
  const dashboard = document.getElementById("dashboard");

  const accountForm = document.getElementById("account-form");
  const learningForm = document.getElementById("learning-form");

  const accountStep = document.getElementById("account-step");
  const learningStep = document.getElementById("learning-step");

  const levelSelect = document.getElementById("education-level");
  const gradeSelect = document.getElementById("grade-level");

  const welcomeName = document.getElementById("welcome-name");
  const profileName = document.getElementById("profile-name");

  // ======================================
  // REGISTRATION — ACCOUNT STEP
  // ======================================

  if (accountForm) {
    accountForm.addEventListener("submit", event => {
      event.preventDefault();

      const password = document.getElementById("password");
      const confirmPassword =
        document.getElementById("confirm-password");

      if (password && confirmPassword) {

        if (password.value.length < 8) {
          alert("Your password must contain at least 8 characters.");
          return;
        }

        if (password.value !== confirmPassword.value) {
          alert("Your passwords do not match.");
          return;
        }
      }

      if (accountStep) accountStep.style.display = "none";
      if (learningStep) learningStep.style.display = "block";
    });
  }

  // ======================================
  // EDUCATION LEVEL OPTIONS
  // ======================================

  const gradeOptions = {
    "Elementary": [
      "Grade 1", "Grade 2", "Grade 3",
      "Grade 4", "Grade 5", "Grade 6"
    ],

    "Junior High School": [
      "Grade 7", "Grade 8",
      "Grade 9", "Grade 10"
    ],

    "Senior High School": [
      "Grade 11", "Grade 12"
    ],

    "College / University": [
      "1st Year", "2nd Year",
      "3rd Year", "4th Year",
      "5th Year", "6th Year"
    ],

    "Postgraduate": [
      "Master's Degree", "Doctoral Degree"
    ],

    "Independent Learner": [
      "Beginner", "Intermediate",
      "Advanced", "Specialized"
    ]
  };

  if (levelSelect && gradeSelect) {

    levelSelect.addEventListener("change", () => {

      const selectedLevel = levelSelect.value;
      const options = gradeOptions[selectedLevel] || [];

      gradeSelect.innerHTML =
        '<option value="">Select your grade or level</option>';

      options.forEach(option => {
        const item = document.createElement("option");
        item.value = option;
        item.textContent = option;
        gradeSelect.appendChild(item);
      });

      gradeSelect.disabled = options.length === 0;
    });
  }

  // ======================================
  // REGISTRATION — LEARNING PROFILE
  // ======================================

  if (learningForm) {

    learningForm.addEventListener("submit", event => {
      event.preventDefault();

      const nameInput =
        document.getElementById("full-name");

      const name = nameInput
        ? nameInput.value.trim()
        : "Learner";

      if (!name) {
        alert("Please enter your name.");
        return;
      }

      // Save only non-sensitive demo profile details.
      const profile = {
        name,
        educationLevel: levelSelect?.value || "",
        grade: gradeSelect?.value || "",
        createdAt: new Date().toISOString()
      };

      try {
        localStorage.setItem(
          "peldraProfile",
          JSON.stringify(profile)
        );
      } catch (error) {
        console.warn("Profile could not be saved.", error);
      }

      if (registration) registration.style.display = "none";
      if (dashboard) dashboard.style.display = "block";

      updateProfile(profile);
      openPage("page-home");
    });
  }

  // ======================================
  // PROFILE DISPLAY
  // ======================================

  function updateProfile(profile) {

    if (welcomeName) {
      welcomeName.textContent = profile.name;
    }

    if (profileName) {
      profileName.textContent = profile.name;
    }

    const levelDisplay =
      document.getElementById("profile-education");

    const gradeDisplay =
      document.getElementById("profile-grade");

    if (levelDisplay) {
      levelDisplay.textContent =
        profile.educationLevel || "Not specified";
    }

    if (gradeDisplay) {
      gradeDisplay.textContent =
        profile.grade || "Not specified";
    }
  }

  // Restore demo profile if available.
  try {
    const savedProfile =
      JSON.parse(localStorage.getItem("peldraProfile"));

    if (savedProfile && savedProfile.name) {
      updateProfile(savedProfile);
    }
  } catch (error) {
    console.warn("Could not restore profile.", error);
  }

  // ======================================
  // DASHBOARD NAVIGATION
  // ======================================

  const pageMap = {
    "Home": "page-home",
    "Learning Center": "page-learning",
    "Reviewers": "page-reviewers",
    "Quizzes": "page-quizzes",
    "My Progress": "page-progress",
    "My Journey": "page-journey",
    "Profile": "page-profile"
  };

  function openPage(pageId) {

    const pages = document.querySelectorAll(".dashboard-page");

    pages.forEach(page => {
      page.style.display = "none";
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
      selectedPage.style.display = "block";
    }

    document.querySelectorAll("[data-open]").forEach(button => {
      const target = pageMap[button.dataset.open];

      button.classList.toggle(
        "active",
        target === pageId
      );
    });
  }

  document.querySelectorAll("[data-open]").forEach(button => {

    button.addEventListener("click", () => {

      const destination = pageMap[button.dataset.open];

      if (destination) {
        openPage(destination);
      }
    });
  });

  // ======================================
  // DARK MODE
  // ======================================

  const themeToggle =
    document.getElementById("theme-toggle");

  function applyTheme(theme) {

    document.body.classList.toggle(
      "dark-mode",
      theme === "dark"
    );

    try {
      localStorage.setItem("peldraTheme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.");
    }
  }

  let savedTheme = "light";

  try {
    savedTheme =
      localStorage.getItem("peldraTheme") || "light";
  } catch (error) {}

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {

      const isDark =
        document.body.classList.contains("dark-mode");

      applyTheme(isDark ? "light" : "dark");
    });
  }

});