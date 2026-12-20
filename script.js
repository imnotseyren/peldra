
const accountForm = document.getElementById("account-form");
const profileForm = document.getElementById("profile-form");

const stageOne = document.getElementById("stage-one");
const stageTwo = document.getElementById("stage-two");

const progressOne = document.getElementById("progress-one");
const progressTwo = document.getElementById("progress-two");

const backButton = document.getElementById("back-button");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

const educationLevel = document.getElementById("education-level");
const gradeLevel = document.getElementById("grade-level");
const calendar = document.getElementById("calendar");
const academicPeriod = document.getElementById("academic-period");
const academicYear = document.getElementById("academic-year");

const academicFields = document.getElementById("academic-fields");
const periodContainer = document.getElementById("period-container");
const independentMessage = document.getElementById("independent-message");

// EDUCATION LEVEL OPTIONS

const levels = {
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
        "Master's Degree",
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

const periods = {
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
        "Full Academic Year"
    ]
};

// STAGE 1: ACCOUNT FORM

accountForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!accountForm.reportValidity()) {
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert("Your passwords do not match.");
        return;
    }

    stageOne.classList.add("hidden");
    stageTwo.classList.remove("hidden");

    progressOne.classList.remove("active");
    progressTwo.classList.add("active");

    window.scrollTo(0, 0);
});

// BACK BUTTON

backButton.addEventListener("click", function() {
    stageTwo.classList.add("hidden");
    stageOne.classList.remove("hidden");

    progressTwo.classList.remove("active");
    progressOne.classList.add("active");

    window.scrollTo(0, 0);
});

// UPDATE EDUCATION LEVEL

educationLevel.addEventListener("change", function() {
    const selectedLevel = educationLevel.value;

    gradeLevel.innerHTML =
        '<option value="">Select your level</option>';

    calendar.value = "";
    academicPeriod.innerHTML =
        '<option value="">Select period</option>';

    academicYear.value = "";

    periodContainer.classList.add("hidden");

    const isIndependent =
        selectedLevel === "Independent Learner";

    academicFields.classList.toggle("hidden", isIndependent);
    independentMessage.classList.toggle("hidden", !isIndependent);

    if (isIndependent) {
        gradeLevel.required = false;
        calendar.required = false;
        academicPeriod.required = false;
        academicYear.required = false;
        return;
    }

    gradeLevel.required = true;
    calendar.required = true;
    academicYear.required = true;

    const options = levels[selectedLevel] || [];

    options.forEach(function(level) {
        const option = document.createElement("option");
        option.value = level;
        option.textContent = level;
        gradeLevel.appendChild(option);
    });
});

// UPDATE ACADEMIC CALENDAR

calendar.addEventListener("change", function() {
    const selectedCalendar = calendar.value;

    academicPeriod.innerHTML =
        '<option value="">Select period</option>';

    const hasFixedPeriod =
        selectedCalendar !== "" &&
        selectedCalendar !== "Flexible / No fixed calendar";

    periodContainer.classList.toggle("hidden", !hasFixedPeriod);

    academicPeriod.required = hasFixedPeriod;

    if (!hasFixedPeriod) {
        return;
    }

    const options = periods[selectedCalendar] || [];

    options.forEach(function(period) {
        const option = document.createElement("option");
        option.value = period;
        option.textContent = period;
        academicPeriod.appendChild(option);
    });
});

// STAGE 2: COMPLETE REGISTRATION

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!profileForm.reportValidity()) {
        return;
    }

    const selectedLevel = educationLevel.value;

    if (!selectedLevel) {
        alert("Please select your education level.");
        return;
    }

    if (selectedLevel !== "Independent Learner") {
        if (!gradeLevel.value || !calendar.value || !academicYear.value) {
            alert("Please complete your learning profile.");
            return;
        }

        if (
            calendar.value !== "Flexible / No fixed calendar" &&
            !academicPeriod.value
        ) {
            alert("Please select your academic period.");
            return;
        }
    }

    alert(
        "Registration prototype completed!\n\n" +
        "Your information has not been saved to a database yet."
    );

    console.log("Registration prototype completed.");
});
