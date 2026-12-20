
/* ========================================
   PELDRA — COMPLETE APPLICATION
   Registration + Dashboard + Learning Center
   ======================================== */

const $ = id => document.getElementById(id);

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

/* ========================================
   REGISTRATION — STEP 1
   ======================================== */

accountForm.addEventListener("submit", event => {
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

/* BACK BUTTON */

$("back-button").addEventListener("click", () => {
  learningForm.classList.add("hidden");
  accountForm.classList.remove("hidden");

  $("progress-fill").style.width = "50%";
  $("step-label").textContent = "STEP 1 OF 2 — ACCOUNT";
  $("learning-error").textContent = "";

  window.scrollTo(0, 0);
});

/* ========================================
   DYNAMIC EDUCATION FIELDS
   ======================================== */

function fillOptions(select, options, placeholder) {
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

educationLevel.addEventListener("change", () => {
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

  fillOptions(
    academicPeriod,
    periodOptions[selectedCalendar] || [],
    "Select academic period"
  );

  const flexible =
    !selectedCalendar || selectedCalendar === "Flexible";

  $("period-group").classList.toggle("hidden", flexible);
  academicPeriod.required = !flexible;
}

calendar.addEventListener("change", updateAcademicPeriod);

/* ========================================
   COMPLETE REGISTRATION
   ======================================== */

learningForm.addEventListener("submit", event => {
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

    if (
      calendar.value !== "Flexible" &&
      !academicPeriod.value
    ) {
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

/* ========================================
   DASHBOARD
   ======================================== */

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
    $(id).classList.add("hidden");
  });

  if (!pages[name]) return;

  $(pages[name]).classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.open === name
    );
  });

  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.open);
  });
});

/* ========================================
   001 — LEARNING CENTER
   SUBJECT LIBRARY
   ======================================== */

const subjectData = [
  {
    name: "Mathematics",
    icon: "∑",
    description: "Numbers, patterns, equations, and problem-solving.",
    topics: [
      "Arithmetic",
      "Algebra",
      "Geometry",
      "Trigonometry",
      "Calculus",
      "Statistics",
      "Probability"
    ]
  },
  {
    name: "Science",
    icon: "⚛",
    description: "Explore the natural world and how it works.",
    topics: [
      "Biology",
      "Chemistry",
      "Physics",
      "Earth Science",
      "Astronomy",
      "Environmental Science"
    ]
  },
  {
    name: "Humanities",
    icon: "⌂",
    description: "Understand human history, ideas, and cultures.",
    topics: [
      "History",
      "Geography",
      "Philosophy",
      "Ethics",
      "Culture",
      "Religious Studies"
    ]
  },
  {
    name: "Languages & Literature",
    icon: "文",
    description: "Develop communication and language skills.",
    topics: [
      "English",
      "Filipino",
      "Spanish",
      "Mandarin",
      "Grammar",
      "Linguistics",
      "Literature",
      "Writing"
    ]
  },
  {
    name: "Arts & Culture",
    icon: "◇",
    description: "Discover creativity and cultural expression.",
    topics: [
      "Visual Arts",
      "Music",
      "Dance",
      "Theater",
      "Film",
      "Photography",
      "Art History"
    ]
  },
  {
    name: "Technology & Computing",
    icon: "⌘",
    description: "Explore computing and digital innovation.",
    topics: [
      "Computer Science",
      "Programming",
      "Artificial Intelligence",
      "Cybersecurity",
      "Robotics",
      "Information Technology"
    ]
  },
  {
    name: "Engineering & Applied Sciences",
    icon: "⚙",
    description: "Apply science and mathematics to real problems.",
    topics: [
      "Civil Engineering",
      "Mechanical Engineering",
      "Electrical Engineering",
      "Aerospace Engineering",
      "Electronics",
      "Materials Engineering"
    ]
  },
  {
    name: "Social Sciences",
    icon: "◎",
    description: "Study people, societies, and relationships.",
    topics: [
      "Psychology",
      "Sociology",
      "Anthropology",
      "Political Science",
      "International Relations"
    ]
  },
  {
    name: "Business & Economics",
    icon: "¤",
    description: "Understand business, money, and economies.",
    topics: [
      "Economics",
      "Accounting",
      "Finance",
      "Entrepreneurship",
      "Management",
      "Marketing"
    ]
  },
  {
    name: "Health & Physical Education",
    icon: "✚",
    description: "Learn about health, wellbeing, and movement.",
    topics: [
      "Medicine",
      "Anatomy",
      "Nutrition",
      "Public Health",
      "Sports",
      "Physical Education"
    ]
  },
  {
    name: "Agriculture & Environment",
    icon: "♧",
    description: "Explore natural resources and sustainability.",
    topics: [
      "Agriculture",
      "Farming",
      "Forestry",
      "Ecology",
      "Sustainability",
      "Natural Resources"
    ]
  },
  {
    name: "Technical & Vocational Studies",
    icon: "⚒",
    description: "Develop practical and professional skills.",
    topics: [
      "Automotive",
      "Plumbing",
      "Woodworking",
      "Hospitality",
      "Construction",
      "Skilled Trades"
    ]
  }
];

/* LEARNING CENTER ELEMENTS */

const subjectGrid = document.querySelector(".subject-grid");
const learningSearch = document.querySelector(
  "#page-learning .search-box input"
);

const learningHeading = document.querySelector(
  "#page-learning .section-heading h2"
);

const learningDescription = document.querySelector(
  "#page-learning .section-heading p"
);

let currentSubject = null;

/* DISPLAY SUBJECTS */

