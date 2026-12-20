
/* =========================================================
   PELDRA 001 — LEARNING CENTER
   Version 2.0
   Subject → Core Subject → Topic → Individual Lesson

   Features:
   - Expandable educational catalogue
   - Global search
   - Subject browsing
   - Core subject browsing
   - Topic browsing
   - Individual lesson pages
   - Learning objectives
   - Explanations and examples
   - Key terms
   - Practice questions
   - Lesson completion tracking
   - Catalogue coverage statistics
   ========================================================= */

(() => {
"use strict";

/* =========================================================
   1. UTILITIES
   ========================================================= */

const $ = id => document.getElementById(id);

const create = (tag, className, text) => {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
};

const button = (text, className, callback) => {
  const element = create("button", className, text);
  element.type = "button";
  element.addEventListener("click", callback);
  return element;
};

const section = (title, content) => {
  const wrapper = create("section", "lesson-section");
  wrapper.appendChild(create("h2", "", title));

  if (Array.isArray(content)) {
    content.forEach(item => {
      wrapper.appendChild(create("p", "", item));
    });
  } else {
    wrapper.appendChild(create("p", "", content));
  }

  return wrapper;
};

const escapeText = value => String(value ?? "");

/* =========================================================
   2. LESSON BUILDER
   ========================================================= */

function lesson(id, title, description, objectives, explanation, examples, terms, questions) {
  return {
    id,
    title,
    description,
    objectives,
    explanation,
    examples,
    terms,
    questions
  };
}

/* =========================================================
   3. EDUCATIONAL CATALOGUE
   ========================================================= */

const CATALOGUE = [

/* =========================================================
   MATHEMATICS
   ========================================================= */

{
  id: "mathematics",
  name: "Mathematics",
  description: "Develop mathematical understanding, logical reasoning, and problem-solving skills.",
  cores: [

    {
      id: "number-algebra",
      name: "Number and Algebra",
      description: "Numbers, operations, patterns, expressions, equations, and functions.",
      topics: [

        {
          id: "number-systems",
          name: "Number Systems",
          lessons: [

            lesson(
              "natural-numbers",
              "Natural Numbers",
              "Understand counting numbers and their properties.",
              [
                "Define natural numbers.",
                "Distinguish natural numbers from other number sets.",
                "Use natural numbers in everyday situations."
              ],
              [
                "Natural numbers are numbers commonly used for counting. They begin at 1 in the convention used in this lesson.",
                "Examples include 1, 2, 3, 4, and 5. Some mathematical conventions include zero in the natural numbers, so always check the definition being used.",
                "Natural numbers can be used to count objects, people, pages, and other quantities."
              ],
              [
                "If a classroom has 35 students, 35 is a natural number.",
                "If you have 8 books, the number 8 represents a counting quantity."
              ],
              [
                ["Natural number", "A number used for counting."],
                ["Counting", "Finding how many objects are in a group."]
              ],
              [
                {
                  question: "Which is a natural number under the convention used in this lesson?",
                  options: ["-3", "0.5", "7", "-2"],
                  answer: 2,
                  explanation: "7 is a positive counting number."
                }
              ]
            ),

            lesson(
              "integers",
              "Integers",
              "Understand positive numbers, negative numbers, and zero.",
              [
                "Define integers.",
                "Identify positive and negative integers.",
                "Represent integers on a number line."
              ],
              [
                "Integers are whole numbers that include positive numbers, negative numbers, and zero.",
                "Positive integers are greater than zero. Negative integers are less than zero. Zero is neither positive nor negative.",
                "Integers are useful when describing temperatures, elevations, and changes in quantities."
              ],
              [
                "The temperature -5°C is represented by a negative integer.",
                "A bank balance change of +100 represents an increase of 100 units.",
                "The number line places negative numbers to the left of zero and positive numbers to the right."
              ],
              [
                ["Integer", "A whole number that can be positive, negative, or zero."],
                ["Positive integer", "An integer greater than zero."],
                ["Negative integer", "An integer less than zero."]
              ],
              [
                {
                  question: "Which number is an integer?",
                  options: ["2.5", "1/3", "-8", "0.75"],
                  answer: 2,
                  explanation: "-8 is a whole number below zero."
                }
              ]
            )

          ]
        },

        {
          id: "algebra-basics",
          name: "Algebraic Expressions",
          lessons: [

            lesson(
              "variables-and-constants",
              "Variables and Constants",
              "Understand the symbols used in algebra.",
              [
                "Identify variables.",
                "Identify constants.",
                "Distinguish variables from coefficients."
              ],
              [
                "Algebra uses letters and symbols to represent numbers and mathematical relationships.",
                "A variable is a symbol, usually a letter, that represents a number that may change or is unknown.",
                "A constant is a fixed value. In the expression 4x + 7, x is the variable, 4 is the coefficient, and 7 is the constant term."
              ],
              [
                "In 3y + 5, y is the variable.",
                "In 8a + 2, the number 8 is the coefficient of a.",
                "In x + 10, the number 10 is a constant term."
              ],
              [
                ["Variable", "A symbol representing a number."],
                ["Constant", "A fixed numerical value."],
                ["Coefficient", "A number multiplying a variable."]
              ],
              [
                {
                  question: "In 6x + 9, what is the coefficient?",
                  options: ["x", "6", "9", "15"],
                  answer: 1,
                  explanation: "6 multiplies the variable x."
                }
              ]
            ),

            lesson(
              "algebraic-expressions",
              "Algebraic Expressions",
              "Learn how mathematical expressions are formed.",
              [
                "Identify parts of an algebraic expression.",
                "Translate simple phrases into expressions.",
                "Evaluate expressions using substitution."
              ],
              [
                "An algebraic expression combines numbers, variables, and mathematical operations.",
                "Unlike an equation, an expression does not contain an equality sign.",
                "Substitution means replacing a variable with a given numerical value."
              ],
              [
                "Twice a number: 2x.",
                "Five more than a number: x + 5.",
                "If x = 4, then 2x + 3 = 2(4) + 3 = 11."
              ],
              [
                ["Expression", "A mathematical combination of numbers, variables, and operations."],
                ["Substitution", "Replacing a variable with a known value."]
              ],
              [
                {
                  question: "Which expression means five more than x?",
                  options: ["5x", "x - 5", "x + 5", "x / 5"],
                  answer: 2,
                  explanation: "Adding five to x gives x + 5."
                }
              ]
            )

          ]
        },

        {
          id: "equations",
          name: "Equations and Inequalities",
          lessons: [

            lesson(
              "linear-equations",
              "Linear Equations in One Variable",
              "Solve equations using inverse operations.",
              [
                "Recognize a linear equation.",
                "Apply inverse operations.",
                "Check solutions by substitution."
              ],
              [
                "An equation states that two mathematical expressions are equal.",
                "A linear equation in one variable has a variable whose highest exponent is one.",
                "To solve an equation, isolate the variable by applying inverse operations to both sides.",
                "Addition and subtraction are inverse operations. Multiplication and division are also inverse operations."
              ],
              [
                "Solve x + 5 = 12.",
                "Subtract 5 from both sides: x = 12 - 5.",
                "Therefore, x = 7.",
                "Check: 7 + 5 = 12, so the answer is correct."
              ],
              [
                ["Equation", "A mathematical statement showing equality."],
                ["Inverse operations", "Operations that undo one another."],
                ["Solution", "A value that makes an equation true."]
              ],
              [
                {
                  question: "Solve x + 8 = 15.",
                  options: ["5", "6", "7", "8"],
                  answer: 2,
                  explanation: "Subtract 8 from both sides. x = 15 - 8 = 7."
                }
              ]
            ),

            lesson(
              "linear-inequalities",
              "Linear Inequalities",
              "Understand and solve mathematical inequalities.",
              [
                "Identify inequality symbols.",
                "Solve simple inequalities.",
                "Interpret inequality solutions."
              ],
              [
                "An inequality compares two quantities that may not be equal.",
                "The symbols are less than (<), greater than (>), less than or equal to (≤), and greater than or equal to (≥).",
                "When multiplying or dividing both sides by a negative number, reverse the inequality symbol."
              ],
              [
                "x + 3 > 8.",
                "Subtract 3 from both sides.",
                "x > 5.",
                "Every number greater than 5 is a solution."
              ],
              [
                ["Inequality", "A comparison showing that quantities are not necessarily equal."],
                ["Solution set", "All values that make an inequality true."]
              ],
              [
                {
                  question: "Which symbol means greater than or equal to?",
                  options: ["<", ">", "≤", "≥"],
                  answer: 3,
                  explanation: "The symbol ≥ means greater than or equal to."
                }
              ]
            )

          ]
        },

        {
          id: "functions",
          name: "Functions and Graphs",
          lessons: [

            lesson(
              "slope",
              "Slope of a Line",
              "Understand how steep a line is and calculate its slope.",
              [
                "Define slope.",
                "Use the slope formula.",
                "Identify positive, negative, zero, and undefined slopes."
              ],
              [
                "Slope describes the steepness and direction of a line.",
                "It measures the vertical change compared with the horizontal change.",
                "The slope formula is m = (y₂ - y₁) / (x₂ - x₁), where the two points are (x₁, y₁) and (x₂, y₂).",
                "A positive slope rises from left to right. A negative slope falls from left to right. A horizontal line has zero slope. A vertical line has an undefined slope."
              ],
              [
                "Given points (2, 3) and (4, 7):",
                "m = (7 - 3) / (4 - 2).",
                "m = 4 / 2.",
                "Therefore, m = 2."
              ],
              [
                ["Slope", "The ratio of vertical change to horizontal change."],
                ["Rise", "The vertical change between two points."],
                ["Run", "The horizontal change between two points."]
              ],
              [
                {
                  question: "What is the slope between (1, 2) and (3, 6)?",
                  options: ["1", "2", "3", "4"],
                  answer: 1,
                  explanation: "m = (6 - 2) / (3 - 1) = 4 / 2 = 2."
                }
              ]
            ),

            lesson(
              "slope-intercept-form",
              "Slope-Intercept Form",
              "Understand equations written as y = mx + b.",
              [
                "Identify slope-intercept form.",
                "Identify the slope and y-intercept.",
                "Interpret a linear equation."
              ],
              [
                "Slope-intercept form is a way of writing the equation of a straight line.",
                "Its standard form is y = mx + b.",
                "The letter m represents the slope. The letter b represents the y-intercept, the point where the line crosses the vertical axis."
              ],
              [
                "In y = 3x + 4, the slope is 3 and the y-intercept is 4.",
                "In y = -2x + 5, the slope is -2 and the y-intercept is 5."
              ],
              [
                ["Slope-intercept form", "The linear equation y = mx + b."],
                ["Y-intercept", "The point where a graph crosses the y-axis."]
              ],
              [
                {
                  question: "In y = 5x + 2, what is the y-intercept?",
                  options: ["5", "2", "-5", "7"],
                  answer: 1,
                  explanation: "The constant b is 2."
                }
              ]
            )

          ]
        }

      ]
    },

    {
      id: "geometry-measurement",
      name: "Geometry and Measurement",
      description: "Study shapes, space, measurements, and geometric relationships.",
      topics: [

        {
          id: "basic-geometry",
          name: "Basic Geometry",
          lessons: [
            lesson(
              "points-lines-planes",
              "Points, Lines, and Planes",
              "Learn the basic building blocks of geometry.",
              [
                "Define a point.",
                "Distinguish lines from line segments.",
                "Understand planes."
              ],
              [
                "Geometry studies shapes, sizes, positions, and properties of space.",
                "A point represents an exact location and has no dimensions.",
                "A line extends endlessly in two opposite directions.",
                "A line segment has two endpoints, while a ray has one endpoint and extends endlessly in one direction.",
                "A plane is a flat surface extending without end in two dimensions."
              ],
              [
                "A dot on paper can represent a point.",
                "The edge of a ruler can model a line segment.",
                "A flat tabletop can model part of a plane."
              ],
              [
                ["Point", "An exact location."],
                ["Line", "A straight path extending endlessly in both directions."],
                ["Line segment", "Part of a line with two endpoints."],
                ["Plane", "A flat two-dimensional surface."]
              ],
              [
                {
                  question: "Which geometric object has two endpoints?",
                  options: ["Line", "Ray", "Line segment", "Plane"],
                  answer: 2,
                  explanation: "A line segment has exactly two endpoints."
                }
              ]
            )
          ]
        },

        {
          id: "measurement",
          name: "Measurement",
          lessons: [
            lesson(
              "perimeter",
              "Perimeter",
              "Calculate the distance around a two-dimensional shape.",
              [
                "Define perimeter.",
                "Calculate the perimeter of polygons.",
                "Apply perimeter to everyday situations."
              ],
              [
                "Perimeter is the total distance around a two-dimensional shape.",
                "For a polygon, add the lengths of all its sides.",
                "For a rectangle, the formula is P = 2l + 2w."
              ],
              [
                "A rectangle has a length of 8 cm and a width of 3 cm.",
                "P = 2(8) + 2(3).",
                "P = 16 + 6 = 22 cm."
              ],
              [
                ["Perimeter", "The total distance around a shape."],
                ["Length", "A measurement of how long something is."],
                ["Width", "A measurement across an object."]
              ],
              [
                {
                  question: "What is the perimeter of a square with side length 5 cm?",
                  options: ["10 cm", "15 cm", "20 cm", "25 cm"],
                  answer: 2,
                  explanation: "A square has four equal sides: 4 × 5 = 20 cm."
                }
              ]
            )
          ]
        }

      ]
    },

    {
      id: "statistics-probability",
      name: "Statistics and Probability",
      description: "Collect, organize, interpret, and analyze data.",
      topics: [
        {
          id: "descriptive-statistics",
          name: "Descriptive Statistics",
          lessons: [
            lesson(
              "mean-median-mode",
              "Mean, Median, and Mode",
              "Understand three common measures of central tendency.",
              [
                "Calculate the mean.",
                "Find the median.",
                "Identify the mode."
              ],
              [
                "The mean is the sum of all values divided by the number of values.",
                "The median is the middle value after arranging data in order.",
                "The mode is the value that appears most frequently.",
                "These measures help summarize a collection of data."
              ],
              [
                "For 2, 4, and 6, the mean is (2 + 4 + 6) / 3 = 4.",
                "The median is 4 because it is the middle value.",
                "For 2, 2, 4, and 6, the mode is 2."
              ],
              [
                ["Mean", "The arithmetic average."],
                ["Median", "The middle value in ordered data."],
                ["Mode", "The most frequently occurring value."]
              ],
              [
                {
                  question: "What is the mean of 2, 4, and 6?",
                  options: ["2", "3", "4", "6"],
                  answer: 2,
                  explanation: "(2 + 4 + 6) / 3 = 4."
                }
              ]
            )
          ]
        }
      ]
    }

  ]
},

/* =========================================================
   SCIENCE
   ========================================================= */

{
  id: "science",
  name: "Science",
  description: "Explore the natural world through observation, evidence, and scientific reasoning.",
  cores: [

    {
      id: "life-science",
      name: "Life Science",
      description: "Study living organisms, cells, ecosystems, and biological processes.",
      topics: [

        {
          id: "cell-biology",
          name: "Cell Biology",
          lessons: [

            lesson(
              "cell-theory",
              "Cell Theory",
              "Understand the foundations of modern cell biology.",
              [
                "Explain the three main principles of cell theory.",
                "Recognize cells as the basic units of life.",
                "Understand how new cells form."
              ],
              [
                "Cell theory is a fundamental explanation of how living organisms are organized.",
                "The three main principles are: all living organisms are made of one or more cells; the cell is the basic unit of structure and function; and all cells come from pre-existing cells.",
                "Cells perform the processes needed for life, including obtaining energy, responding to their environment, and maintaining internal conditions."
              ],
              [
                "Bacteria are single-celled organisms.",
                "Humans are multicellular organisms made of many specialized cells."
              ],
              [
                ["Cell", "The basic structural and functional unit of life."],
                ["Unicellular", "Made of one cell."],
                ["Multicellular", "Made of multiple cells."]
              ],
              [
                {
                  question: "According to cell theory, where do new cells come from?",
                  options: [
                    "Nonliving matter",
                    "Pre-existing cells",
                    "Sunlight",
                    "Water alone"
                  ],
                  answer: 1,
                  explanation: "Cell theory states that cells arise from pre-existing cells."
                }
              ]
            ),

            lesson(
              "cell-organelles",
              "Cell Organelles and Their Functions",
              "Explore the structures inside cells.",
              [
                "Identify major cell organelles.",
                "Explain their functions.",
                "Compare plant and animal cells."
              ],
              [
                "Organelles are specialized structures inside cells that perform particular functions.",
                "The nucleus stores genetic information and helps control cell activities.",
                "The cell membrane regulates what enters and leaves the cell.",
                "Mitochondria release usable energy through cellular respiration.",
                "Chloroplasts carry out photosynthesis in plants and some other organisms.",
                "Plant cells usually have a cell wall and a large central vacuole, which are not found in the same form in animal cells."
              ],
              [
                "The nucleus can be compared to a control center because it contains instructions for cell activities.",
                "The cell membrane acts as a selective boundary.",
                "Chloroplasts help plants convert light energy into chemical energy."
              ],
              [
                ["Organelle", "A specialized structure inside a cell."],
                ["Nucleus", "The structure containing most of a eukaryotic cell's DNA."],
                ["Mitochondrion", "An organelle involved in cellular respiration."],
                ["Chloroplast", "An organelle where photosynthesis occurs."]
              ],
              [
                {
                  question: "Which organelle is mainly responsible for photosynthesis?",
                  options: ["Nucleus", "Mitochondrion", "Chloroplast", "Ribosome"],
                  answer: 2,
                  explanation: "Chloroplasts contain chlorophyll and are the main site of photosynthesis."
                }
              ]
            )

          ]
        },

        {
          id: "human-biology",
          name: "Human Biology",
          lessons: [
            lesson(
              "human-organ-systems",
              "Human Organ Systems",
              "Understand how organ systems work together.",
              [
                "Identify major organ systems.",
                "Describe their main functions.",
                "Explain why systems depend on one another."
              ],
              [
                "The human body contains organ systems made of organs working together.",
                "The digestive system processes food and absorbs nutrients.",
                "The respiratory system exchanges oxygen and carbon dioxide.",
                "The circulatory system transports blood and materials around the body.",
                "The nervous system receives information and coordinates responses.",
                "The systems work together to maintain the body's internal balance."
              ],
              [
                "The respiratory system brings oxygen into the body, while the circulatory system transports oxygen to cells.",
                "The digestive system provides nutrients that cells can use for energy and growth."
              ],
              [
                ["Organ", "A body structure made of tissues that performs specific functions."],
                ["Organ system", "A group of organs working together."],
                ["Homeostasis", "The maintenance of relatively stable internal conditions."]
              ],
              [
                {
                  question: "Which system transports blood throughout the body?",
                  options: ["Digestive", "Circulatory", "Nervous", "Skeletal"],
                  answer: 1,
                  explanation: "The circulatory system transports blood and dissolved materials."
                }
              ]
            )
          ]
        }

      ]
    },

    {
      id: "physical-science",
      name: "Physical Science",
      description: "Study matter, energy, forces, motion, and chemical processes.",
      topics: [

        {
          id: "matter",
          name: "Matter and Its Properties",
          lessons: [

            lesson(
              "states-of-matter",
              "States of Matter",
              "Understand the common states of matter.",
              [
                "Identify solids, liquids, and gases.",
                "Describe particle arrangement and movement.",
                "Explain changes of state."
              ],
              [
                "Matter is anything that has mass and occupies space.",
                "Solids generally have a definite shape and volume. Their particles are closely packed and vibrate around fixed positions.",
                "Liquids have a definite volume but take the shape of their container. Their particles can move past one another.",
                "Gases have no fixed shape or volume and spread to fill their container.",
                "Changes of state include melting, freezing, evaporation, condensation, and sublimation."
              ],
              [
                "Ice is solid water.",
                "Liquid water takes the shape of its container.",
                "Water vapor is a gas."
              ],
              [
                ["Matter", "Anything that has mass and occupies space."],
                ["Melting", "The change from solid to liquid."],
                ["Freezing", "The change from liquid to solid."],
                ["Condensation", "The change from gas to liquid."]
              ],
              [
                {
                  question: "Which state of matter has a definite volume but no definite shape?",
                  options: ["Solid", "Liquid", "Gas", "Plasma only"],
                  answer: 1,
                  explanation: "A liquid has a definite volume but takes the shape of its container."
                }
              ]
            )

          ]
        },

        {
          id: "forces-motion",
          name: "Forces and Motion",
          lessons: [

            lesson(
              "newtons-first-law",
              "Newton's First Law of Motion",
              "Understand inertia and changes in motion.",
              [
                "State Newton's First Law.",
                "Define inertia.",
                "Identify balanced and unbalanced forces."
              ],
              [
                "Newton's First Law states that an object remains at rest or continues moving at constant velocity unless acted upon by a net external force.",
                "This tendency to resist changes in motion is called inertia.",
                "Balanced forces produce zero net force. Unbalanced forces produce a nonzero net force and can change an object's motion."
              ],
              [
                "A book resting on a table stays at rest because the forces acting on it balance.",
                "A moving ball changes its motion when an unbalanced force acts on it."
              ],
              [
                ["Inertia", "The tendency of an object to resist a change in its motion."],
                ["Net force", "The combined effect of all forces acting on an object."],
                ["Velocity", "Speed in a specified direction."]
              ],
              [
                {
                  question: "What does Newton's First Law describe?",
                  options: [
                    "Inertia",
                    "Electric current",
                    "Chemical reactions",
                    "Heat transfer"
                  ],
                  answer: 0,
                  explanation: "Newton's First Law explains inertia and how net force affects motion."
                }
              ]
            )

          ]
        }

      ]
    },

    {
      id: "earth-space-science",
      name: "Earth and Space Science",
      description: "Explore Earth's systems, geology, weather, and the universe.",
      topics: [

        {
          id: "plate-tectonics",
          name: "Plate Tectonics",
          lessons: [

            lesson(
              "plate-boundaries",
              "Types of Plate Boundaries",
              "Understand how tectonic plates interact.",
              [
                "Define tectonic plates.",
                "Identify the three main boundary types.",
                "Explain their geological effects."
              ],
              [
                "Earth's outer rigid layer is divided into large sections called tectonic plates.",
                "A divergent boundary occurs where plates move apart.",
                "A convergent boundary occurs where plates move toward one another.",
                "A transform boundary occurs where plates slide horizontally past one another.",
                "These interactions can contribute to earthquakes, volcanic activity, mountain building, and seafloor spreading."
              ],
              [
                "The Mid-Atlantic Ridge is associated with a divergent boundary.",
                "The collision of continental plates can build mountain ranges.",
                "Transform boundaries can produce earthquakes."
              ],
              [
                ["Tectonic plate", "A large moving section of Earth's lithosphere."],
                ["Divergent boundary", "A boundary where plates move apart."],
                ["Convergent boundary", "A boundary where plates move toward one another."],
                ["Transform boundary", "A boundary where plates slide past one another."]
              ],
              [
                {
                  question: "Which boundary occurs when two plates move apart?",
                  options: ["Convergent", "Transform", "Divergent", "Collision"],
                  answer: 2,
                  explanation: "Divergent boundaries are where tectonic plates move apart."
                }
              ]
            )

          ]
        },

        {
          id: "weather-climate",
          name: "Weather and Climate",
          lessons: [
            lesson(
              "weather-vs-climate",
              "Weather and Climate",
              "Distinguish short-term atmospheric conditions from long-term patterns.",
              [
                "Define weather.",
                "Define climate.",
                "Compare their time scales."
              ],
              [
                "Weather describes the short-term condition of the atmosphere at a particular time and place.",
                "Climate describes long-term patterns and averages of weather in a region, usually assessed over decades.",
                "Temperature, precipitation, humidity, wind, and atmospheric pressure are important atmospheric measurements."
              ],
              [
                "A rainy afternoon is an example of weather.",
                "A region's typical seasonal rainfall patterns are part of its climate."
              ],
              [
                ["Weather", "The short-term state of the atmosphere."],
                ["Climate", "Long-term patterns of weather in a region."],
                ["Precipitation", "Water falling from the atmosphere, such as rain or snow."]
              ],
              [
                {
                  question: "Which describes long-term atmospheric patterns?",
                  options: ["Weather", "Climate", "Wind gust", "Daily forecast"],
                  answer: 1,
                  explanation: "Climate describes long-term patterns and averages."
                }
              ]
            )
          ]
        }

      ]
    }

  ]
},

/* =========================================================
   ENGLISH
   ========================================================= */

{
  id: "english",
  name: "English",
  description: "Develop communication, reading, writing, grammar, and literary understanding.",
  cores: [

    {
      id: "grammar",
      name: "Grammar and Language",
      description: "Understand the rules and structures of English.",
      topics: [

        {
          id: "parts-of-speech",
          name: "Parts of Speech",
          lessons: [

            lesson(
              "nouns",
              "Nouns",
              "Identify words that name people, places, things, and ideas.",
              [
                "Define a noun.",
                "Identify common and proper nouns.",
                "Use nouns correctly in sentences."
              ],
              [
                "A noun is a word that names a person, place, thing, or idea.",
                "Common nouns refer to general names, while proper nouns identify specific names and are usually capitalized.",
                "Nouns can also be classified as concrete, abstract, countable, and uncountable."
              ],
              [
                "Teacher is a common noun.",
                "Maria is a proper noun.",
                "Happiness is an abstract noun."
              ],
              [
                ["Noun", "A word naming a person, place, thing, or idea."],
                ["Common noun", "A general name."],
                ["Proper noun", "A specific name."],
                ["Abstract noun", "A noun naming an idea, feeling, or quality."]
              ],
              [
                {
                  question: "Which is a proper noun?",
                  options: ["city", "teacher", "Manila", "school"],
                  answer: 2,
                  explanation: "Manila is the specific name of a city."
                }
              ]
            ),

            lesson(
              "verbs",
              "Verbs",
              "Understand action verbs and linking verbs.",
              [
                "Define a verb.",
                "Identify action verbs.",
                "Recognize linking verbs."
              ],
              [
                "A verb expresses an action, occurrence, or state of being.",
                "Action verbs describe what a subject does. Linking verbs connect a subject to a description or identity.",
                "Verbs also communicate tense, helping establish when an action occurs."
              ],
              [
                "The student writes. Writes is an action verb.",
                "She is happy. Is is a linking verb.",
                "They played yesterday. Played is in the past tense."
              ],
              [
                ["Verb", "A word expressing an action, occurrence, or state."],
                ["Action verb", "A verb describing an action."],
                ["Linking verb", "A verb connecting a subject to additional information."]
              ],
              [
                {
                  question: "Which word is the verb in 'The bird flies'?",
                  options: ["The", "bird", "flies", "none"],
                  answer: 2,
                  explanation: "Flies describes the bird's action."
                }
              ]
            )

          ]
        },

        {
          id: "modifiers",
          name: "Modifiers",
          lessons: [

            lesson(
              "adjectives",
              "Adjectives",
              "Understand words that describe nouns and pronouns.",
              [
                "Define an adjective.",
                "Identify adjectives in sentences.",
                "Use adjectives to add detail."
              ],
              [
                "An adjective is a word that describes or modifies a noun or pronoun.",
                "Adjectives can describe qualities, quantities, numbers, colors, sizes, and other characteristics.",
                "They help make descriptions more specific."
              ],
              [
                "The blue car is fast. Blue describes car.",
                "Three students arrived. Three tells how many students.",
                "She is careful. Careful describes she."
              ],
              [
                ["Adjective", "A word that modifies a noun or pronoun."],
                ["Modify", "To describe or provide additional information about a word."]
              ],
              [
                {
                  question: "Which word is the adjective in 'The tall building stands nearby'?",
                  options: ["The", "tall", "building", "stands"],
                  answer: 1,
                  explanation: "Tall describes the building."
                }
              ]
            ),

            lesson(
              "adverbs",
              "Adverbs",
              "Understand words that modify verbs, adjectives, and other adverbs.",
              [
                "Define an adverb.",
                "Identify what an adverb modifies.",
                "Recognize common types of adverbs."
              ],
              [
                "An adverb is a word that modifies a verb, an adjective, or another adverb.",
                "Adverbs can describe how, when, where, or how often something happens. Some also express degree.",
                "Many adverbs end in -ly, but not all of them do."
              ],
              [
                "She runs quickly. Quickly modifies the verb runs.",
                "The room is very cold. Very modifies the adjective cold.",
                "He spoke quite softly. Quite modifies the adverb softly."
              ],
              [
                ["Adverb", "A word that modifies a verb, adjective, or another adverb."],
                ["Manner", "How an action is performed."],
                ["Frequency", "How often something occurs."]
              ],
              [
                {
                  question: "What does an adverb modify?",
                  options: [
                    "Only nouns",
                    "Only pronouns",
                    "Verbs, adjectives, and other adverbs",
                    "Only articles"
                  ],
                  answer: 2,
                  explanation: "Adverbs can modify verbs, adjectives, and other adverbs."
                }
              ]
            )

          ]
        }

      ]
    },

    {
      id: "reading-writing",
      name: "Reading and Writing",
      description: "Build comprehension, communication, and written expression.",
      topics: [

        {
          id: "reading-comprehension",
          name: "Reading Comprehension",
          lessons: [

            lesson(
              "main-idea",
              "Main Idea and Supporting Details",
              "Identify the central message of a passage.",
              [
                "Define the main idea.",
                "Recognize supporting details.",
                "Summarize a passage."
              ],
              [
                "The main idea is the central point or message that a passage communicates.",
                "Supporting details provide explanations, facts, examples, or evidence that develop the main idea.",
                "A useful way to identify the main idea is to ask what the passage is mostly about and which details support that answer."
              ],
              [
                "If a paragraph discusses how trees provide shade, absorb carbon dioxide, and provide habitats, its main idea may be the importance of trees.",
                "The individual benefits are supporting details."
              ],
              [
                ["Main idea", "The central point of a passage."],
                ["Supporting detail", "Information that explains or supports the main idea."]
              ],
              [
                {
                  question: "What does a supporting detail do?",
                  options: [
                    "Changes the topic",
                    "Supports the main idea",
                    "Always introduces a new character",
                    "Repeats the title"
                  ],
                  answer: 1,
                  explanation: "Supporting details explain or provide evidence for the main idea."
                }
              ]
            )

          ]
        },

        {
          id: "writing-skills",
          name: "Writing Skills",
          lessons: [
            lesson(
              "paragraph-writing",
              "Paragraph Structure",
              "Organize ideas into a clear paragraph.",
              [
                "Identify the parts of a paragraph.",
                "Write a clear topic sentence.",
                "Use supporting details and a concluding sentence."
              ],
              [
                "A paragraph is a group of related sentences developing one main idea.",
                "A topic sentence introduces the central idea.",
                "Supporting sentences explain the idea through details, reasons, or examples.",
                "A concluding sentence brings the paragraph to a logical close."
              ],
              [
                "Topic sentence: Regular reading helps students develop their skills.",
                "Supporting detail: Reading introduces new vocabulary and information.",
                "Concluding sentence: For these reasons, reading is a valuable learning habit."
              ],
              [
                ["Topic sentence", "A sentence introducing the paragraph's main idea."],
                ["Supporting sentence", "A sentence explaining or developing the main idea."],
                ["Concluding sentence", "A sentence bringing the paragraph to a close."]
              ],
              [
                {
                  question: "Which sentence usually introduces a paragraph's main idea?",
                  options: [
                    "Topic sentence",
                    "Supporting sentence",
                    "Transition only",
                    "Quotation"
                  ],
                  answer: 0,
                  explanation: "The topic sentence introduces the paragraph's main idea."
                }
              ]
            )
          ]
        }

      ]
    }

  ]
},

/* =========================================================
   FILIPINO
   ========================================================= */

{
  id: "filipino",
  name: "Filipino",
  description: "Pag-aralan ang wikang Filipino, panitikan, komunikasyon, at kultura.",
  cores: [

    {
      id: "wika",
      name: "Wika at Gramatika",
      description: "Mga tuntunin at gamit ng wikang Filipino.",
      topics: [

        {
          id: "bahagi-ng-pananalita",
          name: "Mga Bahagi ng Pananalita",
          lessons: [

            lesson(
              "pangngalan",
              "Pangngalan",
              "Pagkilala sa mga salitang ngalan ng tao, bagay, hayop, lugar, at ideya.",
              [
                "Maipaliwanag ang pangngalan.",
                "Matukoy ang pangngalan sa pangungusap.",
                "Makabuo ng mga pangungusap gamit ang pangngalan."
              ],
              [
                "Ang pangngalan ay salitang tumutukoy sa ngalan ng tao, hayop, bagay, lugar, o pangyayari.",
                "Maaaring pantangi o pambalana ang pangngalan.",
                "Ang pangngalang pantangi ay tumutukoy sa tiyak na ngalan, samantalang ang pambalana ay pangkalahatang ngalan."
              ],
              [
                "Seyren — pangngalang pantangi.",
                "guro — pangngalang pambalana.",
                "May dalang libro ang bata. Ang libro at bata ay mga pangngalan."
              ],
              [
                ["Pangngalan", "Salitang tumutukoy sa ngalan ng tao, hayop, bagay, lugar, o pangyayari."],
                ["Pantangi", "Tiyak na ngalan."],
                ["Pambalana", "Pangkalahatang ngalan."]
              ],
              [
                {
                  question: "Alin ang pangngalang pantangi?",
                  options: ["paaralan", "bata", "Maynila", "guro"],
                  answer: 2,
                  explanation: "Ang Maynila ay tiyak na pangalan ng isang lugar."
                }
              ]
            )

          ]
        }

      ]
    },

    {
      id: "panitikan",
      name: "Panitikan",
      description: "Pag-aaral ng mga akdang pampanitikan at mga anyo nito.",
      topics: [

        {
          id: "tula",
          name: "Mga Uri ng Tula",
          lessons: [

            lesson(
              "haiku",
              "Haiku",
              "Kilalanin ang maikling tulang nagmula sa Japan.",
              [
                "Maipaliwanag ang haiku.",
                "Makilala ang karaniwang estruktura nito.",
                "Makabuo ng sariling haiku."
              ],
              [
                "Ang haiku ay isang maikling anyo ng tulang nagmula sa Japan.",
                "Sa karaniwang tradisyonal na estruktura nito, may tatlong taludtod na may 5-7-5 na pantig.",
                "Madalas na inilalarawan nito ang kalikasan, panahon, o isang sandali ng pagmamasid.",
                "May mga makabagong haiku na hindi palaging sumusunod sa tradisyonal na bilang ng pantig."
              ],
              [
                "Karaniwang pattern: 5 pantig, 7 pantig, 5 pantig.",
                "Maaaring maging paksa ang ulan, mga halaman, bundok, o pagbabago ng panahon."
              ],
              [
                ["Haiku", "Maikling tulang nagmula sa Japan."],
                ["Taludtod", "Isang linya sa isang tula."],
                ["Pantig", "Bahagi ng bigkas ng isang salita."]
              ],
              [
                {
                  question: "Ilang taludtod ang tradisyonal na haiku?",
                  options: ["2", "3", "4", "5"],
                  answer: 1,
                  explanation: "Ang tradisyonal na haiku ay may tatlong taludtod."
                }
              ]
            ),

            lesson(
              "tanaga",
              "Tanaga",
              "Pag-aralan ang tradisyonal na tulang Pilipino.",
              [
                "Maipaliwanag ang tanaga.",
                "Makilala ang karaniwang estruktura nito.",
                "Makabuo ng sariling tanaga."
              ],
              [
                "Ang tanaga ay isang tradisyonal na tulang Pilipino.",
                "Karaniwan itong may apat na taludtod na may tigpipitong pantig.",
                "Madalas itong gumagamit ng matalinghagang pananalita at maaaring magpahayag ng aral o pagninilay.",
                "May iba't ibang makabagong anyo at paraan ng pagsulat ng tanaga."
              ],
              [
                "Karaniwang estruktura: 7-7-7-7 na pantig.",
                "Maaaring tungkol sa buhay, kalikasan, pagkakaibigan, o karunungan ang paksa."
              ],
              [
                ["Tanaga", "Tradisyonal na maikling tulang Pilipino."],
                ["Matalinghaga", "Pahayag na may di-tuwiran o mas malalim na kahulugan."]
              ],
              [
                {
                  question: "Ilang taludtod ang karaniwang tanaga?",
                  options: ["2", "3", "4", "6"],
                  answer: 2,
                  explanation: "Ang karaniwang tanaga ay may apat na taludtod."
                }
              ]
            )

          ]
        }

      ]
    }

  ]
},

/* =========================================================
   SOCIAL STUDIES
   ========================================================= */

{
  id: "social-studies",
  name: "Social Studies",
  description: "Understand societies, history, geography, economics, government, and citizenship.",
  cores: [

    {
      id: "history",
      name: "History",
      description: "Study past events, people, societies, and historical change.",
      topics: [

        {
          id: "historical-thinking",
          name: "Historical Thinking",
          lessons: [

            lesson(
              "historical-sources",
              "Historical Sources",
              "Understand how historians investigate the past.",
              [
                "Define historical sources.",
                "Distinguish primary and secondary sources.",
                "Explain why sources must be evaluated."
              ],
              [
                "Historical sources are materials that provide information about the past.",
                "Primary sources come directly from the time or event being studied. Examples include letters, photographs, official records, and artifacts.",
                "Secondary sources interpret or analyze historical information. Examples include many textbooks and historical documentaries.",
                "Historians examine the origin, purpose, context, and reliability of sources."
              ],
              [
                "A letter written during a historical event can be a primary source.",
                "A textbook written decades later about that event is generally a secondary source."
              ],
              [
                ["Primary source", "Evidence originating from the period or event being studied."],
                ["Secondary source", "A later interpretation or analysis of historical evidence."],
                ["Historical context", "The conditions surrounding an event."]
              ],
              [
                {
                  question: "Which is generally a primary source?",
                  options: [
                    "A modern textbook",
                    "A letter written during the event",
                    "A recent encyclopedia",
                    "A present-day summary"
                  ],
                  answer: 1,
                  explanation: "A contemporary letter can provide direct evidence from the period."
                }
              ]
            )

          ]
        },

        {
          id: "world-wars",
          name: "World History",
          lessons: [
            lesson(
              "causes-of-world-war-one",
              "Causes of World War I",
              "Examine major long-term causes of the First World War.",
              [
                "Identify major causes of World War I.",
                "Explain the MAIN framework.",
                "Distinguish long-term causes from triggering events."
              ],
              [
                "World War I began in 1914 and involved many countries and empires.",
                "A common framework for understanding its long-term causes is MAIN: militarism, alliances, imperialism, and nationalism.",
                "Militarism involved the growth and importance of military power.",
                "Alliances connected countries through agreements and commitments.",
                "Imperialism involved competition for territory and influence.",
                "Nationalism involved strong identification with and loyalty to one's nation.",
                "The assassination of Archduke Franz Ferdinand was the immediate trigger, but the wider causes had developed over time."
              ],
              [
                "An arms race can be connected to militarism.",
                "Agreements between countries can be connected to alliances.",
                "Competition for colonies can be connected to imperialism."
              ],
              [
                ["Militarism", "The development and emphasis of military strength."],
                ["Alliance", "An agreement between countries to cooperate."],
                ["Imperialism", "Extending power or control over other territories."],
                ["Nationalism", "Strong identification with and loyalty to one's nation."]
              ],
              [
                {
                  question: "Which word represents the M in MAIN?",
                  options: ["Migration", "Militarism", "Monarchy", "Modernization"],
                  answer: 1,
                  explanation: "M stands for militarism."
                }
              ]
            )
          ]
        }

      ]
    },

    {
      id: "geography",
      name: "Geography",
      description: "Study Earth's places, environments, landscapes, and human interactions.",
      topics: [

        {
          id: "physical-geography",
          name: "Physical Geography",
          lessons: [

            lesson(
              "continents-and-oceans",
              "Continents and Oceans",
              "Identify Earth's major landmasses and oceans.",
              [
                "Identify the seven continents.",
                "Identify the five commonly recognized oceans.",
                "Understand the difference between continents and oceans."
              ],
              [
                "A continent is a major continuous landmass.",
                "The seven commonly recognized continents are Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
                "The five commonly recognized oceans are the Pacific, Atlantic, Indian, Southern, and Arctic Oceans.",
                "Continents and oceans are major features of Earth's physical geography."
              ],
              [
                "Asia is the largest continent by area.",
                "The Pacific is the largest ocean."
              ],
              [
                ["Continent", "A major landmass."],
                ["Ocean", "A vast body of salt water."]
              ],
              [
                {
                  question: "Which is the largest ocean?",
                  options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                  answer: 3,
                  explanation: "The Pacific Ocean is the largest ocean."
                }
              ]
            )

          ]
        }

      ]
    }

  ]
},

/* =========================================================
   COMPUTER SCIENCE
   ========================================================= */

{
  id: "computer-science",
  name: "Computer Science",
  description: "Understand computing systems, programming, algorithms, and digital technology.",
  cores: [

    {
      id: "programming",
      name: "Programming Fundamentals",
      description: "Learn the basic concepts used to create software.",
      topics: [

        {
          id: "programming-basics",
          name: "Programming Basics",
          lessons: [

            lesson(
              "what-is-programming",
              "What Is Programming?",
              "Understand how instructions are used to create software.",
              [
                "Define programming.",
                "Explain what a program does.",
                "Recognize the role of programming languages."
              ],
              [
                "Programming is the process of creating instructions that a computer can execute.",
                "A program is a set of instructions designed to perform a task.",
                "Programming languages provide rules and structures for expressing these instructions.",
                "Programs can be used to build websites, applications, games, scientific tools, and automated systems."
              ],
              [
                "HTML describes the structure of a web page.",
                "CSS controls visual presentation.",
                "JavaScript can add interaction and behavior to a website."
              ],
              [
                ["Program", "A set of instructions executed by a computer."],
                ["Programming language", "A formal language used to express instructions."],
                ["Source code", "Human-readable instructions written in a programming language."]
              ],
              [
                {
                  question: "Which language is commonly used to add interaction to websites?",
                  options: ["JavaScript", "JPEG", "MP3", "PDF"],
                  answer: 0,
                  explanation: "JavaScript is widely used for interactive website behavior."
                }
              ]
            ),

            lesson(
              "variables-programming",
              "Variables in Programming",
              "Understand how programs store and use information.",
              [
                "Define a programming variable.",
                "Assign values to variables.",
                "Recognize basic data types."
              ],
              [
                "A variable is a named reference used to store or represent a value in a program.",
                "A variable can hold information such as text, numbers, or true and false values.",
                "The exact rules for declaring variables depend on the programming language."
              ],
              [
                "JavaScript: let age = 13;",
                "JavaScript: let name = 'Alex';",
                "JavaScript: let isStudent = true;"
              ],
              [
                ["Variable", "A named reference for a value."],
                ["String", "A sequence of text characters."],
                ["Number", "A numerical value."],
                ["Boolean", "A true or false value."]
              ],
              [
                {
                  question: "Which data type represents true or false?",
                  options: ["String", "Boolean", "Array", "Number"],
                  answer: 1,
                  explanation: "Boolean values represent true or false."
                }
              ]
            )

          ]
        },

        {
          id: "web-development",
          name: "Web Development",
          lessons: [

            lesson(
              "html-fundamentals",
              "HTML Fundamentals",
              "Understand the structure of web pages.",
              [
                "Define HTML.",
                "Recognize common HTML elements.",
                "Understand opening and closing tags."
              ],
              [
                "HTML stands for HyperText Markup Language.",
                "It describes the structure and meaning of content on a web page.",
                "HTML uses elements, usually written with opening and closing tags.",
                "Common elements include headings, paragraphs, links, images, lists, and forms."
              ],
              [
                "A heading can be written using h1.",
                "A paragraph uses p.",
                "A hyperlink uses a.",
                "An input field uses input."
              ],
              [
                ["HTML", "The markup language used to structure web content."],
                ["Element", "A component of an HTML document."],
                ["Attribute", "Additional information provided within an HTML tag."]
              ],
              [
                {
                  question: "What is HTML mainly responsible for?",
                  options: [
                    "Web page structure",
                    "Computer hardware",
                    "Internet cables",
                    "Image compression"
                  ],
                  answer: 0,
                  explanation: "HTML defines the structure and meaning of web page content."
                }
              ]
            )

          ]
        }

      ]
    }

  ]
},

/* =========================================================
   ECONOMICS
   ========================================================= */

{
  id: "economics",
  name: "Economics",
  description: "Study choices, resources, markets, production, and economic systems.",
  cores: [

    {
      id: "economic-foundations",
      name: "Economic Foundations",
      description: "Understand scarcity, resources, choices, and opportunity cost.",
      topics: [

        {
          id: "scarcity-choice",
          name: "Scarcity and Choice",
          lessons: [

            lesson(
              "scarcity",
              "Scarcity",
              "Understand why resources and choices matter.",
              [
                "Define scarcity.",
                "Explain why people make choices.",
                "Connect scarcity with opportunity cost."
              ],
              [
                "Scarcity exists because resources are limited while human wants are numerous.",
                "People, businesses, and governments must make choices about how to use available resources.",
                "Every choice involves trade-offs. Opportunity cost is the value of the next-best alternative that is given up."
              ],
              [
                "If you use your available study time to read one book instead of another, the alternative you give up represents an opportunity cost.",
                "A limited budget requires decisions about which goods or services to purchase."
              ],
              [
                ["Scarcity", "The condition of limited resources relative to wants."],
                ["Opportunity cost", "The value of the next-best alternative given up."],
                ["Trade-off", "A situation involving a choice between alternatives."]
              ],
              [
                {
                  question: "What is opportunity cost?",
                  options: [
                    "The total money available",
                    "The next-best alternative given up",
                    "A free resource",
                    "The price of every item"
                  ],
                  answer: 1,
                  explanation: "Opportunity cost is the value of the next-best alternative not chosen."
                }
              ]
            )

          ]
        }

      ]
    }

  ]
},

/* =========================================================
   ARTS AND MUSIC
   ========================================================= */

{
  id: "arts-music",
  name: "Arts and Music",
  description: "Explore visual arts, music, artistic traditions, and creative expression.",
  cores: [

    {
      id: "visual-arts",
      name: "Visual Arts",
      description: "Understand visual elements, techniques, and art movements.",
      topics: [

        {
          id: "elements-of-art",
          name: "Elements of Art",
          lessons: [

            lesson(
              "elements-of-art",
              "The Elements of Art",
              "Understand the basic visual elements used in artworks.",
              [
                "Identify the major elements of art.",
                "Explain how artists use them.",
                "Recognize them in visual compositions."
              ],
              [
                "The elements of art are basic components artists use to create visual compositions.",
                "Commonly taught elements include line, shape, form, space, color, value, and texture.",
                "Artists combine these elements to communicate ideas, create emphasis, and organize compositions."
              ],
              [
                "Lines can suggest direction or movement.",
                "Color can communicate mood or create contrast.",
                "Texture describes how a surface looks or feels."
              ],
              [
                ["Line", "A mark with direction and length."],
                ["Shape", "A two-dimensional enclosed area."],
                ["Form", "A three-dimensional object or the appearance of volume."],
                ["Texture", "The actual or implied surface quality of an artwork."],
                ["Value", "The lightness or darkness of a color."]
              ],
              [
                {
                  question: "Which element of art refers to lightness and darkness?",
                  options: ["Texture", "Value", "Line", "Shape"],
                  answer: 1,
                  explanation: "Value describes how light or dark a color appears."
                }
              ]
            )

          ]
        }

      ]
    },

    {
      id: "music",
      name: "Music",
      description: "Study musical elements, traditions, instruments, and expression.",
      topics: [

        {
          id: "music-elements",
          name: "Elements of Music",
          lessons: [

            lesson(
              "elements-of-music",
              "The Elements of Music",
              "Understand the components of musical sound.",
              [
                "Identify common musical elements.",
                "Describe rhythm, melody, and harmony.",
                "Explain how musical elements work together."
              ],
              [
                "Music is organized sound and silence.",
                "Common musical elements include rhythm, melody, harmony, tempo, dynamics, timbre, and texture.",
                "Rhythm organizes sound in time. Melody is a sequence of pitches. Harmony involves pitches sounding together.",
                "Tempo describes the speed of music, while dynamics describe loudness and softness."
              ],
              [
                "A fast song has a quicker tempo.",
                "A melody can be sung or played by an instrument.",
                "A quiet musical passage uses soft dynamics."
              ],
              [
                ["Rhythm", "The organization of sounds and silences in time."],
                ["Melody", "A sequence of musical pitches."],
                ["Harmony", "The combination of pitches sounding together."],
                ["Tempo", "The speed of a musical piece."],
                ["Dynamics", "The variation in loudness and softness."]
              ],
              [
                {
                  question: "Which musical element describes speed?",
                  options: ["Tempo", "Timbre", "Harmony", "Texture"],
                  answer: 0,
                  explanation: "Tempo describes how fast or slow music is performed."
                }
              ]
            )

          ]
        }

      ]
    }

  ]
}

];

/* =========================================================
   4. CATALOGUE INDEX
   ========================================================= */

const INDEX = {
  subjects: [],
  cores: [],
  topics: [],
  lessons: []
};

function buildIndex() {
  CATALOGUE.forEach(subject => {
    INDEX.subjects.push(subject);

    subject.cores.forEach(core => {
      INDEX.cores.push({
        ...core,
        subjectId: subject.id,
        subjectName: subject.name
      });

      core.topics.forEach(topic => {
        INDEX.topics.push({
          ...topic,
          subjectId: subject.id,
          subjectName: subject.name,
          coreId: core.id,
          coreName: core.name
        });

        topic.lessons.forEach(item => {
          INDEX.lessons.push({
            ...item,
            subjectId: subject.id,
            subjectName: subject.name,
            coreId: core.id,
            coreName: core.name,
            topicId: topic.id,
            topicName: topic.name
          });
        });
      });
    });
  });
}

buildIndex();

/* =========================================================
   5. LEARNING CENTER ELEMENTS
   ========================================================= */

const elements = {
  search: $("learning-search"),
  breadcrumb: $("learning-breadcrumb"),
  subjects: $("learning-subjects"),
  topics: $("learning-topics"),
  lessons: $("learning-lessons"),
  content: $("learning-lesson-content"),
  empty: $("learning-empty"),
  status: $("learning-status"),
  home: $("learning-home")
};

if (
  !elements.search ||
  !elements.subjects ||
  !elements.topics ||
  !elements.lessons ||
  !elements.content
) {
  console.error("PELDRA 001: Learning Center elements are missing.");
  return;
}

/* =========================================================
   6. CURRENT NAVIGATION STATE
   ========================================================= */

let current = {
  subject: null,
  core: null,
  topic: null,
  lesson: null
};

function resetContainers() {
  elements.subjects.innerHTML = "";
  elements.topics.innerHTML = "";
  elements.lessons.innerHTML = "";
  elements.content.innerHTML = "";

  elements.content.classList.add("hidden");
  elements.empty.classList.add("hidden");
}

/* =========================================================
   7. CATALOGUE STATISTICS
   ========================================================= */

function getStatistics() {
  return {
    subjects: INDEX.subjects.length,
    cores: INDEX.cores.length,
    topics: INDEX.topics.length,
    lessons: INDEX.lessons.length
  };
}

function updateStatus() {
  const stats = getStatistics();

  if (elements.status) {
    elements.status.textContent =
      `${stats.subjects} subjects · ` +
      `${stats.cores} core areas · ` +
      `${stats.topics} topics · ` +
      `${stats.lessons} lessons currently catalogued`;
  }
}

/* =========================================================
   8. BREADCRUMBS
   ========================================================= */

function renderBreadcrumb() {
  elements.breadcrumb.innerHTML = "";

  const home = button(
    "All Subjects",
    "",
    () => {
      current = {
        subject: null,
        core: null,
        topic: null,
        lesson: null
      };

      elements.search.value = "";
      renderSubjects();
    }
  );

  elements.breadcrumb.appendChild(home);

  if (current.subject) {
    elements.breadcrumb.appendChild(create("span", "", " / "));

    elements.breadcrumb.appendChild(
      button(
        current.subject.name,
        "",
        () => openSubject(current.subject.id)
      )
    );
  }

  if (current.core) {
    elements.breadcrumb.appendChild(create("span", "", " / "));

    elements.breadcrumb.appendChild(
      button(
        current.core.name,
        "",
        () => openCore(current.core.id)
      )
    );
  }

  if (current.topic) {
    elements.breadcrumb.appendChild(create("span", "", " / "));

    elements.breadcrumb.appendChild(
      button(
        current.topic.name,
        "",
        () => openTopic(current.topic.id)
      )
    );
  }

  if (current.lesson) {
    elements.breadcrumb.appendChild(create("span", "", " / "));
    elements.breadcrumb.appendChild(
      create("span", "", current.lesson.title)
    );
  }
}

/* =========================================================
   9. SUBJECT BROWSER
   ========================================================= */

function renderSubjects() {
  resetContainers();

  current = {
    subject: null,
    core: null,
    topic: null,
    lesson: null
  };

  renderBreadcrumb();

  elements.subjects.appendChild(
    create("h2", "", "Explore Subjects")
  );

  const grid = create("div", "subject-grid");

  CATALOGUE.forEach(subject => {
    const card = button(
      "",
      "subject-card",
      () => openSubject(subject.id)
    );

    card.appendChild(create("h3", "", subject.name));
    card.appendChild(create("p", "", subject.description));

    const count = subject.cores.reduce(
      (total, core) => total +
        core.topics.reduce(
          (sum, topic) => sum + topic.lessons.length,
          0
        ),
      0
    );

    card.appendChild(
      create("span", "subject-meta", `${count} lessons catalogued`)
    );

    grid.appendChild(card);
  });

  elements.subjects.appendChild(grid);

  elements.search.value = "";
  updateStatus();
}

/* =========================================================
   10. CORE SUBJECT BROWSER
   ========================================================= */

function openSubject(subjectId) {
  const subject = CATALOGUE.find(item => item.id === subjectId);

  if (!subject) return;

  resetContainers();

  current = {
    subject,
    core: null,
    topic: null,
    lesson: null
  };

  renderBreadcrumb();

  elements.subjects.appendChild(
    create("h2", "", subject.name)
  );

  elements.subjects.appendChild(
    create("p", "", subject.description)
  );

  elements.topics.appendChild(
    create("h2", "", "Core Subject Areas")
  );

  const grid = create("div", "topic-grid");

  subject.cores.forEach(core => {
    const card = button(
      "",
      "topic-card",
      () => openCore(core.id)
    );

    card.appendChild(create("h3", "", core.name));
    card.appendChild(create("p", "", core.description));

    card.appendChild(
      create(
        "span",
        "subject-meta",
        `${core.topics.length} topics`
      )
    );

    grid.appendChild(card);
  });

  elements.topics.appendChild(grid);
}

/* =========================================================
   11. TOPIC BROWSER
   ========================================================= */

function openCore(coreId) {
  const subject = current.subject || CATALOGUE.find(
    item => item.cores.some(core => core.id === coreId)
  );

  if (!subject) return;

  const core = subject.cores.find(item => item.id === coreId);
  if (!core) return;

  resetContainers();

  current = {
    subject,
    core,
    topic: null,
    lesson: null
  };

  renderBreadcrumb();

  elements.subjects.appendChild(
    create("h2", "", core.name)
  );

  elements.subjects.appendChild(
    create("p", "", core.description)
  );

  elements.topics.appendChild(
    create("h2", "", "Topics")
  );

  const grid = create("div", "topic-grid");

  core.topics.forEach(topic => {
    const card = button(
      "",
      "topic-card",
      () => openTopic(topic.id)
    );

    card.appendChild(create("h3", "", topic.name));

    card.appendChild(
      create(
        "span",
        "subject-meta",
        `${topic.lessons.length} lessons`
      )
    );

    grid.appendChild(card);
  });

  elements.topics.appendChild(grid);
}

/* =========================================================
   12. LESSON LIST
   ========================================================= */

function openTopic(topicId) {
  let subject = current.subject;
  let core = current.core;

  if (!subject || !core) {
    for (const s of CATALOGUE) {
      for (const c of s.cores) {
        const match = c.topics.find(t => t.id === topicId);

        if (match) {
          subject = s;
          core = c;
          break;
        }
      }

      if (core) break;
    }
  }

  if (!subject || !core) return;

  const topic = core.topics.find(item => item.id === topicId);
  if (!topic) return;

  resetContainers();

  current = {
    subject,
    core,
    topic,
    lesson: null
  };

  renderBreadcrumb();

  elements.subjects.appendChild(
    create("h2", "", topic.name)
  );

  elements.subjects.appendChild(
    create("p", "", "Select a lesson to begin learning.")
  );

  elements.lessons.appendChild(
    create("h2", "", "Individual Lessons")
  );

  const grid = create("div", "lesson-grid");

  topic.lessons.forEach(item => {
    const card = button(
      "",
      "lesson-card",
      () => openLesson(item.id)
    );

    card.appendChild(create("h3", "", item.title));
    card.appendChild(create("p", "", item.description));

    card.appendChild(
      create("span", "lesson-meta", "Open lesson →")
    );

    grid.appendChild(card);
  });

  elements.lessons.appendChild(grid);
}

/* =========================================================
   13. LESSON VIEWER
   ========================================================= */

function openLesson(lessonId) {
  const item = INDEX.lessons.find(
    lessonItem => lessonItem.id === lessonId
  );

  if (!item) return;

  current = {
    subject: CATALOGUE.find(s => s.id === item.subjectId),
    core: null,
    topic: null,
    lesson: item
  };

  current.core = current.subject.cores.find(
    c => c.id === item.coreId
  );

  current.topic = current.core.topics.find(
    t => t.id === item.topicId
  );

  resetContainers();
  renderBreadcrumb();

  const article = elements.content;

  article.appendChild(
    create("span", "eyebrow", "PELDRA 001 · INDIVIDUAL LESSON")
  );

  article.appendChild(
    create("h1", "", item.title)
  );

  article.appendChild(
    create("p", "", item.description)
  );

  /* Objectives */

  const objectives = create("section", "lesson-section");
  objectives.appendChild(create("h2", "", "Learning Objectives"));

  const objectiveList = create("ul");

  item.objectives.forEach(objective => {
    objectiveList.appendChild(create("li", "", objective));
  });

  objectives.appendChild(objectiveList);
  article.appendChild(objectives);

  /* Explanation */

  article.appendChild(
    section("Lesson Explanation", item.explanation)
  );

  /* Examples */

  article.appendChild(
    section("Examples", item.examples)
  );

  /* Key terms */

  const termsSection = create("section", "lesson-section");

  termsSection.appendChild(
    create("h2", "", "Key Terms")
  );

  const termList = create("div", "lesson-terms");

  item.terms.forEach(([term, definition]) => {
    const entry = create("article", "content-item");

    entry.appendChild(create("h3", "", term));
    entry.appendChild(create("p", "", definition));

    termList.appendChild(entry);
  });

  termsSection.appendChild(termList);
  article.appendChild(termsSection);

  /* Practice */

  const practice = create("section", "lesson-section");
  practice.appendChild(create("h2", "", "Knowledge Check"));

  item.questions.forEach((question, index) => {
    const questionBox = create("article", "content-item");

    questionBox.appendChild(
      create("h3", "", `${index + 1}. ${question.question}`)
    );

    const feedback = create("p", "quiz-feedback");

    question.options.forEach((option, optionIndex) => {
      const choice = button(
        option,
        "quiz-option",
        () => {
          questionBox.querySelectorAll(".quiz-option").forEach(
            control => {
              control.disabled = true;
            }
          );

          const correct = optionIndex === question.answer;

          if (correct) {
            choice.classList.add("correct");
            feedback.textContent =
              "Correct! " + question.explanation;
            feedback.classList.add("success");
          } else {
            choice.classList.add("incorrect");
            questionBox.querySelectorAll(".quiz-option")[
              question.answer
            ]?.classList.add("correct");

            feedback.textContent =
              "Not quite. " + question.explanation;
            feedback.classList.add("error");
          }
        }
      );

      questionBox.appendChild(choice);
    });

    questionBox.appendChild(feedback);
    practice.appendChild(questionBox);
  });

  article.appendChild(practice);

  /* Completion */

  const completion = create("section", "lesson-section");

  const completed = getCompletedLessons().includes(item.id);

  const completeButton = button(
    completed ? "Lesson Completed ✓" : "Mark Lesson as Completed",
    "primary-button",
    () => {
      if (window.PELDRA?.completeLesson) {
        window.PELDRA.completeLesson(item.id, item.title);
      }

      completeButton.textContent = "Lesson Completed ✓";
      completeButton.disabled = true;
    }
  );

  if (completed) completeButton.disabled = true;

  completion.appendChild(completeButton);
  article.appendChild(completion);

  article.classList.remove("hidden");
}

/* =========================================================
   14. COMPLETION TRACKING
   ========================================================= */

function getCompletedLessons() {
  try {
    const progress = JSON.parse(
      localStorage.getItem("peldra_progress")
    );

    return progress?.lessonsCompleted || [];
  } catch {
    return [];
  }
}

/* =========================================================
   15. GLOBAL SEARCH
   ========================================================= */

function searchCatalogue(query) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    renderSubjects();
    return;
  }

  resetContainers();

  current = {
    subject: null,
    core: null,
    topic: null,
    lesson: null
  };

  renderBreadcrumb();

  const results = [];

  /* Subjects */

  INDEX.subjects.forEach(subject => {
    if (
      subject.name.toLowerCase().includes(normalized) ||
      subject.description.toLowerCase().includes(normalized)
    ) {
      results.push({
        type: "Subject",
        title: subject.name,
        description: subject.description,
        action: () => openSubject(subject.id)
      });
    }
  });

  /* Core areas */

  INDEX.cores.forEach(core => {
    if (
      core.name.toLowerCase().includes(normalized) ||
      core.description.toLowerCase().includes(normalized)
    ) {
      results.push({
        type: "Core Subject",
        title: core.name,
        description: `Subject: ${core.subjectName}`,
        action: () => openSubject(core.subjectId)
      });
    }
  });

  /* Topics */

  INDEX.topics.forEach(topic => {
    if (
      topic.name.toLowerCase().includes(normalized) ||
      topic.coreName.toLowerCase().includes(normalized) ||
      topic.subjectName.toLowerCase().includes(normalized)
    ) {
      results.push({
        type: "Topic",
        title: topic.name,
        description: `${topic.subjectName} → ${topic.coreName}`,
        action: () => {
          openSubject(topic.subjectId);
          openCore(topic.coreId);
          openTopic(topic.id);
        }
      });
    }
  });

  /* Lessons */

  INDEX.lessons.forEach(item => {
    const searchable = [
      item.title,
      item.description,
      item.subjectName,
      item.coreName,
      item.topicName,
      ...item.objectives,
      ...item.explanation,
      ...item.examples,
      ...item.terms.flat()
    ].join(" ").toLowerCase();

    if (searchable.includes(normalized)) {
      results.push({
        type: "Lesson",
        title: item.title,
        description:
          `${item.subjectName} → ${item.coreName} → ${item.topicName}`,
        action: () => openLesson(item.id)
      });
    }
  });

  elements.subjects.appendChild(
    create("h2", "", `Search Results (${results.length})`)
  );

  if (!results.length) {
    elements.empty.classList.remove("hidden");
    return;
  }

  const grid = create("div", "lesson-grid");

  results.forEach(result => {
    const card = button(
      "",
      "lesson-card",
      result.action
    );

    card.appendChild(
      create("span", "lesson-meta", result.type)
    );

    card.appendChild(
      create("h3", "", result.title)
    );

    card.appendChild(
      create("p", "", result.description)
    );

    grid.appendChild(card);
  });

  elements.subjects.appendChild(grid);
}

