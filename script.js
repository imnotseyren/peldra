
/* ========================================
   PELDRA — GUI PROTOTYPE
   Registration + Dashboard + 001–004
   ======================================== */

const $ = (id) => document.getElementById(id);

const registration = $("registration");
const dashboard = $("dashboard");

const accountForm = $("account-form");
const learningForm = $("learning-form");

const educationLevel = $("education-level");
const gradeLevel = $("grade-level");
const calendar = $("calendar");
const academicPeriod = $("academic-period");

let userProfile = {
  name: "",
  email: "",
  education: "",
  grade: "",
  school: "",
  calendar: "",
  period: "",
  year: ""
};

/* EDUCATION OPTIONS */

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
    "Diploma Program", "Other"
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
  ]
};

const periodOptions = {
  Semester: ["Semester 1", "Semester 2", "Summer"],
  Trimester: ["Trimester 1", "Trimester 2", "Trimester 3"],
  Quarter: ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"],
  Term: ["Term 1", "Term 2", "Term 3", "Other"],
  Annual: ["Full academic year"]
};

/* REGISTRATION — STEP 1 */

accountForm.addEventListener("submit", function(event) {
  event.preventDefault();

  $("password-error").textContent = "";

  if ($("password").value.length < 8) {
    $("password-error").textContent =
      "Your password must have at least 8 characters.";
    return;
  }

  if ($("password").value !== $("confirm-password").value) {
    $("password-error").textContent =
      "Your passwords do not match.";
    return;
  }

  userProfile.name = $("full-name").value.trim();
  userProfile.email = $("email").value.trim();

  accountForm.classList.add("hidden");
  learningForm.classList.remove("hidden");

  $("progress-fill").style.width = "100%";
  $("step-label").textContent =
    "STEP 2 OF 2 — LEARNING PROFILE";

  window.scrollTo(0, 0);
});

/* REGISTRATION — BACK */

$("back-button").addEventListener("click", function() {
  learningForm.classList.add("hidden");
  accountForm.classList.remove("hidden");

  $("progress-fill").style.width = "50%";
  $("step-label").textContent = "STEP 1 OF 2 — ACCOUNT";
  $("learning-error").textContent = "";

  window.scrollTo(0, 0);
});

/* DYNAMIC EDUCATION FIELDS */

function fillOptions(select, options, placeholder) {
  select.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = placeholder;
  select.appendChild(first);

  options.forEach(function(value) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

educationLevel.addEventListener("change", function() {
  const level = educationLevel.value;

  fillOptions(
    gradeLevel,
    educationOptions[level] || [],
    "Select your level"
  );

  const independent = level === "Independent Learner";

  $("grade-group").classList.toggle("hidden", independent);
  $("school-group").classList.toggle("hidden", independent);
  $("academic-settings").classList.toggle("hidden", independent);

  gradeLevel.required = !independent;
  calendar.required = !independent;
  $("academic-year").required = !independent;

  if (independent) {
    $("period-group").classList.add("hidden");
    academicPeriod.required = false;
  } else {
    updateAcademicPeriod();
  }
});

/* ACADEMIC PERIOD */

function updateAcademicPeriod() {
  const selectedCalendar = calendar.value;
  const options = periodOptions[selectedCalendar] || [];

  fillOptions(
    academicPeriod,
    options,
    "Select academic period"
  );

  const flexible =
    !selectedCalendar || selectedCalendar === "Flexible";

  $("period-group").classList.toggle("hidden", flexible);
  academicPeriod.required = !flexible;
}

calendar.addEventListener("change", updateAcademicPeriod);

/* COMPLETE REGISTRATION */

learningForm.addEventListener("submit", function(event) {
  event.preventDefault();

  $("learning-error").textContent = "";

  const education = educationLevel.value;

  if (!education) {
    $("learning-error").textContent =
      "Please select your education level.";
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
    if (!gradeLevel.value) {
      $("learning-error").textContent =
        "Please select your grade, year, or program.";
      return;
    }

    if (!calendar.value || !$("academic-year").value.trim()) {
      $("learning-error").textContent =
        "Please complete your academic information.";
      return;
    }

    if (calendar.value !== "Flexible" && !academicPeriod.value) {
      $("learning-error").textContent =
        "Please select your academic period.";
      return;
    }

    userProfile.grade = gradeLevel.value;
    userProfile.school = $("school").value.trim();
    userProfile.calendar = calendar.value;
    userProfile.period = academicPeriod.value;
    userProfile.year = $("academic-year").value.trim();
  }

  showDashboard();
});

/* SHOW DASHBOARD */

function showDashboard() {
  registration.classList.add("hidden");
  dashboard.classList.remove("hidden");

  $("welcome-heading").textContent =
    "Welcome to PELDRA, " +
    userProfile.name.split(/\s+/)[0] + "!";

  loadProfile();
  openPage("Home");

  window.scrollTo(0, 0);
}

/* PAGE NAVIGATION */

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
  Object.values(pages).forEach(function(id) {
    $(id).classList.add("hidden");
  });

  const target = pages[name];

  if (!target) return;

  $(target).classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach(function(item) {
    item.classList.toggle(
      "active",
      item.dataset.open === name ||
      (name === "Learning Center" &&
       item.dataset.open === "Learning Center")
    );
  });

  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-open]").forEach(function(button) {
  button.addEventListener("click", function() {
    openPage(button.dataset.open);
  });
});

