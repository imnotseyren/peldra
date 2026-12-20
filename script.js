
/* ========================================
   PELDRA — APPLICATION CORE
   Registration + Dashboard + Profile
   Learning Center is handled separately.
   ======================================== */

"use strict";

const $ = id => document.getElementById(id);

const registration = $("registration");
const dashboard = $("dashboard");
const accountForm = $("account-form");
const learningForm = $("learning-form");

const educationLevel = $("education-level");
const gradeLevel = $("grade-level");
const calendar = $("calendar");
const academicPeriod = $("academic-period");

/* ========================================
   USER PROFILE
   ======================================== */

let userProfile = {
  name: "",
  email: "",
  education: "",
  grade: "",
  school: "",
  calendar: "",
  period: "",
  year: "",
  country: ""
};

/* ========================================
   EDUCATION OPTIONS
   ======================================== */

const educationOptions = {
  "Early Childhood Education": [
    "Nursery", "Pre-Kindergarten", "Kindergarten"
  ],

  "Elementary School": [
    "Grade 1", "Grade 2", "Grade 3",
    "Grade 4", "Grade 5", "Grade 6"
  ],

  "Junior High School": [
    "Grade 7", "Grade 8", "Grade 9", "Grade 10"
  ],

  "Senior High School": [
    "Grade 11", "Grade 12"
  ],

  "Technical-Vocational Education (TVET)": [
    "Training / Certificate Program",
    "Diploma Program",
    "Other"
  ],

  "College / University": [
    "1st Year", "2nd Year", "3rd Year",
    "4th Year", "5th Year or above"
  ],

  "Postgraduate Education": [
    "Master's", "Doctorate", "Postdoctoral", "Other"
  ],

  "Professional Development": [
    "Training", "Certification", "Other"
  ],

  "Independent Learner": [
    "Independent Learner"
  ]
};

const periodOptions = {
  Semester: [
    "Semester 1", "Semester 2", "Summer"
  ],

  Trimester: [
    "Trimester 1", "Trimester 2", "Trimester 3"
  ],

  Quarter: [
    "Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"
  ],

  Term: [
    "Term 1", "Term 2", "Term 3", "Other"
  ],

  Annual: [
    "Full academic year"
  ]
};

/* ========================================
   HELPER FUNCTIONS
   ======================================== */

function setText(id, value) {
  const element = $(id);
  if (element) element.textContent = value;
}

function setHidden(id, hidden) {
  const element = $(id);
  if (element) element.classList.toggle("hidden", hidden);
}