/* =========================================================
   16. EVENT LISTENERS
   ========================================================= */

elements.search.addEventListener("input", () => {
  searchCatalogue(elements.search.value);
});

elements.home?.addEventListener("click", () => {
  renderSubjects();
});

elements.breadcrumb.addEventListener("click", event => {
  const target = event.target;

  if (target.tagName === "BUTTON") {
    // Navigation is handled by the individual button callback.
  }
});

/* =========================================================
   17. PUBLIC LEARNING CENTER API
   ========================================================= */

window.PELDRA_LEARNING = {

  catalogue: CATALOGUE,

  statistics: getStatistics,

  search: searchCatalogue,

  openSubject,

  openCore,

  openTopic,

  openLesson,

  getLesson(id) {
    return INDEX.lessons.find(item => item.id === id) || null;
  },

  getSubjects() {
    return CATALOGUE;
  },

  getAllLessons() {
    return INDEX.lessons;
  },

  getCoverage() {
    const stats = getStatistics();

    return {
      ...stats,
      status: "Expandable starter catalogue",
      note: "Coverage must be expanded and verified against defined curricula and subject scopes."
    };
  }

};

/* =========================================================
   18. INITIALIZATION
   ========================================================= */

renderSubjects();

console.log(
  "PELDRA 001 initialized:",
  getStatistics()
);

})();