function renderSubjects() {
  if (!subjectGrid) return;

  currentSubject = null;

  learningHeading.textContent = "Explore Subjects";
  learningDescription.textContent =
    "Choose a subject to get started.";

  subjectGrid.innerHTML = "";

  subjectData.forEach(subject => {
    const card = document.createElement("button");

    card.className = "subject-card";

    card.innerHTML = `
      <span class="subject-icon">${subject.icon}</span>
      <h3>${subject.name}</h3>
      <p>${subject.description}</p>
      <span>Explore subject →</span>
    `;

    card.addEventListener("click", () => {
      renderTopics(subject);
    });

    subjectGrid.appendChild(card);
  });
}

/* DISPLAY TOPICS */

function renderTopics(subject) {
  currentSubject = subject;

  learningHeading.textContent = subject.name;
  learningDescription.textContent =
    "Explore the topics available in this subject.";

  subjectGrid.innerHTML = "";

  subject.topics.forEach(topic => {
    const card = document.createElement("button");

    card.className = "subject-card";

    card.innerHTML = `
      <span class="subject-icon">${subject.icon}</span>
      <h3>${topic}</h3>
      <p>Explore lessons, concepts, and learning materials.</p>
      <span>Explore topic →</span>
    `;

    card.addEventListener("click", () => {
      renderTopicLessons(subject, topic);
    });

    subjectGrid.appendChild(card);
  });

  addBackButton("All subjects", renderSubjects);
}

/* TOPIC LESSONS */

function renderTopicLessons(subject, topic) {
  learningHeading.textContent = topic;
  learningDescription.textContent =
    "Choose a lesson to begin exploring.";

  subjectGrid.innerHTML = "";

  const lessonTitles = [
    "Introduction to " + topic,
    "Key Concepts and Definitions",
    "Examples and Applications",
    "Practice and Review"
  ];

  lessonTitles.forEach((title, index) => {
    const card = document.createElement("button");

    card.className = "subject-card";

    card.innerHTML = `
      <span class="subject-icon">${index + 1}</span>
      <h3>${title}</h3>
      <p>Explore this lesson and build your understanding.</p>
      <span>Open lesson →</span>
    `;

    card.addEventListener("click", () => {
      renderLesson(subject, topic, title);
    });

    subjectGrid.appendChild(card);
  });

  addBackButton("Back to " + subject.name, () => {
    renderTopics(subject);
  });
}

/* LESSON VIEW */

function renderLesson(subject, topic, title) {
  learningHeading.textContent = title;
  learningDescription.textContent =
    subject.name + " / " + topic;

  subjectGrid.innerHTML = `
    <article class="material-card">
      <span class="material-type">LESSON</span>
      <h3>${title}</h3>
      <p>
        This is the lesson page structure for PELDRA.
        Verified educational content will be added here.
      </p>
      <p>
        Each published lesson will contain an introduction,
        explanations, examples, activities, key terms,
        and reliable references.
      </p>
      <div class="material-meta">
        <span>Content preview</span>
      </div>
    </article>
  `;

  addBackButton("Back to " + topic, () => {
    renderTopicLessons(subject, topic);
  });
}

/* BACK BUTTON FOR LEARNING CENTER */

function addBackButton(label, callback) {
  const back = document.createElement("button");

  back.className = "outline-button";
  back.textContent = "← " + label;

  back.addEventListener("click", callback);

  subjectGrid.appendChild(back);
}

/* GLOBAL SEARCH */

function searchLearningCenter(query) {
  const term = query.trim().toLowerCase();

  if (!term) {
    renderSubjects();
    return;
  }

  currentSubject = null;

  learningHeading.textContent = "Search Results";
  learningDescription.textContent =
    "Results across all PELDRA subjects.";

  subjectGrid.innerHTML = "";

  const results = [];

  subjectData.forEach(subject => {
    if (subject.name.toLowerCase().includes(term)) {
      results.push({
        subject,
        title: subject.name,
        type: "Subject"
      });
    }

    subject.topics.forEach(topic => {
      if (topic.toLowerCase().includes(term)) {
        results.push({
          subject,
          title: topic,
          type: "Topic"
        });
      }
    });
  });

  if (results.length === 0) {
    subjectGrid.innerHTML = `
      <div class="empty-panel">
        <h3>No results found</h3>
        <p>Try another subject or topic name.</p>
      </div>
    `;
    return;
  }

  results.forEach(result => {
    const card = document.createElement("button");

    card.className = "subject-card";

    card.innerHTML = `
      <span class="subject-icon">${result.subject.icon}</span>
      <h3>${result.title}</h3>
      <p>${result.type} · ${result.subject.name}</p>
      <span>Open result →</span>
    `;

    card.addEventListener("click", () => {
      if (result.type === "Subject") {
        renderTopics(result.subject);
      } else {
        renderTopicLessons(result.subject, result.title);
      }
    });

    subjectGrid.appendChild(card);
  });
}

if (learningSearch) {
  learningSearch.addEventListener("input", () => {
    searchLearningCenter(learningSearch.value);
  });
}

/* INITIALIZE LEARNING CENTER */

renderSubjects();

/* ========================================
   PROFILE
   ======================================== */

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

$("save-profile").addEventListener("click", () => {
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

$("profile-education").addEventListener("change", function() {
  const independent =
    this.value === "Independent Learner";

  fillOptions(
    $("profile-grade"),
    educationOptions[this.value] || [],
    independent ? "Not applicable" : "Select your level"
  );

  $("profile-grade").disabled = independent;
  $("profile-school").disabled = independent;
  $("profile-year").disabled = independent;
});

/* ========================================
   DARK MODE
   ======================================== */

$("dark-mode-toggle").addEventListener("change", function() {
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

/* ========================================
   INITIALIZATION
   ======================================== */

console.log(
  "PELDRA loaded successfully. " +
  "Registration, dashboard, and Learning Center initialized."
);