/* PROFILE */

function loadProfile() {
  $("profile-name").value = userProfile.name;
  $("profile-email").value = userProfile.email;
  $("profile-education").value = userProfile.education;

  $("profile-grade").value = userProfile.grade;
  $("profile-school").value = userProfile.school;
  $("profile-year").value = userProfile.year;

  const independent =
    userProfile.education === "Independent Learner";

  $("profile-grade").disabled = independent;
  $("profile-school").disabled = independent;
}

$("save-profile").addEventListener("click", function() {
  const name = $("profile-name").value.trim();

  if (!name) {
    $("profile-message").textContent =
      "Please enter your name.";
    return;
  }

  userProfile.name = name;
  userProfile.education = $("profile-education").value;

  userProfile.grade = $("profile-grade").value;
  userProfile.school = $("profile-school").value.trim();
  userProfile.year = $("profile-year").value.trim();

  $("welcome-heading").textContent =
    "Welcome to PELDRA, " +
    userProfile.name.split(/\s+/)[0] + "!";

  $("profile-message").textContent =
    "Your changes are updated in this preview.";
});

/* PROFILE EDUCATION CHANGE */

$("profile-education").addEventListener("change", function() {
  const independent =
    this.value === "Independent Learner";

  const options = educationOptions[this.value] || [];

  fillOptions(
    $("profile-grade"),
    options,
    independent ? "Not applicable" : "Select your level"
  );

  $("profile-grade").disabled = independent;
  $("profile-school").disabled = independent;
  $("profile-year").disabled = independent;
});

/* DARK MODE */

$("dark-mode-toggle").addEventListener("change", function() {
  document.body.classList.toggle("dark-mode", this.checked);
});

/* SMART NAVIGATION */

let lastScrollPosition = window.scrollY;

window.addEventListener("scroll", function() {
  if (dashboard.classList.contains("hidden")) return;

  const current = window.scrollY;
  const difference = current - lastScrollPosition;
  const nav = $("top-navigation");

  if (current < 5 || difference < 0) {
    nav.classList.remove("nav-hidden");
  } else if (difference > 0) {
    nav.classList.add("nav-hidden");
  }

  lastScrollPosition = current;
}, { passive: true });

/* VISUAL PROTOTYPE NOTICE */

console.log(
  "PELDRA GUI prototype loaded. " +
  "Sections 001–004 are visual previews. " +
  "SERYEN AI and learning tools are not connected yet."
);