function fillOptions(select, options, placeholder) {
  if (!select) return;

  select.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = placeholder;
  select.appendChild(first);

  options.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function firstName(name) {
  return String(name || "").trim().split(/\s+/)[0] || "Learner";
}

/* ========================================
   REGISTRATION — STEP 1
   ======================================== */

if (accountForm) {
  accountForm.addEventListener("submit", event => {
    event.preventDefault();

    setText("password-error", "");

    const password = $("password")?.value || "";
    const confirmation = $("confirm-password")?.value || "";

    if (password.length < 8) {
      setText(
        "password-error",
        "Your password must have at least 8 characters."
      );
      return;
    }

    if (password !== confirmation) {
      setText(
        "password-error",
        "Your passwords do not match."
      );
      return;
    }

    userProfile.name = $("full-name")?.value.trim() || "";
    userProfile.email = $("email")?.value.trim() || "";

    accountForm.classList.add("hidden");
    learningForm?.classList.remove("hidden");

    const progress = $("progress-fill");
    if (progress) progress.style.width = "100%";

    setText("step-label", "STEP 2 OF 2 — LEARNING PROFILE");

    window.scrollTo(0, 0);
  });
}

/* ========================================
   REGISTRATION — BACK BUTTON
   ======================================== */

$("back-button")?.addEventListener("click", () => {
  learningForm?.classList.add("hidden");
  accountForm?.classList.remove("hidden");

  const progress = $("progress-fill");
  if (progress) progress.style.width = "50%";

  setText("step-label", "STEP 1 OF 2 — ACCOUNT");
  setText("learning-error", "");

  window.scrollTo(0, 0);
});

/* ========================================
   DYNAMIC EDUCATION FIELDS
   ======================================== */

function updateEducationFields() {
  const level = educationLevel?.value || "";
  const independent = level === "Independent Learner";

  fillOptions(
    gradeLevel,
    educationOptions[level] || [],
    "Select your level"
  );

  setHidden("grade-group", independent);
  setHidden("school-group", independent);
  setHidden("academic-settings", independent);

  if (gradeLevel) gradeLevel.required = !independent;
  if (calendar) calendar.required = !independent;

  const academicYear = $("academic-year");

  if (academicYear) {
    academicYear.required = !independent;
  }

  if (independent) {
    setHidden("period-group", true);

    if (academicPeriod) {
      academicPeriod.required = false;
    }
  } else {
    updateAcademicPeriod();
  }
}

educationLevel?.addEventListener(
  "change",
  updateEducationFields
);

/* ========================================
   ACADEMIC PERIOD
   ======================================== */

function updateAcademicPeriod() {
  const selectedCalendar = calendar?.value || "";

  fillOptions(
    academicPeriod,
    periodOptions[selectedCalendar] || [],
    "Select academic period"
  );

  const flexible =
    !selectedCalendar ||
    selectedCalendar === "Flexible";

  setHidden("period-group", flexible);

  if (academicPeriod) {
    academicPeriod.required = !flexible;
  }
}

calendar?.addEventListener(
  "change",
  updateAcademicPeriod
);

/* ========================================
   REGISTRATION VALIDATION
   ======================================== */

if (learningForm) {
  learningForm.addEventListener("submit", event => {
    event.preventDefault();

    setText("learning-error", "");

    const education = educationLevel?.value || "";

    if (!education) {
      setText(
        "learning-error",
        "Please select your education level."
      );
      return;
    }

    userProfile.education = education;

    if (education === "Independent Learner") {
      userProfile.grade = "";
      userProfile.school = "";
      userProfile.calendar = "";
      userProfile.period = "";
      userProfile.year = "";
    } else {
      const grade = gradeLevel?.value || "";
      const selectedCalendar = calendar?.value || "";
      const year = $("academic-year")?.value.trim() || "";

      if (!grade) {
        setText(
          "learning-error",
          "Please select your grade, year, or program."
        );
        return;
      }

      if (!selectedCalendar || !year) {
        setText(
          "learning-error",
          "Please complete your academic information."
        );
        return;
      }

      if (
        selectedCalendar !== "Flexible" &&
        !academicPeriod?.value
      ) {
        setText(
          "learning-error",
          "Please select your academic period."
        );
        return;
      }

      userProfile.grade = grade;
      userProfile.school =
        $("school")?.value.trim() || "";

      userProfile.calendar = selectedCalendar;
      userProfile.period = academicPeriod?.value || "";
      userProfile.year = year;
    }

    showDashboard();
  });
}

/* ========================================
   DASHBOARD
   ======================================== */

function showDashboard() {
  registration?.classList.add("hidden");
  dashboard?.classList.remove("hidden");

  setText(
    "welcome-heading",
    "Welcome to PELDRA, " + firstName(userProfile.name) + "!"
  );

  loadProfile();
  openPage("Home");

  window.scrollTo(0, 0);
}

/* ========================================
   PAGE NAVIGATION
   ======================================== */

const pages = {
  "Home": "page-home",
  "Learning Center": "page-learning",
  "Reviewers": "page-reviewers",
  "Quizzes": "page-quizzes",
  "My Progress": "page-progress",
  "My Journey": "page-journey",
  "Profile": "page-profile"
};

function openPage(name) {
  Object.values(pages).forEach(id => {
    $(id)?.classList.add("hidden");
  });

  const target = pages[name];

  if (!target) return;

  $(target)?.classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.open === name
    );
  });

  /*
   * Notify the Learning Center when opened.
   * Its script loads separately.
   */

  if (name === "Learning Center") {
    window.PELDRA_LearningCenter?.onPageOpen?.();
  }

  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.open);
  });
});

