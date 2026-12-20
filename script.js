
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  const registration = $("registration");
  const dashboard = $("dashboard");

  const accountForm = $("account-form");
  const learningForm = $("learning-form");

  const levelSelect = $("education-level");
  const gradeSelect = $("grade-level");

  // REGISTRATION STEP 1
  if (accountForm) {
    accountForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = $("full-name")?.value.trim();
      const email = $("email")?.value.trim();
      const password = $("password")?.value;
      const confirmPassword = $("confirm-password")?.value;
      const error = $("password-error");

      if (error) error.textContent = "";

      if (!name || !email || !password || !confirmPassword) {
        if (error) error.textContent = "Please complete all fields.";
        return;
      }

      if (password.length < 8) {
        if (error) error.textContent = "Password must contain at least 8 characters.";
        return;
      }

      if (password !== confirmPassword) {
        if (error) error.textContent = "Passwords do not match.";
        return;
      }

      accountForm.classList.add("hidden");
      learningForm?.classList.remove("hidden");
    });
  }

  // BACK BUTTON
  $("back-button")?.addEventListener("click", () => {
    learningForm?.classList.add("hidden");
    accountForm?.classList.remove("hidden");
  });

  // EDUCATION LEVELS
  const gradeOptions = {
    "Elementary": ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6"],
    "Junior High School": ["Grade 7", "Grade 8", "Grade 9", "Grade 10"],
    "Senior High School": ["Grade 11", "Grade 12"],
    "College / University": ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year", "6th Year"],
    "Postgraduate": ["Master's Degree", "Doctoral Degree"],
    "Independent Learner": ["Beginner", "Intermediate", "Advanced", "Specialized"]
  };

  if (levelSelect && gradeSelect) {
    levelSelect.addEventListener("change", () => {
      const options = gradeOptions[levelSelect.value] || [];

      gradeSelect.innerHTML = '<option value="">Select your grade or level</option>';

      options.forEach(option => {
        const item = document.createElement("option");
        item.value = option;
        item.textContent = option;
        gradeSelect.appendChild(item);
      });

      gradeSelect.disabled = options.length === 0;
    });
  }

  // REGISTRATION STEP 2
  if (learningForm) {
    learningForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = $("full-name")?.value.trim() || "Learner";
      const error = $("learning-error");

      if (error) error.textContent = "";

      const profile = {
        name,
        educationLevel: levelSelect?.value || "",
        grade: gradeSelect?.value || "",
        school: $("school")?.value.trim() || "",
        academicYear: $("academic-year")?.value || ""
      };

      try {
        localStorage.setItem("peldraProfile", JSON.stringify(profile));
      } catch (e) {
        console.warn("Profile could not be saved.", e);
      }

      if (registration) registration.style.display = "none";
      if (dashboard) dashboard.style.display = "block";

      const welcome = $("welcome-heading");
      if (welcome) welcome.textContent = `Welcome, ${name}!`;

      const profileName = $("profile-name");
      if (profileName) profileName.value = name;

      openPage("page-home");
    });
  }

  // NAVIGATION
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
    document.querySelectorAll(".page").forEach(page => {
      page.style.display = "none";
    });

    const selected = $(pageId);
    if (selected) selected.style.display = "block";

    document.querySelectorAll("[data-open]").forEach(button => {
      button.classList.toggle(
        "active",
        pageMap[button.dataset.open] === pageId
      );
    });
  }

  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      const destination = pageMap[button.dataset.open];
      if (destination) openPage(destination);
    });
  });

  // DARK MODE
  const themeToggle = $("dark-mode-toggle");

  function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    try {
      localStorage.setItem("peldraTheme", theme);
    } catch (e) {}
  }

  let savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("peldraTheme") || "light";
  } catch (e) {}

  applyTheme(savedTheme);

  themeToggle?.addEventListener("click", () => {
    const dark = document.body.classList.contains("dark-mode");
    applyTheme(dark ? "light" : "dark");
  });

  // RESTORE PROFILE
  try {
    const saved = JSON.parse(localStorage.getItem("peldraProfile"));

    if (saved?.name) {
      const welcome = $("welcome-heading");
      if (welcome) welcome.textContent = `Welcome, ${saved.name}!`;

      const profileName = $("profile-name");
      if (profileName) profileName.value = saved.name;
    }
  } catch (e) {
    console.warn("Could not restore profile.", e);
  }
});
