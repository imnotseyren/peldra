
/* =========================================================
   PELDRA — MODULE 001: LEARNING CENTER
   File: learning-center.js

   Subject → Core Subject → Topic → Individual Lessons
   Floating SERYEN AI interface
   Prototype data is temporary and resets on refresh.
========================================================= */

(() => {
  "use strict";

  /* =======================================================
     1. LEARNING CATALOGUE
  ======================================================= */

  const catalogue = [
    {
      id: "mathematics",
      name: "Mathematics",
      icon: "∑",
      description: "Develop mathematical understanding, reasoning, and problem-solving.",
      cores: [
        {
          id: "algebra",
          name: "Algebra",
          topics: [
            {
              id: "linear-equations",
              name: "Linear Equations",
              description: "Understand and solve equations involving variables.",
              lessons: [
                {
                  title: "Introduction to Linear Equations",
                  objectives: [
                    "Understand what an equation is.",
                    "Identify variables, constants, and coefficients.",
                    "Recognize linear equations."
                  ],
                  introduction: "An equation is a mathematical statement showing that two expressions have equal values.",
                  explanation: "A linear equation is an equation in which the highest power of its variable is 1. It can contain numbers, variables, and mathematical operations. The equal sign shows that both sides have the same value.",
                  examples: [
                    {
                      problem: "x + 3 = 7",
                      solution: "Subtract 3 from both sides: x = 7 − 3.",
                      answer: "x = 4"
                    }
                  ],
                  terms: [
                    ["Equation", "A mathematical statement showing equality."],
                    ["Variable", "A symbol representing an unknown or changing value."],
                    ["Constant", "A fixed numerical value."],
                    ["Coefficient", "A number multiplied by a variable."]
                  ],
                  questions: [
                    {
                      question: "What does the equal sign represent?",
                      choices: [
                        "Both expressions have equal values",
                        "The left side is always larger",
                        "The right side is always larger",
                        "The numbers must be multiplied",
                        "A variable must be zero"
                      ],
                      answer: 0,
                      explanation: "The equal sign indicates that both sides have the same value."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Understanding Variables and Constants",
                  objectives: [
                    "Identify variables in expressions.",
                    "Distinguish variables from constants.",
                    "Recognize coefficients."
                  ],
                  introduction: "Variables and constants are important parts of algebraic expressions.",
                  explanation: "A variable is a letter or symbol representing a value. A constant is a fixed number. In 5x + 8, x is the variable, 5 is its coefficient, and 8 is the constant.",
                  examples: [
                    {
                      problem: "Identify the parts of 7y + 12.",
                      solution: "The variable is y. Its coefficient is 7. The constant is 12.",
                      answer: "Variable: y; coefficient: 7; constant: 12."
                    }
                  ],
                  terms: [
                    ["Variable", "A symbol representing a value."],
                    ["Constant", "A fixed value."],
                    ["Coefficient", "A number multiplying a variable."]
                  ],
                  questions: [
                    {
                      question: "In 9x + 4, what is the coefficient?",
                      choices: ["4", "9", "x", "13", "0"],
                      answer: 1,
                      explanation: "9 is multiplied by x, so 9 is the coefficient."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Properties of Equality",
                  objectives: [
                    "Identify properties of equality.",
                    "Understand why operations must be applied to both sides.",
                    "Use equality properties to solve equations."
                  ],
                  introduction: "Properties of equality help us maintain a balanced equation.",
                  explanation: "Performing the same valid operation on both sides of an equation preserves equality. Important properties include addition, subtraction, multiplication, and division properties of equality.",
                  examples: [
                    {
                      problem: "If x − 5 = 10, solve for x.",
                      solution: "Add 5 to both sides.",
                      answer: "x = 15"
                    }
                  ],
                  terms: [
                    ["Addition Property", "Adding the same value to both sides preserves equality."],
                    ["Subtraction Property", "Subtracting the same value from both sides preserves equality."],
                    ["Multiplication Property", "Multiplying both sides by the same value preserves equality."],
                    ["Division Property", "Dividing both sides by the same nonzero value preserves equality."]
                  ],
                  questions: [
                    {
                      question: "What should you do to both sides of x − 8 = 3?",
                      choices: ["Add 8", "Subtract 8", "Multiply by 8", "Divide by 8", "Add 3"],
                      answer: 0,
                      explanation: "Adding 8 to both sides isolates x."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Solving One-Step Equations",
                  objectives: [
                    "Solve equations requiring one operation.",
                    "Use inverse operations.",
                    "Check solutions by substitution."
                  ],
                  introduction: "A one-step equation can be solved using one inverse operation.",
                  explanation: "Inverse operations undo each other. Addition and subtraction are inverses. Multiplication and division are inverses. Apply the appropriate inverse operation to both sides.",
                  examples: [
                    {
                      problem: "3x = 18",
                      solution: "Divide both sides by 3.",
                      answer: "x = 6"
                    }
                  ],
                  terms: [
                    ["Inverse Operation", "An operation that reverses another operation."],
                    ["Substitution", "Replacing a variable with a known value."]
                  ],
                  questions: [
                    {
                      question: "Solve x + 9 = 14.",
                      choices: ["3", "4", "5", "6", "7"],
                      answer: 2,
                      explanation: "Subtract 9 from both sides. x = 5."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Solving Two-Step Equations",
                  objectives: [
                    "Recognize two-step equations.",
                    "Apply inverse operations in the correct order.",
                    "Verify answers."
                  ],
                  introduction: "Two-step equations require two operations to isolate the variable.",
                  explanation: "Undo addition or subtraction first, then undo multiplication or division. Keep both sides balanced throughout the solution.",
                  examples: [
                    {
                      problem: "2x + 3 = 11",
                      solution: "Subtract 3: 2x = 8. Divide by 2.",
                      answer: "x = 4"
                    }
                  ],
                  terms: [
                    ["Two-step equation", "An equation requiring two inverse operations."],
                    ["Isolate", "To leave a variable alone on one side."]
                  ],
                  questions: [
                    {
                      question: "Solve 3x + 2 = 14.",
                      choices: ["2", "3", "4", "5", "6"],
                      answer: 2,
                      explanation: "Subtract 2 to get 3x = 12. Divide by 3. x = 4."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Solving Multi-Step Equations",
                  objectives: [
                    "Simplify expressions before solving.",
                    "Use the distributive property.",
                    "Solve equations requiring several operations."
                  ],
                  introduction: "Some equations require several steps before the variable can be isolated.",
                  explanation: "Simplify each side by distributing and combining like terms. Then use inverse operations to isolate the variable.",
                  examples: [
                    {
                      problem: "2(x + 3) = 14",
                      solution: "Distribute: 2x + 6 = 14. Subtract 6: 2x = 8. Divide by 2.",
                      answer: "x = 4"
                    }
                  ],
                  terms: [
                    ["Distributive Property", "Multiplying a factor by each term inside parentheses."],
                    ["Like Terms", "Terms with the same variable and exponent."]
                  ],
                  questions: [
                    {
                      question: "What is the first step in solving 3(x + 2) = 15?",
                      choices: ["Divide by 3", "Distribute 3", "Subtract 15", "Add 2", "Square x"],
                      answer: 1,
                      explanation: "Distribute 3 to both terms inside the parentheses."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Equations with Variables on Both Sides",
                  objectives: [
                    "Collect variable terms on one side.",
                    "Collect constants on the other side.",
                    "Solve and verify the equation."
                  ],
                  introduction: "Some equations contain variables on both sides of the equal sign.",
                  explanation: "Use addition or subtraction to collect variable terms on one side. Then simplify and isolate the variable.",
                  examples: [
                    {
                      problem: "3x + 2 = x + 10",
                      solution: "Subtract x: 2x + 2 = 10. Subtract 2: 2x = 8. Divide by 2.",
                      answer: "x = 4"
                    }
                  ],
                  terms: [
                    ["Variable Term", "A term containing a variable."],
                    ["Constant Term", "A term containing only a number."]
                  ],
                  questions: [
                    {
                      question: "Solve 5x = 3x + 8.",
                      choices: ["2", "3", "4", "5", "8"],
                      answer: 2,
                      explanation: "Subtract 3x to get 2x = 8. Divide by 2."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Equations with Fractions and Decimals",
                  objectives: [
                    "Solve equations containing fractions.",
                    "Solve equations containing decimals.",
                    "Use equivalent equations."
                  ],
                  introduction: "Fractions and decimals can make equations look more complicated, but the same equality principles apply.",
                  explanation: "Multiply both sides by a common denominator to remove fractions. For decimals, use inverse operations or multiply by an appropriate power of ten when helpful.",
                  examples: [
                    {
                      problem: "x / 2 = 6",
                      solution: "Multiply both sides by 2.",
                      answer: "x = 12"
                    }
                  ],
                  terms: [
                    ["Common Denominator", "A shared denominator used to combine or compare fractions."],
                    ["Equivalent Equation", "An equation with the same solution as another equation."]
                  ],
                  questions: [
                    {
                      question: "Solve x / 4 = 5.",
                      choices: ["9", "10", "15", "20", "25"],
                      answer: 3,
                      explanation: "Multiply both sides by 4. x = 20."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                },
                {
                  title: "Word Problems Involving Linear Equations",
                  objectives: [
                    "Translate verbal statements into equations.",
                    "Identify unknown quantities.",
                    "Solve and interpret answers."
                  ],
                  introduction: "Word problems use real situations to describe mathematical relationships.",
                  explanation: "Identify what is unknown, assign a variable, translate the information into an equation, solve, and check whether the answer makes sense.",
                  examples: [
                    {
                      problem: "A number increased by 7 is 15. Find the number.",
                      solution: "Let x represent the number. x + 7 = 15. Subtract 7.",
                      answer: "x = 8"
                    }
                  ],
                  terms: [
                    ["Unknown", "A quantity whose value must be found."],
                    ["Mathematical Model", "A mathematical representation of a real situation."]
                  ],
                  questions: [
                    {
                      question: "Which equation represents 'a number decreased by 4 equals 10'?",
                      choices: ["x + 4 = 10", "4x = 10", "x − 4 = 10", "x / 4 = 10", "10 − x = 4"],
                      answer: 2,
                      explanation: "Decreased by 4 means subtract 4 from the number."
                    }
                  ],
                  references: ["OpenStax Algebra and Trigonometry"]
                }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "science",
      name: "Science",
      icon: "⚛",
      description: "Explore the natural world through observation and evidence.",
      cores: [
        {
          id: "physical-science",
          name: "Physical Science",
          topics: [
            {
              id: "matter",
              name: "Matter and Its Properties",
              description: "Study matter, its characteristics, and changes.",
              lessons: [
                {
                  title: "Introduction to Matter",
                  objectives: ["Define matter.", "Identify mass and volume.", "Recognize states of matter."],
                  introduction: "Matter makes up the physical materials around us.",
                  explanation: "Matter is anything that has mass and occupies space. Common states include solid, liquid, and gas.",
                  examples: [{ problem: "Is air matter?", solution: "Air has mass and occupies space.", answer: "Yes." }],
                  terms: [
                    ["Matter", "Anything that has mass and occupies space."],
                    ["Mass", "The amount of matter in an object."],
                    ["Volume", "The amount of space occupied."]
                  ],
                  questions: [{
                    question: "Which property is shared by all matter?",
                    choices: ["Color", "Mass", "Shape", "Smell", "Hardness"],
                    answer: 1,
                    explanation: "All matter has mass and occupies space."
                  }],
                  references: ["OpenStax Chemistry"]
                },
                {
                  title: "States of Matter",
                  objectives: ["Compare solids, liquids, and gases.", "Describe particle movement.", "Identify state changes."],
                  introduction: "Matter exists in different physical states.",
                  explanation: "Solids have a definite shape and volume. Liquids have a definite volume but take the shape of their container. Gases have neither a definite shape nor a definite volume.",
                  examples: [{ problem: "Why does a gas fill its container?", solution: "Its particles move freely and spread out.", answer: "Gas particles spread throughout available space." }],
                  terms: [
                    ["Solid", "Matter with definite shape and volume."],
                    ["Liquid", "Matter with definite volume but no fixed shape."],
                    ["Gas", "Matter with no fixed shape or volume."]
                  ],
                  questions: [{
                    question: "Which state has a definite volume but takes the shape of its container?",
                    choices: ["Solid", "Liquid", "Gas", "Plasma", "None"],
                    answer: 1,
                    explanation: "A liquid keeps its volume but changes shape to fit its container."
                  }],
                  references: ["OpenStax Chemistry"]
                }
              ]
            }
          ]
        },
        {
          id: "earth-science",
          name: "Earth Science",
          topics: [
            {
              id: "plate-tectonics",
              name: "Plate Tectonics",
              description: "Understand Earth's moving lithospheric plates.",
              lessons: [
                {
                  title: "Structure of the Earth",
                  objectives: ["Identify Earth's major layers.", "Describe their characteristics."],
                  introduction: "Earth has several layers with different compositions and physical properties.",
                  explanation: "Earth's major layers are the crust, mantle, outer core, and inner core. The crust is the thin outer layer. The mantle lies beneath it. The core is mainly metallic and is divided into outer and inner parts.",
                  examples: [{ problem: "Which layer is Earth's outermost solid layer?", solution: "The crust is the outermost solid layer.", answer: "Crust" }],
                  terms: [
                    ["Crust", "Earth's outermost solid layer."],
                    ["Mantle", "A thick layer beneath the crust."],
                    ["Outer Core", "A liquid metallic layer."],
                    ["Inner Core", "A solid metallic central layer."]
                  ],
                  questions: [{
                    question: "Which layer is located directly beneath the crust?",
                    choices: ["Inner core", "Outer core", "Mantle", "Atmosphere", "Hydrosphere"],
                    answer: 2,
                    explanation: "The mantle lies directly beneath Earth's crust."
                  }],
                  references: ["USGS — Earthquake and plate tectonics resources"]
                },
                {
                  title: "Types of Plate Boundaries",
                  objectives: ["Identify three main plate boundary types.", "Compare plate movement."],
                  introduction: "Tectonic plates interact at their boundaries.",
                  explanation: "Divergent boundaries occur when plates move apart. Convergent boundaries occur when plates move toward each other. Transform boundaries occur when plates slide past one another.",
                  examples: [{ problem: "What boundary occurs when two plates move away from each other?", solution: "This is a divergent boundary.", answer: "Divergent boundary" }],
                  terms: [
                    ["Divergent", "A boundary where plates move apart."],
                    ["Convergent", "A boundary where plates move toward one another."],
                    ["Transform", "A boundary where plates slide past one another."]
                  ],
                  questions: [{
                    question: "Which boundary involves plates moving toward each other?",
                    choices: ["Divergent", "Convergent", "Transform", "Passive", "None"],
                    answer: 1,
                    explanation: "Convergent boundaries involve plates moving toward one another."
                  }],
                  references: ["USGS — Plate Tectonics"]
                }
              ]
            }
          ]
        },
        {
          id: "biology",
          name: "Biology",
          topics: [
            {
              id: "cells",
              name: "Cell Structure and Function",
              description: "Explore cells and their parts.",
              lessons: [
                {
                  title: "Introduction to Cells",
                  objectives: ["Define a cell.", "Compare unicellular and multicellular organisms.", "Understand cell theory."],
                  introduction: "Cells are the basic structural and functional units of living organisms.",
                  explanation: "Some organisms consist of one cell, while others consist of many cells working together. Cell theory explains that living things are made of cells, cells are basic units of life, and cells come from existing cells.",
                  examples: [{ problem: "What is a unicellular organism?", solution: "An organism made of one cell.", answer: "A single-celled organism." }],
                  terms: [
                    ["Cell", "The basic structural and functional unit of life."],
                    ["Unicellular", "Made of one cell."],
                    ["Multicellular", "Made of many cells."]
                  ],
                  questions: [{
                    question: "What is the basic unit of life?",
                    choices: ["Organ", "Tissue", "Cell", "Organ system", "Molecule"],
                    answer: 2,
                    explanation: "The cell is the basic structural and functional unit of life."
                  }],
                  references: ["OpenStax Biology"]
                }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "english",
      name: "English",
      icon: "A",
      description: "Build communication, reading, writing, and language skills.",
      cores: [
        {
          id: "grammar",
          name: "Grammar",
          topics: [
            {
              id: "parts-of-speech",
              name: "Parts of Speech",
              description: "Understand the roles of words in sentences.",
              lessons: [
                {
                  title: "Introduction to Parts of Speech",
                  objectives: ["Identify common parts of speech.", "Understand their functions."],
                  introduction: "Words perform different jobs in sentences.",
                  explanation: "Common parts of speech include nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, and interjections.",
                  examples: [{ problem: "Identify the noun in 'The student reads.'", solution: "Student names a person.", answer: "Student" }],
                  terms: [
                    ["Noun", "Names a person, place, thing, or idea."],
                    ["Verb", "Expresses an action or state."],
                    ["Adjective", "Describes a noun or pronoun."],
                    ["Adverb", "Modifies a verb, adjective, or another adverb."]
                  ],
                  questions: [{
                    question: "Which part of speech names a person, place, thing, or idea?",
                    choices: ["Verb", "Noun", "Adverb", "Preposition", "Conjunction"],
                    answer: 1,
                    explanation: "A noun names a person, place, thing, or idea."
                  }],
                  references: ["Purdue OWL — Grammar"]
                }
              ]
            }
          ]
        }
      ]
    }
  ];

  /* =======================================================
     2. IN-MEMORY STATE
  ======================================================= */

  const completedLessons = new Set();
  const lessonAttempts = new Map();

  let currentSubject = null;
  let currentCore = null;
  let currentTopic = null;
  let currentLesson = null;
  let currentQuestionIndex = 0;
  let selectedAnswer = null;
  let searchResults = [];

  const $ = selector => document.querySelector(selector);

  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  /* =======================================================
     3. CATALOGUE HELPERS
  ======================================================= */

  function getAllLessons() {
    const lessons = [];

    catalogue.forEach(subject => {
      subject.cores.forEach(core => {
        core.topics.forEach(topic => {
          topic.lessons.forEach(lesson => {
            lessons.push({
              ...lesson,
              subject,
              core,
              topic
            });
          });
        });
      });
    });

    return lessons;
  }

  function getTopicCount() {
    return catalogue.reduce((total, subject) =>
      total + subject.cores.reduce((coreTotal, core) =>
        coreTotal + core.topics.length, 0), 0);
  }

  function getCoreCount() {
    return catalogue.reduce(
      (total, subject) => total + subject.cores.length,
      0
    );
  }

  function getLessonCount() {
    return getAllLessons().length;
  }

  function findLesson(title) {
    return getAllLessons().find(item => item.title === title);
  }

  function countSubjectLessons(subject) {
    return subject.cores.reduce((total, core) =>
      total + core.topics.reduce((topicTotal, topic) =>
        topicTotal + topic.lessons.length, 0), 0);
  }

  /* =======================================================
     4. CATALOGUE OVERVIEW
  ======================================================= */

  function renderSubjects() {
    const container = $("#learning-subjects");
    if (!container) return;

    container.innerHTML = catalogue.map(subject => `
      <button type="button"
        class="subject-card learning-card"
        data-subject="${escapeHTML(subject.id)}">

        <span class="subject-icon">${escapeHTML(subject.icon)}</span>

        <div class="learning-info">
          <h3>${escapeHTML(subject.name)}</h3>
          <p>${escapeHTML(subject.description)}</p>
        </div>

        <div class="learning-results">
          <span>${subject.cores.length} core areas</span>
          <span>${countSubjectLessons(subject)} lessons</span>
        </div>
      </button>
    `).join("");

    $$("[data-subject]", container).forEach(button => {
      button.addEventListener("click", () => {
        openSubject(button.dataset.subject);
      });
    });

    updateStatistics();
  }

  function updateStatistics() {
    const values = {
      "learning-subject-count": catalogue.length,
      "learning-core-count": getCoreCount(),
      "learning-topic-count": getTopicCount(),
      "learning-lesson-count": getLessonCount(),
      "learning-completed-count": completedLessons.size
    };

    Object.entries(values).forEach(([id, value]) => {
      const element = $("#" + id);
      if (element) element.textContent = value;
    });
  }

  /* =======================================================
     5. BROWSING SUBJECTS AND TOPICS
  ======================================================= */

  function openSubject(subjectId) {
    const subject = catalogue.find(item => item.id === subjectId);
    if (!subject) return;

    currentSubject = subject;
    currentCore = null;
    currentTopic = null;
    currentLesson = null;

    const container = $("#learning-topics");
    if (!container) return;

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>${escapeHTML(subject.name)}</h2>
        <p>${escapeHTML(subject.description)}</p>
      </div>

      <div class="discipline-list">
        ${subject.cores.map(core => `
          <button class="subject-card" data-core="${escapeHTML(core.id)}">
            <div class="learning-info">
              <h3>${escapeHTML(core.name)}</h3>
              <p>${core.topics.length} topics</p>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-core]", container).forEach(button => {
      button.addEventListener("click", () => openCore(button.dataset.core));
    });

    showBrowseLevel("topics");
    updateBreadcrumb();
  }

  function openCore(coreId) {
    if (!currentSubject) return;

    const core = currentSubject.cores.find(item => item.id === coreId);
    if (!core) return;

    currentCore = core;
    currentTopic = null;
    currentLesson = null;

    const container = $("#learning-topics");
    if (!container) return;

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>${escapeHTML(core.name)}</h2>
        <p>Choose a topic to explore.</p>
      </div>

      <div class="topic-list">
        ${core.topics.map(topic => `
          <button class="subject-card" data-topic="${escapeHTML(topic.id)}">
            <div class="learning-info">
              <h3>${escapeHTML(topic.name)}</h3>
              <p>${escapeHTML(topic.description)}</p>
              <span>${topic.lessons.length} individual lessons</span>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-topic]", container).forEach(button => {
      button.addEventListener("click", () => openTopic(button.dataset.topic));
    });

    showBrowseLevel("topics");
    updateBreadcrumb();
  }

  function openTopic(topicId) {
    if (!currentCore) return;

    const topic = currentCore.topics.find(item => item.id === topicId);
    if (!topic) return;

    currentTopic = topic;
    currentLesson = null;

    const container = $("#learning-topics");
    if (!container) return;

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>${escapeHTML(topic.name)}</h2>
        <p>${escapeHTML(topic.description)}</p>
        <p>${topic.lessons.length} individual lessons in this topic.</p>
      </div>

      <div class="lesson-list">
        ${topic.lessons.map((lesson, index) => `
          <button class="material-card" data-lesson-index="${index}">
            <div class="material-top">
              <div class="material-icon">${index + 1}</div>
              <div>
                <h3>${escapeHTML(lesson.title)}</h3>
                <span class="material-type">
                  ${completedLessons.has(lesson.title) ? "Completed" : "Not completed"}
                </span>
              </div>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-lesson-index]", container).forEach(button => {
      button.addEventListener("click", () => {
        openLesson(Number(button.dataset.lessonIndex));
      });
    });

    showBrowseLevel("topics");
    updateBreadcrumb();
  }

  function showBrowseLevel(level) {
    const sections = {
      home: $("#learning-home"),
      topics: $("#learning-topics"),
      results: $("#learning-results"),
      lesson: $("#learning-lesson-content")
    };

    Object.entries(sections).forEach(([key, element]) => {
      if (element) element.hidden = key !== level;
    });

    const empty = $("#learning-empty");
    if (empty) empty.hidden = true;
  }

  /* =======================================================
     6. LESSON VIEW
  ======================================================= */

  function openLesson(index) {
    if (!currentTopic) return;

    const lesson = currentTopic.lessons[index];
    if (!lesson) return;

    currentLesson = lesson;
    currentQuestionIndex = 0;
    selectedAnswer = null;

    const container = $("#learning-lesson-content");
    if (!container) return;

    const isComplete = completedLessons.has(lesson.title);

    container.innerHTML = `
      <button class="back-link" id="lesson-back-button">
        ← Back to lessons
      </button>

      <div class="detail-title">
        <span>${escapeHTML(currentSubject.name)} / ${escapeHTML(currentCore.name)}</span>
        <h2>${escapeHTML(lesson.title)}</h2>
        <p>${escapeHTML(currentTopic.description)}</p>
      </div>

      <section class="lesson-content">
        <h3>Learning Objectives</h3>
        <ul>
          ${lesson.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </section>

      <section class="lesson-content">
        <h3>Introduction</h3>
        <p>${escapeHTML(lesson.introduction)}</p>
      </section>

      <section class="lesson-content">
        <h3>Lesson Explanation</h3>
        <p>${escapeHTML(lesson.explanation)}</p>
      </section>

      <section class="lesson-content">
        <h3>Examples and Worked Solutions</h3>
        ${lesson.examples.map(example => `
          <div class="lesson-example">
            <strong>Problem</strong>
            <p>${escapeHTML(example.problem)}</p>
            <strong>Solution</strong>
            <p>${escapeHTML(example.solution)}</p>
            <strong>Answer</strong>
            <p>${escapeHTML(example.answer)}</p>
          </div>
        `).join("")}
      </section>

      <section class="lesson-content">
        <h3>Key Terms</h3>
        <div class="discipline-list">
          ${lesson.terms.map(term => `
            <div class="material-card">
              <strong>${escapeHTML(term[0])}</strong>
              <p>${escapeHTML(term[1])}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="lesson-content">
        <h3>Knowledge Check</h3>
        <div id="lesson-knowledge-check"></div>
      </section>

      <section class="lesson-content">
        <h3>References and Resources</h3>
        <ul>
          ${lesson.references.map(reference => `<li>${escapeHTML(reference)}</li>`).join("")}
        </ul>
        <p class="material-meta">
          Reference names are starting points. Specific editions and links should be verified before publication.
        </p>
      </section>

      <div class="lesson-status">
        <span>${isComplete ? "Lesson completed" : "Lesson in progress"}</span>
        <button class="primary-button" id="complete-lesson-button">
          ${isComplete ? "Completed" : "Mark as completed"}
        </button>
      </div>
    `;

    $("#lesson-back-button").addEventListener("click", () => {
      openTopic(currentTopic.id);
    });

    $("#complete-lesson-button").addEventListener("click", () => {
      completeLesson(lesson.title);
    });

    renderKnowledgeCheck();

    showBrowseLevel("lesson");
    updateBreadcrumb();
  }

  /* =======================================================
     7. KNOWLEDGE CHECK
  ======================================================= */

  function renderKnowledgeCheck() {
    if (!currentLesson) return;

    const container = $("#lesson-knowledge-check");
    if (!container) return;

    const question = currentLesson.questions[currentQuestionIndex];

    if (!question) {
      container.innerHTML = `
        <p>You have finished this lesson's knowledge check.</p>
        <button class="secondary-button" id="retry-lesson-check">Try again</button>
      `;

      $("#retry-lesson-check").addEventListener("click", () => {
        currentQuestionIndex = 0;
        renderKnowledgeCheck();
      });

      return;
    }

    selectedAnswer = null;

    container.innerHTML = `
      <p>Question ${currentQuestionIndex + 1} of ${currentLesson.questions.length}</p>
      <h4>${escapeHTML(question.question)}</h4>

      <div class="quiz-options">
        ${question.choices.map((choice, index) => `
          <label class="quiz-option">
            <input type="radio" name="lesson-answer" value="${index}">
            <span>${escapeHTML(choice)}</span>
          </label>
        `).join("")}
      </div>

      <button class="primary-button" id="check-lesson-answer">Check answer</button>
      <p id="lesson-answer-feedback"></p>
    `;

    $$("input[name='lesson-answer']", container).forEach(input => {
      input.addEventListener("change", () => {
        selectedAnswer = Number(input.value);
      });
    });

    $("#check-lesson-answer").addEventListener("click", () => {
      const button = $("#check-lesson-answer");

      if (button.dataset.answered === "true") {
        currentQuestionIndex++;
        renderKnowledgeCheck();
        return;
      }

      if (selectedAnswer === null) {
        alert("Choose an answer first.");
        return;
      }

      const correct = selectedAnswer === question.answer;
      const feedback = $("#lesson-answer-feedback");

      feedback.textContent =
        (correct ? "Correct! " : "Not quite. ") + question.explanation;

      feedback.className = correct ? "correct" : "incorrect";

      const attempt = lessonAttempts.get(currentLesson.title) || {
        correct: 0,
        total: 0
      };

      attempt.total++;
      if (correct) attempt.correct++;

      lessonAttempts.set(currentLesson.title, attempt);

      button.dataset.answered = "true";
      button.textContent =
        currentQuestionIndex + 1 < currentLesson.questions.length
          ? "Next question"
          : "Finish";
    });
  }

  /* =======================================================
     8. COMPLETION TRACKING
  ======================================================= */

  function completeLesson(title) {
    if (completedLessons.has(title)) return;

    completedLessons.add(title);

    updateStatistics();
    updateLearningProgress();

    const button = $("#complete-lesson-button");
    if (button) {
      button.textContent = "Completed";
      button.disabled = true;
    }

    const status = $(".lesson-status span");
    if (status) status.textContent = "Lesson completed";

    if (window.PELDRA?.addActivity) {
      window.PELDRA.addActivity("Completed lesson: " + title);
    }
  }

  function updateLearningProgress() {
    const progress = $("#learning-progress-summary");

    if (progress) {
      progress.textContent =
        `${completedLessons.size} of ${getLessonCount()} available lessons completed.`;
    }
  }

  /* =======================================================
     9. SEARCH
  ======================================================= */

  function searchCatalogue(query) {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    return getAllLessons().filter(item => {
      const searchable = [
        item.subject.name,
        item.core.name,
        item.topic.name,
        item.title,
        item.introduction,
        item.explanation,
        item.topic.description,
        ...item.objectives,
        ...item.terms.flat()
      ].join(" ").toLowerCase();

      return searchable.includes(term);
    });
  }

  function setupSearch() {
    const input = $("#learning-search");
    if (!input) return;

    input.addEventListener("input", () => {
      const results = searchCatalogue(input.value);

      if (!input.value.trim()) {
        showBrowseLevel("home");
        return;
      }

      renderSearchResults(results);
    });

    $("#learning-search-clear")?.addEventListener("click", () => {
      input.value = "";
      showBrowseLevel("home");
      input.focus();
    });
  }

  function renderSearchResults(results) {
    const container = $("#learning-results");
    if (!container) return;

    searchResults = results;

    if (!results.length) {
      container.innerHTML = `
        <div class="learning-empty">
          <h3>No matching lessons found</h3>
          <p>Try a subject, topic, keyword, or another search term.</p>
        </div>
      `;

      showBrowseLevel("results");
      return;
    }

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>Search Results</h2>
        <p>${results.length} matching lessons</p>
      </div>

      <div class="learning-grid">
        ${results.map((item, index) => `
          <button class="learning-card material-card" data-search-result="${index}">
            <span class="material-type">${escapeHTML(item.subject.name)}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.topic.name)} · ${escapeHTML(item.core.name)}</p>
            <p>${escapeHTML(item.topic.description)}</p>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-search-result]", container).forEach(button => {
      button.addEventListener("click", () => {
        const item = searchResults[Number(button.dataset.searchResult)];

        currentSubject = item.subject;
        currentCore = item.core;
        currentTopic = item.topic;

        const index = item.topic.lessons.findIndex(
          lesson => lesson.title === item.title
        );

        openLesson(index);
      });
    });

    showBrowseLevel("results");
  }

  /* =======================================================
     10. BREADCRUMBS
  ======================================================= */

  function updateBreadcrumb() {
    const breadcrumb = $("#learning-breadcrumb");
    if (!breadcrumb) return;

    const parts = [
      "Learning Center",
      currentSubject?.name,
      currentCore?.name,
      currentTopic?.name,
      currentLesson?.title
    ].filter(Boolean);

    breadcrumb.textContent = parts.join(" / ");
  }

  /* =======================================================
     11. RECOMMENDATIONS
  ======================================================= */

  function renderRecommendations() {
    const container = $("#learning-recommendations");
    if (!container) return;

    const lessons = getAllLessons()
      .filter(item => !completedLessons.has(item.title))
      .slice(0, 4);

    container.innerHTML = lessons.map(item => `
      <button class="material-card" data-recommended="${escapeHTML(item.title)}">
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.subject.name)} · ${escapeHTML(item.topic.name)}</p>
      </button>
    `).join("");

    $$("[data-recommended]", container).forEach(button => {
      button.addEventListener("click", () => {
        const item = findLesson(button.dataset.recommended);
        if (!item) return;

        currentSubject = item.subject;
        currentCore = item.core;
        currentTopic = item.topic;

        const index = item.topic.lessons.findIndex(
          lesson => lesson.title === item.title
        );

        openLesson(index);
      });
    });
  }

  /* =======================================================
     12. FLOATING SERYEN AI WIDGET
  ======================================================= */

  function setupLessonAI() {
    const widget = $("#sery-en-widget");
    const toggle = $("#sery-en-toggle");
    const panel = $("#sery-en-panel");
    const close = $("#sery-en-close");

    const form = $("#learning-ai-form");
    const input = $("#learning-ai-input");
    const response = $("#learning-ai-response");

    if (!widget || !toggle || !panel) {
      console.warn("SERYEN AI widget elements were not found.");
      return;
    }

    // Prevent duplicate event listeners.
    if (widget.dataset.initialized === "true") return;
    widget.dataset.initialized = "true";

    function openPanel() {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");

      if (input) input.focus();
    }

    function closePanel() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }

    // Toggle the floating assistant.
    toggle.addEventListener("click", () => {
      if (panel.hidden) {
        openPanel();
      } else {
        closePanel();
      }
    });

    // Close button.
    if (close) {
      close.addEventListener("click", closePanel);
    }

    // Close with Escape.
    panel.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closePanel();
      }
    });

    // Suggested prompts.
    $$("[data-ai-prompt]", widget).forEach(button => {
      button.addEventListener("click", () => {
        if (!input) return;

        input.value = button.dataset.aiPrompt || "";
        input.focus();
      });
    });

    // AI connection placeholder.
    if (form && input) {
      form.addEventListener("submit", event => {
        event.preventDefault();

        const question = input.value.trim();
        if (!question) return;

        if (response) {
          response.textContent =
            "SERYEN AI is not connected yet. Your question was not sent or stored. Connect a secure AI service to enable responses.";
        }

        input.value = "";
      });
    }

    // Make sure the panel starts closed.
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  /* =======================================================
     13. NAVIGATION
  ======================================================= */

  function setupLearningNavigation() {
    $("#learning-home-button")?.addEventListener("click", () => {
      currentSubject = null;
      currentCore = null;
      currentTopic = null;
      currentLesson = null;

      showBrowseLevel("home");
      updateBreadcrumb();
    });

    $("#learning-back-button")?.addEventListener("click", () => {
      if (currentLesson && currentTopic) {
        currentLesson = null;
        openTopic(currentTopic.id);
      } else if (currentTopic && currentCore) {
        currentTopic = null;
        openCore(currentCore.id);
      } else if (currentSubject) {
        currentCore = null;
        openSubject(currentSubject.id);
      } else {
        showBrowseLevel("home");
      }
    });
  }

  /* =======================================================
     14. PUBLIC API
  ======================================================= */

  window.PELDRA_LEARNING = {
    getCatalogue() {
      return catalogue;
    },

    getAllLessons,

    search: searchCatalogue,

    getProgress() {
      const total = getLessonCount();

      return {
        completed: completedLessons.size,
        total,
        percentage: total
          ? Math.round(completedLessons.size / total * 100)
          : 0
      };
    },

    getStatistics() {
      return {
        subjects: catalogue.length,
        coreSubjects: getCoreCount(),
        topics: getTopicCount(),
        lessons: getLessonCount()
      };
    },

    resetProgress() {
      completedLessons.clear();
      lessonAttempts.clear();

      updateStatistics();
      updateLearningProgress();
      renderSubjects();
      renderRecommendations();
    },

    addSubject(subject) {
      if (
        !subject ||
        !subject.id ||
        !subject.name ||
        !Array.isArray(subject.cores)
      ) {
        throw new Error("Invalid subject structure.");
      }

      if (catalogue.some(item => item.id === subject.id)) {
        throw new Error("A subject with this ID already exists.");
      }

      catalogue.push(subject);
      renderSubjects();

      return subject;
    }
  };

  /* =======================================================
     15. INITIALIZATION
  ======================================================= */

  function initialize() {
    renderSubjects();
    renderRecommendations();
    updateStatistics();
    updateLearningProgress();

    setupSearch();
    setupLearningNavigation();
    setupLessonAI();

    console.info("PELDRA Module 001 initialized.");
    console.info("Catalogue lessons:", getLessonCount());
    console.info("Prototype progress resets on refresh.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