/* ========================================
   PROFILE
   ======================================== */

function loadProfile() {
  if ($("profile-name")) {
    $("profile-name").value = userProfile.name;
  }

  if ($("profile-email")) {
    $("profile-email").value = userProfile.email;
  }

  if ($("profile-education")) {
    $("profile-education").value =
      userProfile.education;
  }

  updateProfileEducationFields();

  if ($("profile-grade")) {
    $("profile-grade").value = userProfile.grade;
  }

  if ($("profile-school")) {
    $("profile-school").value = userProfile.school;
  }

  if ($("profile-year")) {
    $("profile-year").value = userProfile.year;
  }
}

function updateProfileEducationFields() {
  const profileEducation = $("profile-education");
  const profileGrade = $("profile-grade");
  const profileSchool = $("profile-school");
  const profileYear = $("profile-year");

  if (!profileEducation) return;

  const level = profileEducation.value;
  const independent = level === "Independent Learner";

  const previousGrade = userProfile.grade;

  fillOptions(
    profileGrade,
    educationOptions[level] || [],
    independent ? "Not applicable" : "Select your level"
  );

  if (
    previousGrade &&
    (educationOptions[level] || []).includes(previousGrade)
  ) {
    profileGrade.value = previousGrade;
  }

  if (profileGrade) {
    profileGrade.disabled = independent;
    profileGrade.required = !independent;
  }

  if (profileSchool) {
    profileSchool.disabled = independent;
  }

  if (profileYear) {
    profileYear.disabled = independent;
  }
}

$("profile-education")?.addEventListener(
  "change",
  updateProfileEducationFields
);

/* ========================================
   SAVE PROFILE
   ======================================== */

$("save-profile")?.addEventListener("click", () => {
  const name = $("profile-name")?.value.trim() || "";
  const education = $("profile-education")?.value || "";

  if (!name) {
    setText("profile-message", "Please enter your name.");
    return;
  }

  if (!education) {
    setText(
      "profile-message",
      "Please select your education level."
    );
    return;
  }

  userProfile.name = name;
  userProfile.education = education;

  if (education === "Independent Learner") {
    userProfile.grade = "";
    userProfile.school = "";
    userProfile.calendar = "";
    userProfile.period = "";
    userProfile.year = "";
  } else {
    userProfile.grade = $("profile-grade")?.value || "";
    userProfile.school =
      $("profile-school")?.value.trim() || "";
    userProfile.year =
      $("profile-year")?.value.trim() || "";
  }

  setText(
    "welcome-heading",
    "Welcome to PELDRA, " + firstName(name) + "!"
  );

  setText(
    "profile-message",
    "Your changes are updated in this preview."
  );
});

/* ========================================
   DARK MODE
   ======================================== */

const darkModeToggle = $("dark-mode-toggle");

darkModeToggle?.addEventListener("change", function() {
  document.body.classList.toggle(
    "dark-mode",
    this.checked
  );
});

/* ========================================
   SMART NAVIGATION
   ======================================== */

let lastScrollPosition = window.scrollY;

window.addEventListener("scroll", () => {
  if (dashboard?.classList.contains("hidden")) return;

  const current = window.scrollY;
  const difference = current - lastScrollPosition;
  const nav = $("top-navigation");

  if (!nav) return;

  if (current < 5 || difference < 0) {
    nav.classList.remove("nav-hidden");
  } else if (difference > 0) {
    nav.classList.add("nav-hidden");
  }

  lastScrollPosition = current;
}, { passive: true });

/* ========================================
   PUBLIC APPLICATION API
   ======================================== */

window.PELDRA = {
  getProfile() {
    return { ...userProfile };
  },

  openPage,

  getEducationOptions() {
    return { ...educationOptions };
  }
};

/* ========================================
   INITIALIZATION
   ======================================== */

console.log(
  "PELDRA application core initialized."
);
