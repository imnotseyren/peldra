
/* =====================================================
   PELDRA LEARNING CENTER
   PART 1 — SETUP AND FIRST SIX SUBJECTS
   ===================================================== */

(() => {
  "use strict";

  // -----------------------------------------------------
  // DOM ELEMENTS
  // -----------------------------------------------------

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const learningHome = $("#learning-home");
  const learningDetail = $("#learning-detail");
  const detailContent = $("#learning-detail-content");
  const subjectGrid = $("#subject-grid");
  const globalSearch = $("#global-search");
  const globalResults = $("#global-search-results");
  const backButton = $("#learning-back");

  // -----------------------------------------------------
  // CATALOGUE BUILDERS
  // -----------------------------------------------------

  function makeTopic(name, lessonTitles) {
    return {
      name,
      lessons: lessonTitles.map((title, index) => ({
        id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
        title,
        status: "Needs content"
      }))
    };
  }

  function makeSubject(name, description, topics, sections = null) {
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name,
      description,
      topics: topics.map(topic =>
        typeof topic === "string"
          ? makeTopic(topic, [])
          : topic
      ),
      sections
    };
  }

  // -----------------------------------------------------
  // MAIN SUBJECT CATALOGUE
  // -----------------------------------------------------

  const catalog = [

    // 1. MATHEMATICS

    makeSubject("Mathematics",
      "The study of numbers, patterns, structures, and problem-solving.",
      [
        { name: "Arithmetic", lessons: [
          "Introduction to Numbers", "Whole Numbers",
          "Integers", "Fractions", "Decimals",
          "Percentages", "Ratios and Proportions",
          "Order of Operations", "Factors and Multiples",
          "Prime Numbers", "Rounding and Estimation",
          "Real Numbers"
        ]},
        { name: "Algebra", lessons: [
          "Introduction to Algebra", "Variables and Constants",
          "Algebraic Expressions", "Evaluating Expressions",
          "Simplifying Expressions", "Linear Equations",
          "Inequalities", "Polynomials", "Factoring",
          "Systems of Equations", "Quadratic Equations",
          "Exponents and Radicals", "Functions",
          "Sequences and Series"
        ]},
        { name: "Geometry", lessons: [
          "Introduction to Geometry", "Points, Lines, and Planes",
          "Angles", "Triangles", "Quadrilaterals",
          "Polygons", "Circles", "Perimeter and Circumference",
          "Area", "Surface Area", "Volume",
          "Congruence", "Similarity", "Coordinate Geometry",
          "Geometric Proofs"
        ]},
        { name: "Trigonometry", lessons: [
          "Introduction to Trigonometry", "Right Triangles",
          "Sine, Cosine, and Tangent", "Trigonometric Ratios",
          "Unit Circle", "Trigonometric Identities",
          "Graphs of Trigonometric Functions",
          "Inverse Trigonometric Functions",
          "Applications of Trigonometry"
        ]},
        { name: "Calculus", lessons: [
          "Introduction to Calculus", "Limits",
          "Continuity", "Derivatives", "Differentiation Rules",
          "Applications of Derivatives", "Integrals",
          "Integration Rules", "Definite Integrals",
          "Applications of Integration", "Differential Equations"
        ]},
        { name: "Statistics", lessons: [
          "Introduction to Statistics", "Types of Data",
          "Data Collection", "Sampling",
          "Frequency Distributions", "Mean, Median, and Mode",
          "Range and Variance", "Standard Deviation",
          "Data Visualization", "Correlation",
          "Regression", "Statistical Interpretation"
        ]},
        { name: "Probability", lessons: [
          "Introduction to Probability", "Experiments and Outcomes",
          "Sample Spaces", "Events",
          "Theoretical Probability", "Experimental Probability",
          "Compound Events", "Independent and Dependent Events",
          "Conditional Probability", "Probability Distributions"
        ]}
      ]
    ),

    // 2. SCIENCE

    makeSubject("Science",
      "The systematic study of the natural and physical world.",
      [
        { name: "Biology", lessons: [
          "Introduction to Biology", "Characteristics of Life",
          "Cell Theory", "Cell Structure and Function",
          "Plant and Animal Cells", "Cell Division",
          "Genetics", "DNA and Heredity",
          "Evolution", "Classification of Organisms",
          "Microorganisms", "Human Body Systems",
          "Plant Biology", "Ecology"
        ]},
        { name: "Chemistry", lessons: [
          "Introduction to Chemistry", "Matter and Its Properties",
          "States of Matter", "Atoms and Atomic Structure",
          "Elements and Compounds", "The Periodic Table",
          "Chemical Bonding", "Chemical Formulas",
          "Chemical Reactions", "Balancing Equations",
          "Acids and Bases", "Solutions",
          "Mixtures and Separation", "Stoichiometry"
        ]},
        { name: "Physics", lessons: [
          "Introduction to Physics", "Measurement and Units",
          "Scalars and Vectors", "Distance and Displacement",
          "Speed and Velocity", "Acceleration",
          "Newton's Laws of Motion", "Forces",
          "Work and Energy", "Momentum",
          "Gravity", "Waves", "Sound",
          "Light and Optics", "Electricity and Magnetism"
        ]},
        { name: "Earth Science", lessons: [
          "Introduction to Earth Science", "Earth's Structure",
          "Minerals and Rocks", "Rock Cycle",
          "Plate Tectonics", "Earthquakes",
          "Volcanoes", "Weathering and Erosion",
          "Atmosphere", "Weather and Climate",
          "Oceans", "Natural Hazards"
        ]},
        { name: "Astronomy", lessons: [
          "Introduction to Astronomy", "The Solar System",
          "The Sun", "The Moon", "Earth in Space",
          "Planets", "Stars", "Galaxies",
          "The Milky Way", "Black Holes",
          "The Universe", "Cosmology"
        ]},
        { name: "Environmental Science", lessons: [
          "Introduction to Environmental Science",
          "Ecosystems", "Biodiversity",
          "Food Chains and Food Webs", "Natural Resources",
          "Pollution", "Climate Change",
          "Conservation", "Waste Management",
          "Environmental Sustainability"
        ]}
      ]
    ),

    // 3. HUMANITIES

    makeSubject("Humanities",
      "The study of human history, ideas, cultures, and societies.",
      [
        { name: "History", lessons: [
          "Introduction to History", "Historical Sources",
          "Ancient Civilizations", "Classical Civilizations",
          "Medieval History", "Renaissance",
          "Age of Exploration", "Colonialism and Imperialism",
          "Nationalism", "Revolutions",
          "World War I", "World War II",
          "Cold War", "Modern World History",
          "Philippine History"
        ]},
        { name: "Geography", lessons: [
          "Introduction to Geography", "Maps and Map Reading",
          "Latitude and Longitude", "Continents and Oceans",
          "Landforms", "Bodies of Water",
          "Climate and Weather", "Population Geography",
          "Human Geography", "Economic Geography",
          "Natural Resources", "Geographic Information Systems"
        ]},
        { name: "Philosophy", lessons: [
          "Introduction to Philosophy", "Branches of Philosophy",
          "Logic and Reasoning", "Knowledge and Reality",
          "Ethics", "Political Philosophy",
          "Ancient Greek Philosophy", "Socrates",
          "Plato", "Aristotle", "Thomas Hobbes",
          "John Locke", "Montesquieu", "Jean-Jacques Rousseau"
        ]},
        { name: "Ethics", lessons: [
          "Introduction to Ethics", "Moral Principles",
          "Values and Responsibilities", "Moral Dilemmas",
          "Consequentialism", "Deontology",
          "Virtue Ethics", "Applied Ethics",
          "Professional Ethics", "Digital Ethics"
        ]},
        { name: "Culture", lessons: [
          "Introduction to Culture", "Cultural Identity",
          "Cultural Diversity", "Traditions and Customs",
          "Language and Culture", "Cultural Heritage",
          "Cultural Diffusion", "Globalization and Culture",
          "Cultural Preservation"
        ]},
        { name: "Religious Studies", lessons: [
          "Introduction to Religious Studies",
          "Religion and Society", "Major World Religions",
          "Religious Traditions", "Sacred Texts",
          "Rituals and Practices", "Religion and Culture",
          "Religious Diversity", "Interfaith Understanding"
        ]}
      ]
    ),

    // 4. LANGUAGES & LITERATURE

    makeSubject("Languages & Literature",
      "The study of languages, communication, reading, and writing.",
      [
        { name: "English", lessons: [
          "English Language Fundamentals", "Parts of Speech",
          "Nouns and Pronouns", "Verbs and Tenses",
          "Adjectives and Adverbs", "Sentence Structure",
          "Subject-Verb Agreement", "Punctuation",
          "Vocabulary Development", "Reading Comprehension",
          "Speaking Skills", "Listening Skills"
        ]},
        { name: "Filipino", lessons: [
          "Wikang Filipino", "Bahagi ng Pananalita",
          "Pangngalan at Panghalip", "Pandiwa at Pang-uri",
          "Pagbuo ng Pangungusap", "Wastong Gamit ng Wika",
          "Pagbasa at Pag-unawa", "Pagsulat",
          "Panitikan ng Pilipinas", "Tula",
          "Maikling Kuwento", "Dula",
          "Sanaysay", "Pananaliksik"
        ]},
        { name: "Spanish", lessons: [
          "Spanish Alphabet and Pronunciation",
          "Basic Greetings", "Common Vocabulary",
          "Nouns and Articles", "Pronouns",
          "Present Tense", "Past Tense",
          "Sentence Formation", "Everyday Conversations",
          "Reading and Writing"
        ]},
        { name: "Mandarin Chinese", lessons: [
          "Introduction to Mandarin", "Pinyin",
          "Tones and Pronunciation", "Basic Characters",
          "Greetings", "Numbers and Dates",
          "Common Vocabulary", "Sentence Structure",
          "Basic Conversations", "Reading and Writing"
        ]},
        { name: "Linguistics", lessons: [
          "Introduction to Linguistics", "Phonetics",
          "Phonology", "Morphology", "Syntax",
          "Semantics", "Pragmatics", "Sociolinguistics",
          "Language Acquisition", "Language Change"
        ]},
        { name: "Literature", lessons: [
          "Introduction to Literature", "Literary Genres",
          "Poetry", "Drama", "Fiction",
          "Nonfiction", "Literary Devices",
          "Figures of Speech", "Literary Analysis",
          "World Literature", "Philippine Literature"
        ]},
        { name: "Writing and Communication", lessons: [
          "Writing Fundamentals", "Paragraph Development",
          "Essay Writing", "Narrative Writing",
          "Descriptive Writing", "Expository Writing",
          "Argumentative Writing", "Research Writing",
          "Technical Writing", "Public Speaking",
          "Interpersonal Communication"
        ]}
      ]
    ),

    // 5. ARTS & CULTURE

    makeSubject("Arts & Culture",
      "The study and practice of creative expression and cultural works.",
      [
        { name: "Visual Arts", lessons: [
          "Introduction to Visual Arts", "Elements of Art",
          "Principles of Design", "Drawing Fundamentals",
          "Painting", "Sculpture", "Printmaking",
          "Color Theory", "Perspective",
          "Composition", "Mixed Media"
        ]},
        { name: "Music", lessons: [
          "Introduction to Music", "Elements of Music",
          "Musical Notation", "Rhythm and Tempo",
          "Melody and Harmony", "Musical Instruments",
          "Music Theory", "Music History",
          "World Music", "Music Appreciation"
        ]},
        { name: "Dance", lessons: [
          "Introduction to Dance", "Elements of Dance",
          "Movement and Rhythm", "Folk Dance",
          "Classical Dance", "Modern Dance",
          "Contemporary Dance", "Dance Composition",
          "Dance History"
        ]},
        { name: "Theater", lessons: [
          "Introduction to Theater", "Elements of Drama",
          "Acting Fundamentals", "Stagecraft",
          "Scriptwriting", "Directing",
          "Theater Production", "World Theater",
          "Philippine Theater"
        ]},
        { name: "Film", lessons: [
          "Introduction to Film", "Film History",
          "Film Genres", "Cinematography",
          "Camera Techniques", "Film Editing",
          "Screenwriting", "Sound Design",
          "Film Analysis", "Documentary Film"
        ]},
        { name: "Photography", lessons: [
          "Introduction to Photography", "Camera Fundamentals",
          "Exposure", "Aperture", "Shutter Speed",
          "ISO", "Composition", "Lighting",
          "Portrait Photography", "Landscape Photography",
          "Photo Editing"
        ]},
        { name: "Art History", lessons: [
          "Introduction to Art History", "Ancient Art",
          "Classical Art", "Medieval Art", "Renaissance Art",
          "Baroque Art", "Modern Art",
          "Contemporary Art", "Asian Art",
          "Philippine Art History"
        ]}
      ]
    ),

    // 6. TECHNOLOGY & COMPUTING

    makeSubject("Technology & Computing",
      "The study of computers, digital systems, and technological innovation.",
      [
        { name: "Computer Science", lessons: [
          "Introduction to Computer Science",
          "Computer Hardware", "Computer Software",
          "Operating Systems", "Data Representation",
          "Algorithms", "Data Structures",
          "Computer Architecture", "Databases",
          "Computer Networks", "Software Engineering"
        ]},
        { name: "Programming", lessons: [
          "Introduction to Programming", "Programming Logic",
          "Variables and Data Types", "Operators",
          "Conditional Statements", "Loops",
          "Functions", "Arrays and Objects",
          "Debugging", "Object-Oriented Programming",
          "Web Development", "HTML Fundamentals",
          "CSS Fundamentals", "JavaScript Fundamentals"
        ]},
        { name: "Artificial Intelligence", lessons: [
          "Introduction to Artificial Intelligence",
          "AI Fundamentals", "Machine Learning",
          "Neural Networks", "Deep Learning",
          "Natural Language Processing", "Computer Vision",
          "Generative AI", "AI Ethics",
          "Responsible AI"
        ]},
        { name: "Cybersecurity", lessons: [
          "Introduction to Cybersecurity", "Digital Safety",
          "Common Cyber Threats", "Malware Awareness",
          "Phishing Awareness", "Password Security",
          "Network Security", "Data Privacy",
          "Encryption Fundamentals", "Cyber Ethics"
        ]},
        { name: "Robotics", lessons: [
          "Introduction to Robotics", "Robot Components",
          "Sensors", "Actuators", "Microcontrollers",
          "Robot Programming", "Automation",
          "Control Systems", "Robotics Applications"
        ]},
        { name: "Information Technology", lessons: [
          "Introduction to Information Technology",
          "IT Systems", "Computer Maintenance",
          "Technical Support", "Cloud Computing",
          "Information Systems", "IT Infrastructure",
          "Data Management", "Digital Transformation"
        ]}
      ]
    )

  ];

  // PART 1 ENDS HERE.
  // PART 2 CONTINUES DIRECTLY BELOW.
 
  /* =====================================================
     REMAINING SUBJECTS
     ===================================================== */

  catalog.push(

    makeSubject("Engineering & Applied Sciences",
      "Applying mathematics and science to design and improve systems.",
      [
        { name: "Civil Engineering", lessons: [
          "Introduction to Civil Engineering", "Engineering Mathematics",
          "Statics", "Mechanics of Materials", "Structural Analysis",
          "Construction Materials", "Surveying",
          "Geotechnical Engineering", "Transportation Engineering",
          "Hydraulics", "Water Resources", "Construction Management"
        ]},
        { name: "Mechanical Engineering", lessons: [
          "Introduction to Mechanical Engineering", "Engineering Mechanics",
          "Thermodynamics", "Fluid Mechanics", "Heat Transfer",
          "Mechanisms", "Machine Design", "Manufacturing Processes",
          "Materials Science", "Mechanical Systems"
        ]},
        { name: "Electrical Engineering", lessons: [
          "Electrical Fundamentals", "Voltage and Current",
          "Resistance and Ohm's Law", "Circuit Analysis",
          "Alternating Current", "Direct Current",
          "Electrical Machines", "Power Systems",
          "Electrical Safety", "Renewable Electrical Systems"
        ]},
        { name: "Electronics Engineering", lessons: [
          "Electronic Components", "Semiconductors", "Diodes",
          "Transistors", "Digital Electronics", "Analog Electronics",
          "Logic Gates", "Microprocessors", "Microcontrollers",
          "Sensors and Instrumentation"
        ]},
        { name: "Aerospace Engineering", lessons: [
          "Introduction to Aerospace Engineering", "Aerodynamics",
          "Aircraft Structures", "Aircraft Propulsion",
          "Flight Mechanics", "Avionics", "Spacecraft Systems",
          "Orbital Mechanics", "Aerospace Materials"
        ]},
        { name: "Materials Engineering", lessons: [
          "Introduction to Materials Science", "Material Properties",
          "Metals and Alloys", "Polymers", "Ceramics", "Composites",
          "Material Testing", "Corrosion", "Nanomaterials",
          "Sustainable Materials"
        ]}
      ]
    ),

    makeSubject("Social Sciences",
      "The study of human behavior, societies, and institutions.",
      [
        { name: "Psychology", lessons: [
          "Introduction to Psychology", "Branches of Psychology",
          "Research Methods", "Biological Psychology",
          "Cognitive Psychology", "Learning and Memory",
          "Developmental Psychology", "Social Psychology",
          "Personality", "Emotion and Motivation",
          "Psychological Assessment", "Mental Health Literacy"
        ]},
        { name: "Sociology", lessons: [
          "Introduction to Sociology", "Society and Culture",
          "Social Institutions", "Socialization", "Social Groups",
          "Social Stratification", "Social Inequality",
          "Family and Society", "Education and Society",
          "Social Change", "Globalization"
        ]},
        { name: "Anthropology", lessons: [
          "Introduction to Anthropology", "Cultural Anthropology",
          "Biological Anthropology", "Archaeology",
          "Linguistic Anthropology", "Human Evolution",
          "Cultural Relativism", "Kinship and Family",
          "Material Culture", "Anthropological Research"
        ]},
        { name: "Political Science", lessons: [
          "Introduction to Political Science", "Government Systems",
          "Democracy", "Constitutionalism", "Political Ideologies",
          "Political Institutions", "Elections and Representation",
          "Public Policy", "Political Participation",
          "Governance", "Comparative Politics"
        ]},
        { name: "International Relations", lessons: [
          "Introduction to International Relations",
          "States and Sovereignty", "Diplomacy",
          "International Organizations", "United Nations",
          "International Law", "Foreign Policy",
          "International Conflict", "Global Cooperation",
          "International Development"
        ]}
      ]
    ),

    makeSubject("Business & Economics",
      "The study of markets, organizations, money, and entrepreneurship.",
      [
        { name: "Economics", lessons: [
          "Introduction to Economics", "Scarcity and Choice",
          "Opportunity Cost", "Supply and Demand",
          "Market Equilibrium", "Elasticity", "Production and Costs",
          "Market Structures", "Macroeconomics",
          "Gross Domestic Product", "Inflation", "Unemployment",
          "Fiscal Policy", "Monetary Policy", "International Trade",
          "Economic Development"
        ]},
        { name: "Accounting", lessons: [
          "Introduction to Accounting", "Accounting Principles",
          "Assets, Liabilities, and Equity",
          "The Accounting Equation", "Debits and Credits",
          "Journal Entries", "Ledgers", "Trial Balance",
          "Financial Statements", "Income Statement",
          "Balance Sheet", "Cash Flow Statement", "Budgeting"
        ]},
        { name: "Finance", lessons: [
          "Introduction to Finance", "Personal Finance",
          "Saving and Budgeting", "Banking Fundamentals",
          "Interest", "Loans and Credit", "Financial Planning",
          "Risk and Return", "Investing Fundamentals",
          "Insurance", "Financial Literacy"
        ]},
        { name: "Entrepreneurship", lessons: [
          "Introduction to Entrepreneurship",
          "Identifying Opportunities", "Business Ideas",
          "Market Research", "Business Models", "Business Plans",
          "Product Development", "Pricing", "Startup Management",
          "Business Ethics", "Social Entrepreneurship"
        ]},
        { name: "Management and Marketing", lessons: [
          "Principles of Management", "Planning and Organizing",
          "Leadership", "Decision Making",
          "Human Resource Management", "Marketing Fundamentals",
          "Market Segmentation", "Branding", "Digital Marketing",
          "Customer Relationships", "Operations Management",
          "Project Management"
        ]}
      ]
    ),

    makeSubject("Agriculture & Environment",
      "The study of food production, natural resources, and sustainability.",
      [
        { name: "Agriculture", lessons: [
          "Introduction to Agriculture", "Agricultural Systems",
          "Crop Production", "Soil Science", "Plant Propagation",
          "Irrigation", "Pest Management", "Sustainable Farming",
          "Livestock Production", "Aquaculture",
          "Agricultural Technology", "Food Security"
        ]},
        { name: "Forestry", lessons: [
          "Introduction to Forestry", "Forest Ecosystems",
          "Tree Biology", "Forest Management",
          "Forest Conservation", "Deforestation",
          "Reforestation", "Agroforestry", "Forest Resources"
        ]},
        { name: "Ecology", lessons: [
          "Introduction to Ecology", "Levels of Ecological Organization",
          "Population Ecology", "Community Ecology",
          "Ecosystem Ecology", "Energy Flow",
          "Biogeochemical Cycles", "Biodiversity",
          "Ecological Succession", "Conservation Biology"
        ]},
        { name: "Sustainability", lessons: [
          "Introduction to Sustainability",
          "Sustainable Development Goals", "Renewable Resources",
          "Circular Economy", "Sustainable Cities",
          "Sustainable Consumption", "Climate Adaptation",
          "Environmental Management", "Sustainability Assessment"
        ]},
        { name: "Natural Resources", lessons: [
          "Types of Natural Resources", "Water Resources",
          "Land Resources", "Mineral Resources", "Energy Resources",
          "Resource Conservation", "Resource Management",
          "Environmental Impact"
        ]}
      ]
    ),

    makeSubject("Technical & Vocational Studies",
      "Practical and career-focused learning in skilled trades and services.",
      [
        { name: "Automotive", lessons: [
          "Automotive Fundamentals", "Vehicle Systems",
          "Engine Fundamentals", "Cooling Systems",
          "Lubrication Systems", "Electrical Systems",
          "Brake Systems", "Steering and Suspension",
          "Vehicle Maintenance", "Automotive Diagnostics",
          "Automotive Safety"
        ]},
        { name: "Plumbing", lessons: [
          "Introduction to Plumbing", "Plumbing Tools and Materials",
          "Water Supply Systems", "Drainage Systems",
          "Pipe Types and Fittings", "Plumbing Fixtures",
          "Plumbing Plans", "Maintenance and Troubleshooting",
          "Plumbing Safety"
        ]},
        { name: "Woodworking", lessons: [
          "Introduction to Woodworking", "Types of Wood",
          "Wood Properties", "Woodworking Tools",
          "Measuring and Marking", "Cutting and Shaping",
          "Wood Joints", "Furniture Construction",
          "Wood Finishing", "Workshop Safety"
        ]},
        { name: "Construction", lessons: [
          "Construction Fundamentals", "Construction Materials",
          "Technical Drawing", "Blueprint Reading",
          "Building Components", "Basic Masonry",
          "Concrete Fundamentals", "Construction Planning",
          "Construction Safety", "Sustainable Construction"
        ]},
        { name: "Hospitality and Tourism", lessons: [
          "Introduction to Hospitality", "Customer Service",
          "Front Office Operations", "Housekeeping",
          "Food Service Fundamentals", "Food Safety",
          "Tourism Fundamentals", "Travel Operations",
          "Event Management", "Hospitality Management"
        ]},
        { name: "Electrical Installation", lessons: [
          "Electrical Safety", "Electrical Tools",
          "Electrical Materials", "Basic Wiring Concepts",
          "Electrical Plans", "Electrical Installation Principles",
          "Circuit Protection", "Electrical Maintenance",
          "Electrical Testing Fundamentals"
        ]}
      ]
    )
  );

  /* =====================================================
     HEALTH & PHYSICAL EDUCATION
     Separate sections as requested.
     ===================================================== */

  const healthTopics = [
    makeTopic("Human Anatomy", [
      "Introduction to Human Anatomy", "Levels of Organization",
      "Skeletal System", "Muscular System", "Nervous System",
      "Circulatory System", "Respiratory System",
      "Digestive System", "Urinary System", "Endocrine System",
      "Immune System", "Integumentary System"
    ]),
    makeTopic("Nutrition", [
      "Introduction to Nutrition", "Macronutrients",
      "Micronutrients", "Carbohydrates", "Proteins", "Fats",
      "Vitamins and Minerals", "Hydration", "Food Labels",
      "Balanced Nutrition", "Food Safety"
    ]),
    makeTopic("Personal Health", [
      "Personal Hygiene", "Sleep and Rest",
      "Healthy Daily Habits", "Disease Prevention",
      "Communicable Diseases", "Noncommunicable Diseases",
      "First Aid Awareness", "Personal Safety"
    ]),
    makeTopic("Public Health", [
      "Introduction to Public Health", "Community Health",
      "Health Promotion", "Disease Prevention",
      "Epidemiology Fundamentals", "Environmental Health",
      "Health Systems", "Health Education"
    ]),
    makeTopic("Mental and Social Well-being", [
      "Understanding Emotions", "Stress Management",
      "Healthy Relationships", "Communication Skills",
      "Decision Making", "Personal Boundaries",
      "Social Support", "Digital Well-being"
    ]),
    makeTopic("Human Development", [
      "Introduction to Human Development",
      "Stages of Development", "Physical Development",
      "Cognitive Development", "Emotional Development",
      "Social Development", "Adolescent Development",
      "Aging and Development"
    ])
  ];

  const peTopics = [
    makeTopic("Physical Fitness", [
      "Introduction to Physical Fitness", "Health-Related Fitness",
      "Skill-Related Fitness", "Cardiorespiratory Endurance",
      "Muscular Strength", "Muscular Endurance", "Flexibility",
      "Body Composition", "Fitness Assessment",
      "Physical Activity Planning"
    ]),
    makeTopic("Movement Fundamentals", [
      "Fundamental Movement Skills", "Locomotor Movements",
      "Non-Locomotor Movements", "Manipulative Skills",
      "Balance and Coordination", "Agility",
      "Spatial Awareness", "Movement Patterns"
    ]),
    makeTopic("Individual and Dual Sports", [
      "Badminton", "Table Tennis", "Tennis", "Track and Field",
      "Swimming", "Gymnastics", "Martial Arts"
    ]),
    makeTopic("Team Sports", [
      "Volleyball", "Basketball", "Football", "Soccer",
      "Baseball and Softball", "Teamwork and Sportsmanship",
      "Game Strategies"
    ]),
    makeTopic("Dance and Rhythmic Activities", [
      "Rhythm and Movement", "Folk Dance", "Traditional Dance",
      "Aerobic Dance", "Creative Movement", "Dance Fitness"
    ]),
    makeTopic("Outdoor and Recreational Activities", [
      "Outdoor Recreation", "Hiking Fundamentals",
      "Camping Awareness", "Outdoor Safety",
      "Recreational Games", "Active Leisure"
    ])
  ];

  const healthSubject = catalog.find(
    s => s.name === "Health & Physical Education"
  );

  if (healthSubject) {
    healthSubject.sections = ["Health", "Physical Education"];
  }

  /* =====================================================
     HEALTH SECTION TOPICS
     ===================================================== */

  const sectionTopics = {
    "Health": healthTopics,
    "Physical Education": peTopics
  };

  // PART 2 ENDS HERE.
  // PART 3 CONTINUES INSIDE THE SAME FUNCTION.

  /* =====================================================
     PELDRA LEARNING CENTER
     PART 3 — CONTENT, SEARCH, NAVIGATION
     ===================================================== */

  // -----------------------------------------------------
  // ADD HEALTH & PHYSICAL EDUCATION
  // -----------------------------------------------------

  const healthSubject = makeSubject(
    "Health & Physical Education",
    "Learning about personal health, physical activity, and well-being.",
    [],
    ["Health", "Physical Education"]
  );

  catalog.push(healthSubject);

  // -----------------------------------------------------
  // LESSON CONTENT LIBRARY
  // These are the first authored lessons.
  // Other catalogue lessons remain marked as needing content.
  // -----------------------------------------------------

  const contentLibrary = {

    "Introduction to Algebra": {
      introduction: "Algebra is a branch of mathematics that uses letters, symbols, and numbers to represent unknown values and relationships.",
      explanation: "Letters are called variables. They represent values that may be unknown or may change. An algebraic expression combines numbers, variables, and mathematical operations.",
      example: "If x + 5 = 12, subtract 5 from both sides. Therefore, x = 7.",
      keyTerms: [
        ["Variable", "A letter or symbol representing a value."],
        ["Expression", "Numbers and variables combined using operations."],
        ["Equation", "A mathematical statement showing two expressions are equal."]
      ],
      activity: "Solve these equations: x + 3 = 10, y - 4 = 8, and 2a = 16.",
      references: [
        ["Khan Academy — Algebra", "https://www.khanacademy.org/math/algebra"]
      ]
    },

    "The Scientific Method": {
      introduction: "The scientific method is a systematic approach to investigating questions and studying the natural world.",
      explanation: "Scientific investigations commonly involve observations, questions, hypotheses, experiments, evidence, and conclusions. Scientists may repeat or adjust these steps as new evidence appears.",
      example: "A student notices that a plant near a window grows differently from a plant in a darker area. The student forms a hypothesis about light and designs an investigation.",
      keyTerms: [
        ["Observation", "Information gathered using senses or instruments."],
        ["Hypothesis", "A testable proposed explanation."],
        ["Evidence", "Information used to support or challenge an explanation."]
      ],
      activity: "Think of a question about your surroundings. Write a testable hypothesis and identify the evidence you would collect.",
      references: [
        ["NASA Science", "https://science.nasa.gov/"]
      ]
    },

    "Introduction to Biology": {
      introduction: "Biology is the scientific study of living organisms and their interactions with the environment.",
      explanation: "Biologists study life at different levels, including cells, organisms, populations, ecosystems, and the biosphere. Biology includes genetics, ecology, anatomy, and microbiology.",
      example: "Studying how leaves capture sunlight helps explain how plants obtain energy.",
      keyTerms: [
        ["Organism", "An individual living thing."],
        ["Cell", "The basic structural and functional unit of life."],
        ["Ecosystem", "Organisms interacting with their environment."]
      ],
      activity: "Choose a living organism. Identify its basic needs and describe how it interacts with its environment.",
      references: [
        ["OpenStax — Biology 2e", "https://openstax.org/details/books/biology-2e"]
      ]
    },

    "Introduction to Physics": {
      introduction: "Physics studies matter, energy, motion, forces, and the fundamental rules of the natural world.",
      explanation: "Physics helps explain everyday events such as objects falling, light traveling, sound moving, and electricity powering devices.",
      example: "When a ball rolls across a floor, friction affects how its motion changes.",
      keyTerms: [
        ["Force", "A push or pull that can change an object's motion."],
        ["Energy", "The capacity to cause change or do work."],
        ["Motion", "A change in an object's position over time."]
      ],
      activity: "Observe a moving object. Describe its direction, speed, and what forces might affect its movement.",
      references: [
        ["OpenStax — Physics", "https://openstax.org/subjects/science"]
      ]
    },

    "Introduction to Chemistry": {
      introduction: "Chemistry is the study of matter, its properties, composition, and changes.",
      explanation: "Chemists investigate atoms, elements, compounds, mixtures, and chemical reactions. Chemistry helps explain materials and processes in everyday life.",
      example: "Iron can react with oxygen and moisture to form rust.",
      keyTerms: [
        ["Matter", "Anything that has mass and occupies space."],
        ["Atom", "A basic unit of an element."],
        ["Compound", "A substance made from elements chemically combined."]
      ],
      activity: "List five materials around you. Describe one observable physical property of each.",
      references: [
        ["OpenStax — Chemistry", "https://openstax.org/subjects/science"]
      ]
    },

    "Introduction to Geometry": {
      introduction: "Geometry is the branch of mathematics concerned with shapes, sizes, positions, and spatial relationships.",
      explanation: "Geometry studies points, lines, angles, surfaces, and three-dimensional objects. It is used in construction, design, art, and many scientific fields.",
      example: "A triangle has three sides and three interior angles. In Euclidean geometry, its interior angles add up to 180 degrees.",
      keyTerms: [
        ["Point", "An exact location in space."],
        ["Line", "A straight path extending infinitely in both directions."],
        ["Polygon", "A closed two-dimensional shape made of straight line segments."]
      ],
      activity: "Find three geometric shapes in your surroundings. Identify their properties.",
      references: [
        ["Khan Academy — Geometry", "https://www.khanacademy.org/math/geometry"]
      ]
    },

    "Introduction to Programming": {
      introduction: "Programming is the process of creating instructions that a computer can execute.",
      explanation: "Programmers use programming languages to create software, websites, games, and automated systems. Programs often use variables, conditions, loops, and functions.",
      example: "A simple instruction such as `console.log('Hello!')` tells JavaScript to display a message in the console.",
      keyTerms: [
        ["Program", "A set of instructions a computer can execute."],
        ["Variable", "A named place to store information."],
        ["Algorithm", "A sequence of steps for solving a problem."]
      ],
      activity: "Write down five ordered steps for completing an everyday task. Think of them as an algorithm.",
      references: [
        ["MDN — JavaScript Guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"]
      ]
    },

    "Introduction to History": {
      introduction: "History is the study of the past through evidence and interpretation.",
      explanation: "Historians examine primary and secondary sources to understand events, people, societies, and changes over time. Historical interpretations may change when new evidence is discovered.",
      example: "A historical letter written during a major event is a primary source. A textbook discussing that letter is a secondary source.",
      keyTerms: [
        ["Primary Source", "Evidence created during the period being studied."],
        ["Secondary Source", "An account that interprets or discusses historical evidence."],
        ["Chronology", "The arrangement of events in time order."]
      ],
      activity: "Choose a historical event. Identify one possible primary source and one secondary source.",
      references: [
        ["Library of Congress — Research Guides", "https://www.loc.gov/"]
      ]
    },

    "Personal Hygiene": {
      introduction: "Personal hygiene refers to everyday practices that help maintain cleanliness and support health.",
      explanation: "Practices such as handwashing, dental care, bathing, and keeping clothes clean can help reduce the spread of germs and support personal well-being.",
      example: "Washing hands with soap and clean running water is an important way to reduce the spread of many germs.",
      keyTerms: [
        ["Hygiene", "Practices that help maintain cleanliness and health."],
        ["Germs", "Microorganisms that may include disease-causing organisms."],
        ["Prevention", "Actions taken to reduce the chance of a problem."]
      ],
      activity: "Create a simple daily hygiene checklist that includes handwashing and dental care.",
      references: [
        ["World Health Organization", "https://www.who.int/health-topics"]
      ]
    }

  };

  // -----------------------------------------------------
  // CONNECT CONTENT TO LESSON RECORDS
  // -----------------------------------------------------

  function connectLessonContent() {
    catalog.forEach(subject => {
      subject.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const content = contentLibrary[lesson.title];

          if (content) {
            lesson.content = content;
            lesson.status = "Available";
          }
        });
      });
    });

    Object.entries(sectionTopics).forEach(([section, topics]) => {
      topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const content = contentLibrary[lesson.title];

          if (content) {
            lesson.content = content;
            lesson.status = "Available";
          }
        });
      });
    });
  }

  connectLessonContent();

  // -----------------------------------------------------
  // APPLICATION STATE
  // -----------------------------------------------------

  let currentView = {
    type: "home"
  };

  const historyStack = [];

  function navigate(view) {
    historyStack.push(currentView);
    currentView = view;
    render();
  }

  function goBack() {
    if (historyStack.length > 0) {
      currentView = historyStack.pop();
      render();
    } else {
      currentView = { type: "home" };
      render();
    }
  }

  // -----------------------------------------------------
  // SAFE ELEMENT HELPERS
  // -----------------------------------------------------

  function element(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
  }

  function clear(node) {
    if (node) node.replaceChildren();
  }

  function addText(parent, tag, className, text) {
    const node = element(tag, className, text);
    parent.appendChild(node);
    return node;
  }

  function makeButton(text, className, callback) {
    const button = element("button", className, text);
    button.type = "button";
    button.addEventListener("click", callback);
    return button;
  }

  // -----------------------------------------------------
  // VISIBILITY
  // -----------------------------------------------------

  function showHome() {
    if (learningHome) learningHome.hidden = false;
    if (learningDetail) learningDetail.hidden = true;
    if (globalResults) globalResults.hidden = false;
  }

  function showDetail() {
    if (learningHome) learningHome.hidden = true;
    if (learningDetail) learningDetail.hidden = false;
    if (globalResults) globalResults.hidden = true;
  }

  // -----------------------------------------------------
  // COVERAGE INFORMATION
  // -----------------------------------------------------

  function getAllLessons() {
    const lessons = [];

    catalog.forEach(subject => {
      subject.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          lessons.push(lesson);
        });
      });
    });

    Object.values(sectionTopics).forEach(topics => {
      topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          lessons.push(lesson);
        });
      });
    });

    return lessons;
  }

  function getCoverage() {
    const lessons = getAllLessons();
    const available = lessons.filter(
      lesson => lesson.status === "Available"
    ).length;

    return {
      total: lessons.length,
      available,
      planned: lessons.length - available
    };
  }

  // -----------------------------------------------------
  // HOME — SUBJECT LIST
  // -----------------------------------------------------

  function renderHome() {
    showHome();

    if (!subjectGrid) return;

    clear(subjectGrid);

    catalog.forEach(subject => {
      const card = makeButton(
        "",
        "subject-card",
        () => navigate({
          type: "subject",
          subject
        })
      );

      addText(card, "h3", "", subject.name);
      addText(card, "p", "", subject.description);

      const topicCount = subject.name === "Health & Physical Education"
        ? healthTopics.length + peTopics.length
        : subject.topics.length;

      const lessonCount = subject.name === "Health & Physical Education"
        ? [...healthTopics, ...peTopics].reduce(
            (sum, topic) => sum + topic.lessons.length, 0
          )
        : subject.topics.reduce(
            (sum, topic) => sum + topic.lessons.length, 0
          );

      addText(
        card,
        "small",
        "",
        `${topicCount} topics · ${lessonCount} lessons`
      );

      subjectGrid.appendChild(card);
    });

    if (detailContent) clear(detailContent);
  }

  // -----------------------------------------------------
  // TOPIC LIST
  // -----------------------------------------------------

  function renderTopicList(subject, topics, section = null) {
    showDetail();
    if (!detailContent) return;

    clear(detailContent);

    addText(detailContent, "h2", "", section || subject.name);

    addText(
      detailContent,
      "p",
      "",
      section
        ? `Explore ${section} topics and their lessons.`
        : subject.description
    );

    const search = element("input", "learning-scope-search");
    search.type = "search";
    search.placeholder = "Search topics and lessons...";
    search.setAttribute("aria-label", "Search topics and lessons");

    detailContent.appendChild(search);

    const list = element("div", "topic-list");
    detailContent.appendChild(list);

    function drawTopics(query = "") {
      clear(list);

      const normalized = query.trim().toLowerCase();

      const filtered = topics.filter(topic => {
        const topicMatches = topic.name.toLowerCase().includes(normalized);
        const lessonMatches = topic.lessons.some(lesson =>
          lesson.title.toLowerCase().includes(normalized)
        );

        return !normalized || topicMatches || lessonMatches;
      });

      if (!filtered.length) {
        addText(list, "p", "", "No matching topics or lessons found.");
        return;
      }

      filtered.forEach(topic => {
        const card = makeButton(
          "",
          "topic-card",
          () => navigate({
            type: "topic",
            subject,
            topic,
            section
          })
        );

        addText(card, "h3", "", topic.name);
        addText(
          card,
          "p",
          "",
          `${topic.lessons.length} lessons`
        );

        list.appendChild(card);
      });
    }

    search.addEventListener("input", () => {
      drawTopics(search.value);
    });

    drawTopics();
  }

  // -----------------------------------------------------
  // SUBJECT PAGE
  // -----------------------------------------------------

  function renderSubject(subject) {
    if (subject.name === "Health & Physical Education") {
      showDetail();
      if (!detailContent) return;

      clear(detailContent);

      addText(detailContent, "h2", "", subject.name);
      addText(
        detailContent,
        "p",
        "",
        "Choose a section to explore."
      );

      ["Health", "Physical Education"].forEach(section => {
        const button = makeButton(
          "",
          "topic-card",
          () => navigate({
            type: "section",
            subject,
            section
          })
        );

        addText(button, "h3", "", section);

        addText(
          button,
          "p",
          "",
          section === "Health"
            ? "Personal health, anatomy, nutrition, and well-being."
            : "Physical fitness, sports, movement, and recreation."
        );

        detailContent.appendChild(button);
      });

      return;
    }

    renderTopicList(subject, subject.topics);
  }

  // -----------------------------------------------------
  // TOPIC PAGE — INDIVIDUAL LESSONS
  // -----------------------------------------------------

  function renderTopic(subject, topic, section = null) {
    showDetail();
    if (!detailContent) return;

    clear(detailContent);

    addText(detailContent, "h2", "", topic.name);
    addText(
      detailContent,
      "p",
      "",
      `Subject: ${subject.name}${section ? " · " + section : ""}`
    );

    const search = element("input", "learning-scope-search");
    search.type = "search";
    search.placeholder = "Search lessons in this topic...";
    search.setAttribute("aria-label", "Search lessons in this topic");

    detailContent.appendChild(search);

    const list = element("div", "discipline-list");
    detailContent.appendChild(list);

    function drawLessons(query = "") {
      clear(list);

      const normalized = query.trim().toLowerCase();

      const filtered = topic.lessons.filter(lesson =>
        lesson.title.toLowerCase().includes(normalized)
      );

      if (!filtered.length) {
        addText(list, "p", "", "No matching lessons found.");
        return;
      }

      filtered.forEach(lesson => {
        const button = makeButton(
          "",
          "lesson-item",
          () => navigate({
            type: "lesson",
            subject,
            topic,
            lesson,
            section
          })
        );

        addText(button, "strong", "", lesson.title);

        addText(
          button,
          "small",
          "",
          lesson.status === "Available"
            ? "Lesson available"
            : "Content planned"
        );

        list.appendChild(button);
      });
    }

    search.addEventListener("input", () => {
      drawLessons(search.value);
    });

    drawLessons();
  }

  // -----------------------------------------------------
  // LESSON PAGE
  // -----------------------------------------------------

  function renderLesson(view) {
    showDetail();
    if (!detailContent) return;

    clear(detailContent);

    const { subject, topic, lesson } = view;

    addText(detailContent, "h2", "", lesson.title);

    addText(
      detailContent,
      "p",
      "lesson-meta",
      `${subject.name} · ${topic.name}`
    );

    if (!lesson.content) {
      addText(
        detailContent,
        "p",
        "lesson-meta",
        "Content status: Needs content"
      );

      addText(
        detailContent,
        "p",
        "",
        "This lesson is included in the PELDRA catalogue, but its learning material has not been written and reviewed yet."
      );

      addText(
        detailContent,
        "p",
        "",
        "It will be developed with an introduction, explanation, examples, key terms, learning activities, and trusted references."
      );

      return;
    }

    const content = lesson.content;

    addText(detailContent, "p", "lesson-meta", "Available lesson");

    addText(detailContent, "h3", "", "Introduction");
    addText(detailContent, "p", "lesson-content", content.introduction);

    addText(detailContent, "h3", "", "Explanation");
    addText(detailContent, "p", "lesson-content", content.explanation);

    addText(detailContent, "h3", "", "Example");
    addText(detailContent, "p", "lesson-example", content.example);

    addText(detailContent, "h3", "", "Key Terms");

    const terms = element("div", "lesson-terms");

    content.keyTerms.forEach(([term, definition]) => {
      const item = element("div", "lesson-term");

      addText(item, "strong", "", term);
      addText(item, "p", "", definition);

      terms.appendChild(item);
    });

    detailContent.appendChild(terms);

    addText(detailContent, "h3", "", "Practice Activity");
    addText(detailContent, "p", "", content.activity);

    addText(detailContent, "h3", "", "References");

    content.references.forEach(([label, url]) => {
      const link = element("a", "", label);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      detailContent.appendChild(link);
      detailContent.appendChild(document.createElement("br"));
    });
  }

  // -----------------------------------------------------
  // GLOBAL SEARCH
  // -----------------------------------------------------

  function searchAll(query) {
    const normalized = query.trim().toLowerCase();

    if (!normalized) return [];

    const results = [];

    catalog.forEach(subject => {
      const topics = subject.name === "Health & Physical Education"
        ? []
        : subject.topics;

      topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const searchable = [
            subject.name,
            topic.name,
            lesson.title
          ].join(" ").toLowerCase();

          if (searchable.includes(normalized)) {
            results.push({
              subject,
              topic,
              lesson
            });
          }
        });
      });
    });

    Object.entries(sectionTopics).forEach(([section, topics]) => {
      topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const searchable = [
            "Health & Physical Education",
            section,
            topic.name,
            lesson.title
          ].join(" ").toLowerCase();

          if (searchable.includes(normalized)) {
            results.push({
              subject: healthSubject,
              topic,
              lesson,
              section
            });
          }
        });
      });
    });

    return results;
  }

  function renderGlobalSearch(query) {
    if (!globalResults) return;

    clear(globalResults);

    const normalized = query.trim();

    if (!normalized) {
      globalResults.hidden = true;
      return;
    }

    globalResults.hidden = false;

    addText(globalResults, "h3", "", "Search Results");

    const results = searchAll(normalized);

    if (!results.length) {
      addText(globalResults, "p", "", "No matching lessons found.");
      return;
    }

    addText(
      globalResults,
      "p",
      "",
      `${results.length} matching lessons`
    );

    results.forEach(result => {
      const button = makeButton(
        "",
        "lesson-item",
        () => navigate({
          type: "lesson",
          ...result
        })
      );

      addText(button, "strong", "", result.lesson.title);

      addText(
        button,
        "small",
        "",
        `${result.subject.name} · ${result.topic.name}`
      );

      globalResults.appendChild(button);
    });
  }

  // -----------------------------------------------------
  // MAIN RENDER FUNCTION
  // -----------------------------------------------------

  function render() {
    if (backButton) {
      backButton.hidden = currentView.type === "home";
    }

    if (currentView.type === "home") {
      renderHome();
      return;
    }

    if (currentView.type === "subject") {
      renderSubject(currentView.subject);
      return;
    }

    if (currentView.type === "section") {
      renderTopicList(
        currentView.subject,
        sectionTopics[currentView.section] || [],
        currentView.section
      );
      return;
    }

    if (currentView.type === "topic") {
      renderTopic(
        currentView.subject,
        currentView.topic,
        currentView.section
      );
      return;
    }

    if (currentView.type === "lesson") {
      renderLesson(currentView);
    }
  }

  // -----------------------------------------------------
  // EVENT LISTENERS
  // -----------------------------------------------------

  if (backButton) {
    backButton.addEventListener("click", goBack);
  }

  if (globalSearch) {
    globalSearch.addEventListener("input", () => {
      renderGlobalSearch(globalSearch.value);
    });
  }

  // -----------------------------------------------------
  // PUBLIC CONNECTION TO script.js
  // -----------------------------------------------------

  window.PELDRA_LearningCenter = {
    onPageOpen() {
      historyStack.length = 0;
      currentView = { type: "home" };

      if (globalSearch) {
        globalSearch.value = "";
      }

      if (globalResults) {
        clear(globalResults);
        globalResults.hidden = true;
      }

      render();
    },

    getCatalog() {
      return catalog;
    },

    getCoverage() {
      return getCoverage();
    },

    search(query) {
      return searchAll(query);
    }
  };

  // -----------------------------------------------------
  // INITIALIZE
  // -----------------------------------------------------

  render();

})();
