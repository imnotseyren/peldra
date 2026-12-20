
// PELDRA — REGISTRATION AND DASHBOARD

const registration = document.getElementById("registration");
const dashboard = document.getElementById("dashboard");

const accountForm = document.getElementById("account-form");
const learningForm = document.getElementById("learning-form");

const progressFill = document.getElementById("progress-fill");
const stepLabel = document.getElementById("step-label");

const passwordInput = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const passwordError = document.getElementById("password-error");

const educationLevel = document.getElementById("education-level");
const gradeLevel = document.getElementById("grade-level");

const gradeGroup = document.getElementById("grade-group");
const schoolGroup = document.getElementById("school-group");
const academicSettings = document.getElementById("academic-settings");

const calendar = document.getElementById("calendar");
const periodGroup = document.getElementById("period-group");
const academicPeriod = document.getElementById("academic-period");
const academicYear = document.getElementById("academic-year");

const learningError = document.getElementById("learning-error");

let registeredFirstName = "";

// EDUCATION LEVEL OPTIONS

const educationOptions = {
    "Early Childhood Education": [
        "Nursery",
        "Pre-Kindergarten",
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
        "Training / Certificate Program",
        "Diploma Program",
        "Other"
    ],

    "College / University": [
        "1st Year",
        "2nd Year",
        "3rd Year",
        "4th Year",
        "5th Year or above"
    ],

    "Postgraduate Education": [
        "Master's",
        "Doctorate",
        "Postdoctoral",
        "Other"
    ],

    "Professional Development": [
        "Training",
        "Certification",
        "Other"
    ]
};

// ACADEMIC PERIOD OPTIONS

const periodOptions = {
    "Semester": [
        "Semester 1",
        "Semester 2",
        "Summer"
    ],

    "Trimester": [
        "Trimester 1",
        "Trimester 2",
        "Trimester 3"
    ],

    "Quarter": [
        "Quarter 1",
        "Quarter 2",
        "Quarter 3",
        "Quarter 4"
    ],

    "Term": [
        "Term 1",
        "Term 2",
        "Term 3",
        "Other"
    ],

    "Annual": [
        "Full academic year"
    ]
};

// MOVE TO STEP 2

accountForm.addEventListener("submit", function(event) {
    event.preventDefault();

    passwordError.textContent = "";

    if (passwordInput.value !== confirmPassword.value) {
        passwordError.textContent = "Your passwords do not match.";
        confirmPassword.focus();
        return;
    }

    if (passwordInput.value.length < 8) {
        passwordError.textContent = "Your password must have at least 8 characters.";
        passwordInput.focus();
        return;
    }

    const fullName = document.getElementById("full-name").value.trim();
    registeredFirstName = fullName.split(/\s+/)[0];

    accountForm.classList.add("hidden");
    learningForm.classList.remove("hidden");

    progressFill.style.width = "100%";
    stepLabel.textContent = "STEP 2 OF 2 — LEARNING PROFILE";

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// BACK TO STEP 1

document.getElementById("back-button").addEventListener("click", function() {
    learningForm.classList.add("hidden");
    accountForm.classList.remove("hidden");

    progressFill.style.width = "50%";
    stepLabel.textContent = "STEP 1 OF 2 — ACCOUNT";

    learningError.textContent = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// UPDATE GRADE / PROGRAM OPTIONS

educationLevel.addEventListener("change", function() {
    const selectedLevel = educationLevel.value;

    gradeLevel.innerHTML = '<option value="">Select your level</option>';

    if (selectedLevel === "Independent Learner") {
        gradeGroup.classList.add("hidden");
        schoolGroup.classList.add("hidden");
        academicSettings.classList.add("hidden");

        gradeLevel.required = false;
        calendar.required = false;
        academicYear.required = false;
        academicPeriod.required = false;

        learningError.textContent = "";
        return;
    }

    gradeGroup.classList.remove("hidden");
    schoolGroup.classList.remove("hidden");
    academicSettings.classList.remove("hidden");

    gradeLevel.required = true;
    calendar.required = true;
    academicYear.required = true;

    const options = educationOptions[selectedLevel] || [];

    options.forEach(function(option) {
        const newOption = document.createElement("option");
        newOption.value = option;
        newOption.textContent = option;
        gradeLevel.appendChild(newOption);
    });

    updateAcademicPeriod();
});

// UPDATE ACADEMIC PERIOD

function updateAcademicPeriod() {
    const selectedCalendar = calendar.value;

    academicPeriod.innerHTML = '<option value="">Select academic period</option>';

    if (selectedCalendar === "Flexible" || selectedCalendar === "") {
        periodGroup.classList.add("hidden");
        academicPeriod.required = false;
        return;
    }

    periodGroup.classList.remove("hidden");
    academicPeriod.required = true;

    const options = periodOptions[selectedCalendar] || [];

    options.forEach(function(option) {
        const newOption = document.createElement("option");
        newOption.value = option;
        newOption.textContent = option;
        academicPeriod.appendChild(newOption);
    });
}

calendar.addEventListener("change", updateAcademicPeriod);

// COMPLETE REGISTRATION

learningForm.addEventListener("submit", function(event) {
    event.preventDefault();

    learningError.textContent = "";

    if (!educationLevel.value) {
        learningError.textContent = "Please select your education level.";
        return;
    }

    if (educationLevel.value !== "Independent Learner") {
        if (!gradeLevel.value) {
            learningError.textContent = "Please select your grade, year, or program.";
            return;
        }

        if (!calendar.value || !academicYear.value.trim()) {
            learningError.textContent = "Please complete your academic information.";
            return;
        }

        if (calendar.value !== "Flexible" && !academicPeriod.value) {
            learningError.textContent = "Please select your academic period.";
            return;
        }
    }

    showDashboard();
});

// SHOW DASHBOARD

function showDashboard() {
    registration.classList.add("hidden");
    dashboard.classList.remove("hidden");

    const welcomeHeading = document.getElementById("welcome-heading");

    if (registeredFirstName) {
        welcomeHeading.textContent = "Welcome to PELDRA, " + registeredFirstName + "!";
    } else {
        welcomeHeading.textContent = "Welcome to PELDRA!";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// GOOGLE SIGN-IN PLACEHOLDER

document.getElementById("google-button").addEventListener("click", function() {
    alert("Google sign-in will be connected when PELDRA has its authentication system.");
});

// SIGN-IN PLACEHOLDER

document.getElementById("signin-link").addEventListener("click", function(event) {
    event.preventDefault();
    alert("The sign-in system will be added when account authentication is connected.");
});

// DASHBOARD NAVIGATION PLACEHOLDER

document.querySelectorAll(".nav-item").forEach(function(button) {
    button.addEventListener("click", function() {
        document.querySelectorAll(".nav-item").forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const section = button.dataset.section;

        if (section !== "Home") {
            alert(section + " will be developed in the next stage of PELDRA.");
        }
    });
});

// DASHBOARD CARDS PLACEHOLDER

document.querySelectorAll(".dashboard-card").forEach(function(card) {
    card.addEventListener("click", function() {
        alert(card.dataset.section + " will be developed in the next stage of PELDRA.");
    });
});

// PROFILE SHORTCUT PLACEHOLDER

document.getElementById("profile-shortcut").addEventListener("click", function() {
    alert("Your profile section will be developed in the next stage of PELDRA.");
});
