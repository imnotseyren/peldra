
// ========================================
// PELDRA — REGISTRATION & DASHBOARD
// ========================================

// MAIN ELEMENTS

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

const learningError = document.getElementById("learning-error");

const profilePage = document.getElementById("profile-page");
const homePage = document.getElementById("home-page");

const topNavigation = document.getElementById("top-navigation");

// TEMPORARY PROTOTYPE ACCOUNT DATA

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

// EDUCATION LEVEL OPTIONS

const educationOptions = {
    "Early Childhood Education": [
        "Nursery",
        "Pre-Kindergarten",
        "Kindergarten"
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
    ]
};

// ACADEMIC PERIOD OPTIONS

const periodOptions = {
    "Semester": ["Semester 1", "Semester 2", "Summer"],
    "Trimester": ["Trimester 1", "Trimester 2", "Trimester 3"],
    "Quarter": ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"],
    "Term": ["Term 1", "Term 2", "Term 3", "Other"],
    "Annual": ["Full academic year"]
};

// ========================================
// REGISTRATION — STEP 1
// ========================================

accountForm.addEventListener("submit", function(event) {
    event.preventDefault();

    passwordError.textContent = "";

    if (passwordInput.value.length < 8) {
        passwordError.textContent =
            "Your password must have at least 8 characters.";
        passwordInput.focus();
        return;
    }

    if (passwordInput.value !== confirmPassword.value) {
        passwordError.textContent =
            "Your passwords do not match.";
        confirmPassword.focus();
        return;
    }

    userProfile.name =
        document.getElementById("full-name").value.trim();

    userProfile.email =
        document.getElementById("email").value.trim();

    accountForm.classList.add("hidden");
    learningForm.classList.remove("hidden");

    progressFill.style.width = "100%";
    stepLabel.textContent = "STEP 2 OF 2 — LEARNING PROFILE";

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========================================
// BACK BUTTON
// ========================================

document.getElementById("back-button")
    .addEventListener("click", function() {

        learningForm.classList.add("hidden");
        accountForm.classList.remove("hidden");

        progressFill.style.width = "50%";
        stepLabel.textContent = "STEP 1 OF 2 — ACCOUNT";

        learningError.textContent = "";

        window.scrollTo({ top: 0, behavior: "smooth" });
    });

// ========================================
// DYNAMIC EDUCATION LEVELS
// ========================================

function fillGradeOptions(selectElement, level, selectedValue = "") {
    selectElement.innerHTML =
        '<option value="">Select your level</option>';

    const options = educationOptions[level] || [];

    options.forEach(function(option) {
        const newOption = document.createElement("option");

        newOption.value = option;
        newOption.textContent = option;

        if (option === selectedValue) {
            newOption.selected = true;
        }

        selectElement.appendChild(newOption);
    });
}

educationLevel.addEventListener("change", function() {
    const selectedLevel = educationLevel.value;

    gradeLevel.innerHTML =
        '<option value="">Select your level</option>';

    if (selectedLevel === "Independent Learner") {
        gradeGroup.classList.add("hidden");
        schoolGroup.classList.add("hidden");
        academicSettings.classList.add("hidden");

        gradeLevel.required = false;
        calendar.required = false;
        document.getElementById("academic-year").required = false;
        document.getElementById("academic-period").required = false;

        learningError.textContent = "";
        return;
    }

    gradeGroup.classList.remove("hidden");
    schoolGroup.classList.remove("hidden");
    academicSettings.classList.remove("hidden");

    gradeLevel.required = true;
    calendar.required = true;
    document.getElementById("academic-year").required = true;

    fillGradeOptions(gradeLevel, selectedLevel);

    updateAcademicPeriod();
});

// ========================================
// ACADEMIC PERIOD
// ========================================

function fillPeriodOptions(selectElement, selectedCalendar, selectedValue = "") {
    selectElement.innerHTML =
        '<option value="">Select academic period</option>';

    const options = periodOptions[selectedCalendar] || [];

    options.forEach(function(option) {
        const newOption = document.createElement("option");

        newOption.value = option;
        newOption.textContent = option;

        if (option === selectedValue) {
            newOption.selected = true;
        }

        selectElement.appendChild(newOption);
    });
}

function updateAcademicPeriod() {
    const selectedCalendar = calendar.value;

    academicPeriod.innerHTML =
        '<option value="">Select academic period</option>';

    if (!selectedCalendar || selectedCalendar === "Flexible") {
        periodGroup.classList.add("hidden");
        academicPeriod.required = false;
        return;
    }

    periodGroup.classList.remove("hidden");
    academicPeriod.required = true;

    fillPeriodOptions(academicPeriod, selectedCalendar);
}

calendar.addEventListener("change", updateAcademicPeriod);

// ========================================
// COMPLETE REGISTRATION
// ========================================

learningForm.addEventListener("submit", function(event) {
    event.preventDefault();

    learningError.textContent = "";

    const selectedEducation = educationLevel.value;

    if (!selectedEducation) {
        learningError.textContent =
            "Please select your education level.";
        return;
    }

    userProfile.education = selectedEducation;

    if (selectedEducation === "Independent Learner") {
        userProfile.grade = "";
        userProfile.school = "";
        userProfile.calendar = "";
        userProfile.period = "";
        userProfile.year = "";
    } else {
        if (!gradeLevel.value) {
            learningError.textContent =
                "Please select your grade, year, or program.";
            return;
        }

        if (!calendar.value || !document.getElementById("academic-year").value.trim()) {
            learningError.textContent =
                "Please complete your academic information.";
            return;
        }

        if (calendar.value !== "Flexible" && !academicPeriod.value) {
            learningError.textContent =
                "Please select your academic period.";
            return;
        }

        userProfile.grade = gradeLevel.value;

        userProfile.school =
            document.getElementById("school").value.trim();

        userProfile.calendar = calendar.value;
        userProfile.period = academicPeriod.value;

        userProfile.year =
            document.getElementById("academic-year").value.trim();
    }

    showDashboard();
});

// ========================================
// SHOW DASHBOARD
// ========================================

function showDashboard() {
    registration.classList.add("hidden");
    dashboard.classList.remove("hidden");

    document.getElementById("welcome-heading").textContent =
        "Welcome to PELDRA, " +
        userProfile.name.split(/\s+/)[0] + "!";

    loadProfileFields();

    openDashboardSection("Home");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ========================================
// DASHBOARD NAVIGATION
// ========================================

function openDashboardSection(section) {
    const isProfile = section === "Profile";

    homePage.classList.toggle("hidden", isProfile);
    profilePage.classList.toggle("hidden", !isProfile);

    document.querySelectorAll(".nav-item").forEach(function(item) {
        item.classList.toggle(
            "active",
            item.dataset.section === section
        );
    });

    // Always reveal navigation after changing sections.
    topNavigation.classList.remove("nav-hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(function(button) {
    button.addEventListener("click", function() {
        const section = button.dataset.section;

        if (section === "Home" || section === "Profile") {
            openDashboardSection(section);
        } else {
            alert(
                section +
                " will be developed in the next stage of PELDRA."
            );
        }
    });
});

// ========================================
// SMART NAVIGATION — SCROLL DIRECTION
// ========================================

let lastScrollPosition = window.scrollY;

window.addEventListener("scroll", function() {
    if (dashboard.classList.contains("hidden")) {
        return;
    }

    const currentScrollPosition = window.scrollY;
    const scrollDifference = currentScrollPosition - lastScrollPosition;

    // Keep navigation visible at the very top.
    if (currentScrollPosition <= 5) {
        topNavigation.classList.remove("nav-hidden");
    }
    // Scrolling down hides navigation.
    else if (scrollDifference > 0) {
        topNavigation.classList.add("nav-hidden");
    }
    // Scrolling up reveals navigation immediately.
    else if (scrollDifference < 0) {
        topNavigation.classList.remove("nav-hidden");
    }

    lastScrollPosition = currentScrollPosition;
}, { passive: true });

// PROFILE SHORTCUT

document.getElementById("profile-shortcut")
    .addEventListener("click", function() {
        openDashboardSection("Profile");
    });

// ========================================
// LOAD PROFILE INFORMATION
// ========================================

function loadProfileFields() {
    document.getElementById("profile-name").value =
        userProfile.name;

    document.getElementById("profile-email").value =
        userProfile.email;

    const profileEducation =
        document.getElementById("profile-education");

    profileEducation.value = userProfile.education;

    const profileGrade =
        document.getElementById("profile-grade");

    if (userProfile.education === "Independent Learner") {
        profileGrade.innerHTML =
            '<option value="">Not applicable</option>';
    } else {
        fillGradeOptions(
            profileGrade,
            userProfile.education,
            userProfile.grade
        );
    }

    document.getElementById("profile-school").value =
        userProfile.school;

    document.getElementById("profile-calendar").value =
        userProfile.calendar;

    updateProfilePeriod(userProfile.period);

    document.getElementById("profile-year").value =
        userProfile.year;

    updateProfileEducationFields();
}

// ========================================
// PROFILE EDUCATION OPTIONS
// ========================================

function updateProfileEducationFields() {
    const selectedEducation =
        document.getElementById("profile-education").value;

    const profileGrade =
        document.getElementById("profile-grade");

    if (selectedEducation === "Independent Learner") {
        profileGrade.innerHTML =
            '<option value="">Not applicable</option>';

        profileGrade.disabled = true;
        document.getElementById("profile-school").disabled = true;
        document.getElementById("profile-calendar").disabled = true;
        document.getElementById("profile-period").disabled = true;
        document.getElementById("profile-year").disabled = true;
    } else {
        const previousGrade = profileGrade.value;

        profileGrade.disabled = false;
        document.getElementById("profile-school").disabled = false;
        document.getElementById("profile-calendar").disabled = false;
        document.getElementById("profile-period").disabled = false;
        document.getElementById("profile-year").disabled = false;

        fillGradeOptions(
            profileGrade,
            selectedEducation,
            previousGrade
        );
    }

    updateProfilePeriod();
}

document.getElementById("profile-education")
    .addEventListener("change", updateProfileEducationFields);

// ========================================
// PROFILE ACADEMIC PERIOD
// ========================================

function updateProfilePeriod(selectedValue = "") {
    const selectedCalendar =
        document.getElementById("profile-calendar").value;

    const profilePeriod =
        document.getElementById("profile-period");

    const profilePeriodGroup =
        document.getElementById("profile-period-group");

    profilePeriod.innerHTML =
        '<option value="">Select academic period</option>';

    if (!selectedCalendar || selectedCalendar === "Flexible") {
        profilePeriodGroup.classList.add("hidden");
        profilePeriod.required = false;
        return;
    }

    profilePeriodGroup.classList.remove("hidden");
    profilePeriod.required = true;

    fillPeriodOptions(
        profilePeriod,
        selectedCalendar,
        selectedValue
    );
}

document.getElementById("profile-calendar")
    .addEventListener("change", function() {
        updateProfilePeriod();
    });

// ========================================
// SAVE PROFILE
// ========================================

document.getElementById("save-profile")
    .addEventListener("click", function() {

        const name =
            document.getElementById("profile-name").value.trim();

        const education =
            document.getElementById("profile-education").value;

        const message =
            document.getElementById("profile-message");

        if (!name) {
            message.textContent = "Please enter your name.";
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
            const grade =
                document.getElementById("profile-grade").value;

            const selectedCalendar =
                document.getElementById("profile-calendar").value;

            const selectedYear =
                document.getElementById("profile-year").value.trim();

            const selectedPeriod =
                document.getElementById("profile-period").value;

            if (!grade) {
                message.textContent =
                    "Please select your grade, year, or program.";
                return;
            }

            if (!selectedCalendar || !selectedYear) {
                message.textContent =
                    "Please complete your academic information.";
                return;
            }

            if (selectedCalendar !== "Flexible" && !selectedPeriod) {
                message.textContent =
                    "Please select your academic period.";
                return;
            }

            userProfile.grade = grade;

            userProfile.school =
                document.getElementById("profile-school").value.trim();

            userProfile.calendar = selectedCalendar;
            userProfile.period = selectedPeriod;
            userProfile.year = selectedYear;
        }

        document.getElementById("welcome-heading").textContent =
            "Welcome to PELDRA, " +
            userProfile.name.split(/\s+/)[0] + "!";

        message.textContent =
            "Your changes are updated in this preview.";
    });

// ========================================
// DARK MODE
// ========================================

document.getElementById("dark-mode-toggle")
    .addEventListener("change", function() {
        document.body.classList.toggle(
            "dark-mode",
            this.checked
        );
    });

// ========================================
// GOOGLE SIGN-IN PLACEHOLDER
// ========================================

document.getElementById("google-button")
    .addEventListener("click", function() {
        alert(
            "Google sign-in will be connected when PELDRA has its authentication system."
        );
    });

// ========================================
// SIGN-IN PLACEHOLDER
// ========================================

document.getElementById("signin-link")
    .addEventListener("click", function(event) {
        event.preventDefault();

        alert(
            "The sign-in system will be added when account authentication is connected."
        );
    });

// ========================================
// PRIVACY & SECURITY PLACEHOLDERS
// ========================================

document.getElementById("privacy-button")
    .addEventListener("click", function() {
        alert(
            "Privacy settings will be developed in a future update."
        );
    });

document.getElementById("password-button")
    .addEventListener("click", function() {
        alert(
            "Password and security settings will be developed in a future update."
        );
    });

// ========================================
// DASHBOARD CARD PLACEHOLDERS
// ========================================

document.querySelectorAll(".dashboard-card")
    .forEach(function(card) {
        card.addEventListener("click", function() {
            alert(
                card.dataset.section +
                " will be developed in the next stage of PELDRA."
            );
        });
    });
