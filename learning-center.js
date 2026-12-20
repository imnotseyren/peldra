
/* =========================================================
   PELDRA LEARNING CENTER — INTEGRATED VERSION
   Subject → Core Topic → Topic → Individual Lesson
   ========================================================= */

(() => {
  "use strict";

  /* 1. HELPERS */

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const clean = value =>
    String(value || "").toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const safe = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[c]);

  const slug = value => clean(value).replace(/\s+/g, "-");

  const L = (title, description, keywords = [], aliases = []) => ({
    id: slug(title),
    title,
    description,
    keywords,
    aliases,
    level: "Beginner",
    status: "outline"
  });

  const T = (name, description, lessons = [], keywords = []) => ({
    id: slug(name), name, description, lessons, keywords
  });

  const C = (name, topics = [], description = "") => ({
    id: slug(name), name, description, topics
  });

  const S = (name, description, coreTopics, keywords = [], icon = "📘") => ({
    id: slug(name), name, description, coreTopics, keywords, icon
  });

  /* 2. COMPLETE STARTER CATALOGUE */

  const CATALOG = [

    S("Mathematics",
      "The study of numbers, patterns, structures and mathematical reasoning.", [
      C("Foundations of Mathematics", [
        T("Number Systems", "Understanding different kinds of numbers.", [
          L("Natural Numbers", "Counting numbers and their properties."),
          L("Whole Numbers", "Zero and positive whole numbers."),
          L("Integers", "Positive and negative whole numbers."),
          L("Rational Numbers", "Numbers that can be expressed as fractions."),
          L("Irrational Numbers", "Numbers that cannot be expressed as simple fractions."),
          L("Real Numbers", "The complete real number system.")
        ]),
        T("Basic Operations", "The four fundamental mathematical operations.", [
          L("Addition and Subtraction", "Combining and comparing quantities."),
          L("Multiplication and Division", "Repeated addition and equal grouping."),
          L("Order of Operations", "The correct order for mathematical calculations.", ["pemdas", "bodmas"]),
          L("Properties of Operations", "Commutative, associative and distributive properties.")
        ])
      ]),
      C("Algebra", [
        T("Algebraic Foundations", "The building blocks of algebra.", [
          L("Understanding Variables", "Letters that represent unknown or changing values.", ["variable", "x", "unknown number"], ["what does x mean"]),
          L("Understanding Constants", "Values that do not change."),
          L("Algebraic Expressions", "Combining variables, numbers and operations."),
          L("Coefficients and Terms", "Identifying parts of expressions."),
          L("Evaluating Expressions", "Substituting values into expressions.")
        ]),
        T("Equations and Inequalities", "Representing mathematical relationships.", [
          L("Introduction to Equations", "Understanding equality and mathematical statements."),
          L("Solving Linear Equations", "Finding unknown values in linear equations.", ["find x", "solve for x"], ["how to solve equations"]),
          L("Systems of Equations", "Solving multiple equations together."),
          L("Linear Inequalities", "Solving statements involving greater than or less than."),
          L("Quadratic Equations", "Solving equations involving squared variables.")
        ]),
        T("Functions", "Relationships between inputs and outputs.", [
          L("Introduction to Functions", "Understanding function rules."),
          L("Domain and Range", "Identifying possible inputs and outputs."),
          L("Linear Functions", "Understanding constant-rate relationships."),
          L("Quadratic Functions", "Exploring parabolic relationships.")
        ])
      ]),
      C("Geometry", [
        T("Geometric Foundations", "Points, lines, angles and shapes.", [
          L("Points, Lines and Planes", "Basic geometric objects."),
          L("Types of Angles", "Acute, right, obtuse and straight angles."),
          L("Parallel and Perpendicular Lines", "Understanding line relationships."),
          L("Polygons", "Understanding closed plane figures.")
        ]),
        T("Measurement", "Measuring geometric figures.", [
          L("Perimeter", "Measuring distance around a shape."),
          L("Area", "Measuring the surface of a figure."),
          L("Surface Area", "Measuring the outside of a solid."),
          L("Volume", "Measuring three-dimensional space.")
        ]),
        T("Triangles and Circles", "Properties of important geometric shapes.", [
          L("Types of Triangles", "Classifying triangles."),
          L("Triangle Congruence", "Understanding identical triangles."),
          L("Pythagorean Theorem", "Relationships between right-triangle sides."),
          L("Circle Properties", "Radius, diameter, circumference and arcs.")
        ])
      ]),
      C("Trigonometry", [
        T("Trigonometric Foundations", "Relationships between angles and sides.", [
          L("Sine, Cosine and Tangent", "The three basic trigonometric ratios."),
          L("Right Triangle Trigonometry", "Finding missing sides and angles."),
          L("Unit Circle", "Understanding trigonometric functions on a circle.")
        ])
      ]),
      C("Calculus", [
        T("Differential Calculus", "Studying rates of change.", [
          L("Introduction to Limits", "Understanding values approached by functions."),
          L("Derivatives", "Measuring instantaneous rates of change."),
          L("Applications of Derivatives", "Using derivatives to solve problems.")
        ]),
        T("Integral Calculus", "Studying accumulation and area.", [
          L("Introduction to Integrals", "Understanding accumulation."),
          L("Definite Integrals", "Calculating accumulated quantities."),
          L("Fundamental Theorem of Calculus", "Connecting derivatives and integrals.")
        ])
      ]),
      C("Statistics and Probability", [
        T("Descriptive Statistics", "Organizing and summarizing data.", [
          L("Mean, Median and Mode", "Finding measures of central tendency."),
          L("Range and Variability", "Understanding data spread."),
          L("Data Representation", "Tables, charts and graphs.")
        ]),
        T("Probability", "Studying chance and uncertainty.", [
          L("Basic Probability", "Understanding likelihood."),
          L("Independent and Dependent Events", "Understanding event relationships."),
          L("Conditional Probability", "Probability based on known information.")
        ])
      ]),
      C("Advanced Mathematics", [
        T("Linear Algebra", "Vectors, matrices and linear systems.", [
          L("Vectors", "Magnitude and direction."),
          L("Matrices", "Organizing numbers into rectangular arrays."),
          L("Matrix Operations", "Adding, multiplying and transforming matrices.")
        ]),
        T("Discrete Mathematics", "Mathematical structures that are distinct and countable.", [
          L("Set Theory", "Collections of mathematical objects."),
          L("Mathematical Logic", "Statements and logical reasoning."),
          L("Graph Theory", "Studying networks and connections.")
        ]),
        T("Number Theory", "Properties and relationships of integers.", [
          L("Prime Numbers", "Numbers with exactly two positive factors."),
          L("Divisibility", "Rules for determining whether one number divides another."),
          L("Modular Arithmetic", "Arithmetic involving remainders.")
        ])
      ])
    ], ["math", "numbers", "equations", "algebra", "geometry"], "🔢"),

    S("Science",
      "The systematic study of the natural world through observation and experimentation.", [
      C("Biology", [
        T("Cell Biology", "The structure and function of cells.", [
          L("Introduction to Cells", "Understanding the basic unit of life."),
          L("Cell Organelles", "Structures inside cells and their functions."),
          L("Plant and Animal Cells", "Comparing two major cell types."),
          L("Cell Division", "How cells reproduce.")
        ]),
        T("Genetics and Heredity", "How characteristics pass between generations.", [
          L("DNA and Genes", "The molecules and units of heredity."),
          L("Chromosomes", "Structures containing genetic information."),
          L("Mendelian Genetics", "Basic patterns of inheritance."),
          L("Mutations", "Changes in genetic material.")
        ]),
        T("Ecology", "Relationships between organisms and environments.", [
          L("Ecosystems", "Living and nonliving components of environments."),
          L("Food Chains and Food Webs", "How energy moves through ecosystems."),
          L("Photosynthesis", "How plants use light to make food.", ["plants make food", "sunlight", "plant energy"], ["how do plants make their own food", "how plants get food"]),
          L("Cellular Respiration", "How cells release usable energy."),
          L("Biodiversity", "The variety of life on Earth.")
        ]),
        T("Human Biology", "The structure and function of the human body.", [
          L("Digestive System", "How the body processes food."),
          L("Respiratory System", "How the body exchanges gases."),
          L("Circulatory System", "How blood moves through the body."),
          L("Nervous System", "How the body sends and processes signals.")
        ])
      ]),
      C("Chemistry", [
        T("Atomic Structure", "The composition of atoms.", [
          L("Atoms and Elements", "The basic building blocks of matter."),
          L("Protons, Neutrons and Electrons", "The particles inside atoms."),
          L("Atomic Number and Mass Number", "Identifying atomic properties."),
          L("Electron Configuration", "How electrons occupy energy levels.")
        ]),
        T("Chemical Bonding", "How atoms combine.", [
          L("Ionic Bonding", "Bonding involving electron transfer."),
          L("Covalent Bonding", "Bonding involving shared electrons."),
          L("Metallic Bonding", "Bonding in metallic structures.")
        ]),
        T("Chemical Reactions", "How substances change into other substances.", [
          L("Introduction to Chemical Reactions", "Understanding chemical change."),
          L("Balancing Chemical Equations", "Applying conservation of atoms."),
          L("Acids and Bases", "Understanding acidity and alkalinity."),
          L("Reaction Rates", "Factors affecting reaction speed.")
        ])
      ]),
      C("Physics", [
        T("Mechanics", "Motion, forces and energy.", [
          L("Distance and Displacement", "Describing changes in position."),
          L("Speed and Velocity", "Describing how quickly position changes."),
          L("Acceleration", "Understanding changes in velocity."),
          L("Newton's Laws of Motion", "Three fundamental laws of motion."),
          L("Gravity", "Understanding gravitational attraction.")
        ]),
        T("Energy and Waves", "Energy transfer and wave behavior.", [
          L("Forms of Energy", "Different ways energy exists."),
          L("Work and Power", "Understanding energy transfer."),
          L("Sound Waves", "How sound travels."),
          L("Light Waves", "Understanding light and its properties.")
        ]),
        T("Electricity and Magnetism", "Electric charges, circuits and magnetic fields.", [
          L("Electric Charge", "Positive and negative charges."),
          L("Current, Voltage and Resistance", "Basic electrical quantities."),
          L("Simple Electric Circuits", "How electrical circuits work."),
          L("Magnetism", "Magnetic fields and forces.")
        ])
      ]),
      C("Earth and Space Science", [
        T("Earth Science", "The structure and processes of Earth.", [
          L("Layers of the Earth", "Crust, mantle and core."),
          L("Plate Tectonics", "Movement of Earth's lithospheric plates."),
          L("Earthquakes", "Understanding seismic activity."),
          L("Volcanoes", "How volcanic systems work."),
          L("Weathering and Erosion", "Processes that shape Earth's surface.")
        ]),
        T("Astronomy", "The universe and celestial objects.", [
          L("The Solar System", "The Sun and its orbiting objects."),
          L("Stars and Galaxies", "Understanding objects in space."),
          L("The Moon and Its Phases", "Why the Moon appears to change shape."),
          L("The Universe", "An introduction to cosmology.")
        ])
      ])
    ], ["biology", "chemistry", "physics", "earth science", "astronomy", "plants", "animals"], "🔬"),

    S("Humanities",
      "The study of human history, ideas, societies, geography and cultures.", [
      C("History", [
        T("World History", "Major events across civilizations.", [
          L("Ancient Civilizations", "Early complex societies."),
          L("The Middle Ages", "Society and change in medieval history."),
          L("The Renaissance", "Cultural and intellectual transformation."),
          L("The Industrial Revolution", "Industrial and technological change."),
          L("World War I", "Causes and consequences."),
          L("World War II", "Global conflict and its consequences.")
        ]),
        T("Philippine History", "The history of the Philippines.", [
          L("Precolonial Philippines", "Societies before Spanish colonization."),
          L("Spanish Colonial Period", "Spanish rule and its effects."),
          L("Philippine Revolution", "The struggle for independence."),
          L("American Colonial Period", "American rule in the Philippines."),
          L("Philippine Independence", "The path toward independence.")
        ])
      ]),
      C("Geography", [
        T("Physical Geography", "Natural features and processes of Earth.", [
          L("Landforms", "Mountains, plains, valleys and other features."),
          L("Climate and Weather", "Long-term patterns and short-term conditions."),
          L("Oceans and Water Systems", "Earth's major water systems.")
        ]),
        T("Human Geography", "People, places and human activity.", [
          L("Population and Migration", "Where people live and why they move."),
          L("Urbanization", "The growth of towns and cities."),
          L("Cultural Geography", "How culture relates to place.")
        ])
      ]),
      C("Philosophy and Ethics", [
        T("Philosophical Foundations", "Questions about knowledge, reality and existence.", [
          L("Introduction to Philosophy", "The meaning and purpose of philosophy."),
          L("Logic and Reasoning", "Evaluating arguments."),
          L("Epistemology", "The study of knowledge."),
          L("Metaphysics", "The study of reality.")
        ]),
        T("Ethics", "Questions about right and wrong.", [
          L("Introduction to Ethics", "Understanding moral reasoning."),
          L("Utilitarianism", "Evaluating actions by their consequences."),
          L("Rights and Responsibilities", "Moral and civic obligations.")
        ])
      ])
    ], ["history", "geography", "philosophy", "ethics", "culture"], "🌍"),

    S("Languages and Literature",
      "The study of languages, communication, reading and written works.", [
      C("English Language", [
        T("Grammar", "Rules and structures of English.", [
          L("Parts of Speech", "Nouns, verbs, adjectives and other word classes."),
          L("Nouns and Pronouns", "Naming words and their substitutes."),
          L("Verbs and Verb Tenses", "Actions and time."),
          L("Adjectives and Adverbs", "Words that describe and modify."),
          L("Sentence Structure", "How sentences are formed."),
          L("Subject-Verb Agreement", "Matching subjects and verbs.")
        ]),
        T("Writing and Composition", "Developing effective written communication.", [
          L("Paragraph Writing", "Organizing ideas into paragraphs."),
          L("Essay Writing", "Developing structured essays."),
          L("Expository Writing", "Explaining information clearly."),
          L("Persuasive Writing", "Supporting a position with reasons.")
        ]),
        T("Reading and Literature", "Understanding and interpreting written works.", [
          L("Reading Comprehension", "Understanding written information."),
          L("Literary Elements", "Plot, setting, character and conflict."),
          L("Figures of Speech", "Metaphor, simile and personification."),
          L("Theme and Symbolism", "Interpreting deeper meanings.")
        ])
      ]),
      C("Filipino Language", [
        T("Wika at Gramatika", "Mga tuntunin at estruktura ng wikang Filipino.", [
          L("Bahagi ng Pananalita", "Mga pangunahing bahagi ng wika."),
          L("Pangngalan at Panghalip", "Mga salitang pantukoy at pamalit."),
          L("Pandiwa at Panahunan", "Mga kilos at aspekto."),
          L("Pagbuo ng Pangungusap", "Tamang ayos ng pangungusap.")
        ]),
        T("Panitikan", "Mga akdang pampanitikan sa Filipino.", [
          L("Tula", "Mga elemento at uri ng tula."),
          L("Maikling Kuwento", "Mga elemento ng maikling kuwento."),
          L("Nobela", "Mga katangian ng nobela."),
          L("Dula", "Mga elemento ng dulang pampanitikan.")
        ])
      ]),
      C("World Languages", [
        T("Language Learning Foundations", "Learning additional languages.", [
          L("Pronunciation and Phonetics", "Understanding speech sounds."),
          L("Vocabulary Development", "Building useful vocabulary."),
          L("Basic Conversation", "Everyday communication."),
          L("Reading in a New Language", "Developing reading skills.")
        ])
      ])
    ], ["english", "filipino", "grammar", "writing", "reading", "literature"], "📚"),

    S("Arts and Culture",
      "Creative expression, artistic traditions and cultural practices.", [
      C("Visual Arts", [
        T("Drawing and Painting", "Traditional and modern visual techniques.", [
          L("Elements of Art", "Line, shape, form, color, value, texture and space."),
          L("Principles of Design", "Balance, contrast, emphasis and unity."),
          L("Color Theory", "Understanding color relationships."),
          L("Perspective Drawing", "Creating depth on a flat surface.")
        ]),
        T("Art History", "Artistic movements and traditions.", [
          L("Ancient Art", "Art in early civilizations."),
          L("Renaissance Art", "Artistic developments during the Renaissance."),
          L("Modern Art", "Major movements in modern art."),
          L("Contemporary Art", "Art in the present era.")
        ])
      ]),
      C("Music", [
        T("Music Foundations", "The basic language of music.", [
          L("Musical Elements", "Rhythm, melody, harmony and dynamics."),
          L("Musical Notation", "Reading written music."),
          L("Musical Instruments", "Families and types of instruments.")
        ]),
        T("Music History and Culture", "Music across societies and periods.", [
          L("Classical Music", "Western classical traditions."),
          L("Traditional Music", "Music rooted in cultural traditions."),
          L("Popular Music", "Modern popular music styles.")
        ])
      ]),
      C("Performing Arts", [
        T("Theater and Drama", "Performance and dramatic storytelling.", [
          L("Elements of Drama", "Character, plot, setting and conflict."),
          L("Acting Foundations", "Basic performance techniques."),
          L("Stage Production", "How theatrical productions are organized.")
        ]),
        T("Dance", "Movement as artistic expression.", [
          L("Elements of Dance", "Body, action, space, time and energy."),
          L("Traditional Dance", "Cultural dance forms."),
          L("Contemporary Dance", "Modern approaches to movement.")
        ])
      ])
    ], ["painting", "drawing", "music", "dance", "theater", "photography"], "🎨"),

    S("Technology and Computing",
      "Computers, software, digital systems and emerging technologies.", [
      C("Computer Science", [
        T("Computing Foundations", "How computers and digital systems work.", [
          L("Computer Hardware", "Physical parts of a computer."),
          L("Computer Software", "Programs and operating systems."),
          L("Binary and Data", "How computers represent information."),
          L("Computer Networks", "How devices communicate.")
        ]),
        T("Programming", "Writing instructions for computers.", [
          L("Introduction to Programming", "Understanding code and algorithms."),
          L("Variables and Data Types", "Storing and organizing information."),
          L("Conditional Statements", "Making decisions in code."),
          L("Loops", "Repeating instructions."),
          L("Functions", "Reusable blocks of code."),
          L("Debugging", "Finding and fixing programming errors.")
        ]),
        T("Web Development", "Building websites and web applications.", [
          L("HTML Foundations", "Structuring web pages."),
          L("CSS Foundations", "Styling web pages."),
          L("JavaScript Foundations", "Adding interactive behavior."),
          L("Responsive Web Design", "Designing for different screen sizes.")
        ])
      ]),
      C("Artificial Intelligence", [
        T("AI Foundations", "Understanding artificial intelligence.", [
          L("What Is Artificial Intelligence?", "An introduction to AI."),
          L("Machine Learning", "Systems that learn patterns from data."),
          L("Neural Networks", "Computational models inspired by connected neurons."),
          L("Generative AI", "Systems that generate text, images and other outputs.")
        ])
      ]),
      C("Cybersecurity and Digital Safety", [
        T("Cybersecurity Foundations", "Protecting systems and information.", [
          L("Cybersecurity Basics", "Understanding digital threats and protection."),
          L("Authentication", "Verifying user identity."),
          L("Encryption", "Protecting information through encoding."),
          L("Digital Privacy", "Managing personal information online.")
        ])
      ]),
      C("Robotics and Electronics", [
        T("Electronics Foundations", "Electrical components and circuits.", [
          L("Electronic Components", "Resistors, capacitors and other components."),
          L("Sensors", "Detecting changes in the environment."),
          L("Microcontrollers", "Small computers used in electronic projects.")
        ]),
        T("Robotics", "Designing and understanding robots.", [
          L("Introduction to Robotics", "The main parts of robotic systems."),
          L("Robot Sensors and Actuators", "How robots detect and act."),
          L("Robot Programming", "Giving instructions to robots.")
        ])
      ])
    ], ["computers", "coding", "programming", "AI", "robotics", "software"], "💻"),

    S("Engineering and Applied Sciences",
      "Applying scientific and mathematical principles to design and build solutions.", [
      C("Civil Engineering", [
        T("Structures and Construction", "Designing buildings and infrastructure.", [
          L("Introduction to Civil Engineering", "The role of civil engineers."),
          L("Structural Engineering", "How structures support loads."),
          L("Construction Materials", "Concrete, steel and other materials.")
        ])
      ]),
      C("Mechanical Engineering", [
        T("Mechanics and Machines", "Understanding machines and mechanical systems.", [
          L("Simple Machines", "Levers, pulleys and inclined planes."),
          L("Mechanisms", "How machine parts transfer motion."),
          L("Thermodynamics", "Heat, energy and work.")
        ])
      ]),
      C("Electrical Engineering", [
        T("Electrical Systems", "Electricity and electrical equipment.", [
          L("Electrical Fundamentals", "Basic electrical principles."),
          L("Circuit Analysis", "Understanding electrical circuits."),
          L("Power Systems", "Generation and distribution of electricity.")
        ])
      ]),
      C("Aerospace Engineering", [
        T("Flight and Space Systems", "Aircraft and spacecraft engineering.", [
          L("Principles of Flight", "Lift, weight, thrust and drag."),
          L("Aircraft Structures", "The structure of aircraft."),
          L("Rocket Propulsion", "How rocket engines produce thrust.")
        ])
      ])
    ], ["engineering", "machines", "aircraft", "construction", "electronics"], "⚙️"),

    S("Social Sciences",
      "The study of human behavior, relationships, institutions and societies.", [
      C("Psychology", [
        T("Psychological Foundations", "Understanding human behavior and mental processes.", [
          L("Introduction to Psychology", "What psychology studies."),
          L("Learning and Memory", "How people learn and remember."),
          L("Human Development", "Changes across the human lifespan."),
          L("Social Psychology", "How people influence one another.")
        ])
      ]),
      C("Sociology", [
        T("Society and Social Structures", "How societies are organized.", [
          L("Introduction to Sociology", "The study of society."),
          L("Culture and Society", "How culture shapes social life."),
          L("Social Institutions", "Family, education and government."),
          L("Social Change", "How societies transform.")
        ])
      ]),
      C("Political Science", [
        T("Government and Politics", "Political systems and institutions.", [
          L("Forms of Government", "Different ways countries are governed."),
          L("Democracy", "Principles of democratic government."),
          L("Constitutions", "Foundational rules of government."),
          L("Citizenship", "Rights and responsibilities.")
        ])
      ]),
      C("Anthropology", [
        T("Human Culture and Evolution", "Human societies and cultural development.", [
          L("Introduction to Anthropology", "The study of humanity."),
          L("Cultural Anthropology", "Comparing cultural practices."),
          L("Human Evolution", "The development of humans.")
        ])
      ])
    ], ["psychology", "society", "government", "politics", "anthropology"], "👥"),

    S("Business and Economics",
      "The study of markets, money, organizations and entrepreneurship.", [
      C("Economics", [
        T("Microeconomics", "Choices made by individuals and businesses.", [
          L("Supply and Demand", "How buyers and sellers interact."),
          L("Scarcity and Choice", "Making decisions with limited resources."),
          L("Market Structures", "Different types of markets.")
        ]),
        T("Macroeconomics", "The economy as a whole.", [
          L("Gross Domestic Product", "Measuring economic production."),
          L("Inflation", "Understanding changes in general prices."),
          L("Unemployment", "Understanding labor market conditions."),
          L("Economic Growth", "How economies expand.")
        ])
      ]),
      C("Accounting and Finance", [
        T("Accounting Foundations", "Recording and understanding financial information.", [
          L("Introduction to Accounting", "The purpose of accounting."),
          L("Assets and Liabilities", "What an organization owns and owes."),
          L("Financial Statements", "Understanding basic financial reports.")
        ]),
        T("Personal Finance", "Managing personal money.", [
          L("Budgeting", "Planning income and expenses."),
          L("Saving", "Setting aside money for future needs."),
          L("Understanding Interest", "How interest works."),
          L("Financial Decision-Making", "Comparing financial choices.")
        ])
      ]),
      C("Entrepreneurship and Management", [
        T("Entrepreneurship", "Starting and developing ventures.", [
          L("Introduction to Entrepreneurship", "What entrepreneurs do."),
          L("Identifying Business Opportunities", "Finding needs and possible solutions."),
          L("Business Models", "How businesses create value."),
          L("Business Planning", "Organizing a business idea.")
        ]),
        T("Marketing", "Understanding customers and communication.", [
          L("Marketing Foundations", "The purpose of marketing."),
          L("Market Research", "Understanding customers and competitors."),
          L("Branding", "Building a recognizable identity.")
        ])
      ])
    ], ["business", "money", "economics", "accounting", "finance", "marketing"], "📊"),

    S("Health and Physical Education",
      "Knowledge and skills supporting health, movement and physical well-being.", [
      C("Health", [
        T("Human Health Foundations", "Understanding health and the human body.", [
          L("Dimensions of Health", "Physical, mental and social well-being."),
          L("Personal Hygiene", "Practices that support cleanliness and health."),
          L("Nutrition Foundations", "Understanding nutrients and balanced eating."),
          L("Sleep and Health", "Why rest matters.")
        ]),
        T("Human Body Systems", "The systems that support human life.", [
          L("Skeletal System", "Bones and their functions."),
          L("Muscular System", "Muscles and movement."),
          L("Digestive System", "Food processing and nutrient absorption."),
          L("Circulatory System", "Blood circulation."),
          L("Nervous System", "Communication within the body.")
        ]),
        T("Public and Community Health", "Health at the population level.", [
          L("Disease Prevention", "Ways to reduce health risks."),
          L("Communicable Diseases", "Diseases that can spread between people."),
          L("Environmental Health", "How surroundings affect health."),
          L("Health Education", "Making informed health decisions.")
        ])
      ]),
      C("Physical Education", [
        T("Movement Foundations", "Fundamental movement skills.", [
          L("Locomotor Movements", "Walking, running, jumping and similar movements."),
          L("Non-Locomotor Movements", "Movements performed without traveling."),
          L("Manipulative Skills", "Controlling and handling objects.")
        ]),
        T("Sports and Games", "Rules and skills in different sports.", [
          L("Volleyball Fundamentals", "Basic volleyball skills and rules."),
          L("Badminton Fundamentals", "Basic badminton skills and rules."),
          L("Basketball Fundamentals", "Basic basketball skills and rules."),
          L("Football Fundamentals", "Basic football skills and rules.")
        ]),
        T("Fitness and Exercise", "Understanding physical fitness.", [
          L("Components of Physical Fitness", "Major fitness components."),
          L("Cardiovascular Endurance", "The ability to sustain physical activity."),
          L("Muscular Strength and Endurance", "Understanding muscle performance."),
          L("Flexibility and Mobility", "Movement through available ranges.")
        ])
      ])
    ], ["health", "physical education", "pe", "fitness", "sports", "nutrition"], "🏃"),

    S("Agriculture and Environment",
      "Food production, natural resources and environmental sustainability.", [
      C("Agriculture", [
        T("Crop Production", "Growing and managing crops.", [
          L("Introduction to Agriculture", "The importance of agriculture."),
          L("Soil Preparation", "Preparing soil for cultivation."),
          L("Plant Propagation", "Growing plants from seeds and other methods."),
          L("Crop Management", "Caring for growing crops.")
        ]),
        T("Animal Agriculture", "Raising and caring for farm animals.", [
          L("Introduction to Animal Husbandry", "The care of farm animals."),
          L("Animal Nutrition", "Nutritional needs of farm animals."),
          L("Animal Welfare", "Responsible animal care.")
        ])
      ]),
      C("Environmental Science", [
        T("Environmental Systems", "Natural systems and their interactions.", [
          L("Ecosystems and Habitats", "Living communities and their surroundings."),
          L("Natural Resources", "Resources provided by nature."),
          L("Biogeochemical Cycles", "How matter moves through Earth systems.")
        ]),
        T("Sustainability", "Using resources responsibly.", [
          L("Climate Change", "Causes and effects of long-term climate changes."),
          L("Renewable Energy", "Energy from naturally replenished sources."),
          L("Waste Management", "Reducing and managing waste."),
          L("Conservation", "Protecting natural resources and biodiversity.")
        ])
      ]),
      C("Forestry and Natural Resources", [
        T("Forest Systems", "Forest ecosystems and their management.", [
          L("Forest Ecology", "Relationships within forest ecosystems."),
          L("Deforestation", "Causes and consequences of forest loss."),
          L("Forest Conservation", "Protecting forest resources.")
        ])
      ])
    ], ["farming", "agriculture", "environment", "climate", "forestry"], "🌱"),

    S("Technical and Vocational Studies",
      "Practical skills and knowledge used in skilled trades and technical occupations.", [
      C("Construction and Woodworking", [
        T("Woodworking Foundations", "Working with wood and basic tools.", [
          L("Types of Wood", "Understanding common wood materials."),
          L("Measuring and Marking", "Accurate measurement techniques."),
          L("Wood Joints", "Common ways to join pieces of wood."),
          L("Wood Finishing", "Protecting and finishing wooden surfaces.")
        ]),
        T("Construction Foundations", "Basic construction knowledge.", [
          L("Construction Materials", "Common building materials."),
          L("Reading Technical Drawings", "Understanding plans and diagrams."),
          L("Construction Safety", "Recognizing workplace hazards.")
        ])
      ]),
      C("Electrical and Electronics Trades", [
        T("Basic Electrical Work", "Fundamental electrical knowledge.", [
          L("Electrical Safety", "Safe practices around electrical systems."),
          L("Electrical Tools", "Common tools and their purposes."),
          L("Basic Wiring Concepts", "Understanding wiring diagrams.")
        ]),
        T("Electronics Projects", "Building and understanding simple electronic systems.", [
          L("LED Circuits", "Understanding basic LED circuits."),
          L("Push Buttons and Switches", "Controlling electrical connections."),
          L("Microcontroller Projects", "Introduction to practical microcontroller systems.")
        ])
      ]),
      C("Automotive Technology", [
        T("Vehicle Systems", "Major vehicle components and systems.", [
          L("Engine Foundations", "The basic operation of engines."),
          L("Braking Systems", "How vehicle brakes work."),
          L("Vehicle Electrical Systems", "Basic vehicle electrical components.")
        ])
      ]),
      C("Hospitality and Services", [
        T("Hospitality Foundations", "Service and hospitality principles.", [
          L("Introduction to Hospitality", "Understanding hospitality services."),
          L("Food Service Foundations", "Basic food service knowledge."),
          L("Customer Service", "Communicating with and assisting customers.")
        ])
      ]),
      C("Plumbing", [
        T("Plumbing Foundations", "Water supply and drainage systems.", [
          L("Plumbing Components", "Pipes, fittings and fixtures."),
          L("Water Supply Systems", "How water reaches buildings."),
          L("Drainage Systems", "How wastewater is carried away.")
        ])
      ])
    ], ["woodworking", "plumbing", "automotive", "construction", "electrical", "vocational"], "🛠️")
  ];

  /* 3. HTML ELEMENTS */

  const home = $("#learning-home");
  const detail = $("#learning-detail");
  const detailContent = $("#learning-detail-content");
  const subjectGrid = $("#subject-grid");
  const searchInput = $("#global-search");
  const searchResults = $("#global-search-results");
  const backButton = $("#learning-back");

  if (!home || !detail || !detailContent || !subjectGrid) {
    console.warn("PELDRA Learning Center: Required HTML elements missing.");
    return;
  }

  /* 4. NAVIGATION */

  let currentSubject = null;
  let currentCore = null;
  let currentTopic = null;
  let searchScope = null;

  function showHome() {
    home.hidden = false;
    detail.hidden = true;
    if (searchResults) searchResults.hidden = true;
  }

  function showDetail(html) {
    home.hidden = true;
    detail.hidden = false;
    detailContent.innerHTML = html;
    if (searchResults) searchResults.hidden = true;
  }

  function section(title, description = "") {
    return `
      <div class="learning-heading">
        <h2>${safe(title)}</h2>
        ${description ? `<p>${safe(description)}</p>` : ""}
      </div>`;
  }

  function makeCard(title, description, type, id, icon = "📘") {
    return `
      <button class="learning-card" type="button"
        data-learning-type="${safe(type)}"
        data-learning-id="${safe(id)}">
        <span class="learning-card-icon">${icon}</span>
        <span class="learning-card-title">${safe(title)}</span>
        <span class="learning-card-description">${safe(description)}</span>
        <span class="learning-card-arrow">Explore →</span>
      </button>`;
  }

  function makeGrid(items) {
    return `<div class="learning-grid">${items.join("")}</div>`;
  }

  function renderSubjects() {
    subjectGrid.innerHTML = CATALOG.map(item =>
      makeCard(item.name, item.description, "subject", item.id, item.icon)
    ).join("");
  }

  function openSubject(id) {
    currentSubject = CATALOG.find(item => item.id === id);
    currentCore = null;
    currentTopic = null;

    if (!currentSubject) return;

    showDetail(
      section(currentSubject.name, currentSubject.description) +
      makeGrid(currentSubject.coreTopics.map(item =>
        makeCard(
          item.name,
          item.description || `Explore ${item.name}.`,
          "core",
          item.id,
          item.name === "Health" ? "❤️" :
          item.name === "Physical Education" ? "🏅" : "📘"
        )
      ))
    );
  }

  function openCore(id) {
    if (!currentSubject) return;

    currentCore = currentSubject.coreTopics.find(item => item.id === id);
    currentTopic = null;

    if (!currentCore) return;

    showDetail(`
      <button class="learning-back-inline" data-learning-back="subject">
        ← ${safe(currentSubject.name)}
      </button>
      ${section(currentCore.name, currentCore.description)}
      ${makeGrid(currentCore.topics.map(item =>
        makeCard(item.name, item.description, "topic", item.id)
      ))}
    `);
  }

  function openTopic(id) {
    if (!currentCore) return;

    currentTopic = currentCore.topics.find(item => item.id === id);
    if (!currentTopic) return;

    showDetail(`
      <button class="learning-back-inline" data-learning-back="core">
        ← ${safe(currentCore.name)}
      </button>
      ${section(currentTopic.name, currentTopic.description)}
      <p>${currentTopic.lessons.length} listed lessons</p>
      ${makeGrid(currentTopic.lessons.map(item =>
        makeCard(item.title, item.description, "lesson", item.id, "📖")
      ))}
    `);
  }

  function openLesson(id) {
    if (!currentTopic) return;

    const item = currentTopic.lessons.find(entry => entry.id === id);
    if (!item) return;

    showDetail(`
      <button class="learning-back-inline" data-learning-back="topic">
        ← ${safe(currentTopic.name)}
      </button>

      <div class="lesson-page">
        <p>${safe(currentSubject.name)} / ${safe(currentCore.name)}</p>
        <span class="lesson-level">${safe(item.level)} level</span>
        <h2>${safe(item.title)}</h2>
        <p class="lesson-introduction">${safe(item.description)}</p>

        <div class="lesson-status">
          Lesson outline — full learning content is still being developed.
        </div>

        <h3>About this lesson</h3>
        <p>${safe(item.description)}</p>

        <h3>Learning objectives</h3>
        <p>
          Understand the main ideas, identify important terms,
          and apply the concepts through examples and activities.
        </p>

        <h3>Content status</h3>
        <p>
          This lesson is listed in the PELDRA catalogue.
          Its complete explanation, examples, activities and
          references still need to be prepared and reviewed.
        </p>
      </div>
    `);
  }

  /* 5. SEARCH INDEX */

  const INDEX = [];

  function addEntry(type, item, parents) {
    const searchable = clean([
      item.name,
      item.title,
      item.description,
      ...(item.keywords || []),
      ...(item.aliases || []),
      ...parents.map(parent => parent.name)
    ].join(" "));

    INDEX.push({ type, item, parents, searchable });
  }

  function buildIndex() {
    CATALOG.forEach(s => {
      addEntry("subject", s, []);

      s.coreTopics.forEach(c => {
        addEntry("core", c, [s]);

        c.topics.forEach(t => {
          addEntry("topic", t, [s, c]);

          t.lessons.forEach(l => {
            addEntry("lesson", l, [s, c, t]);
          });
        });
      });
    });
  }

  function resultScore(entry, query) {
    const q = clean(query);
    const terms = q.split(" ").filter(Boolean);

    if (!q) return 0;

    if (searchScope &&
        !entry.parents.some(p => p.id === searchScope) &&
        entry.item.id !== searchScope) return 0;

    const title = clean(entry.item.title || entry.item.name);
    const description = clean(entry.item.description);
    const aliases = clean((entry.item.aliases || []).join(" "));
    const keywords = clean((entry.item.keywords || []).join(" "));

    let score = 0;

    if (title === q) score += 100;
    if (title.includes(q)) score += 50;
    if (aliases.includes(q)) score += 45;
    if (keywords.includes(q)) score += 35;
    if (description.includes(q)) score += 20;

    terms.forEach(term => {
      if (title.includes(term)) score += 12;
      if (aliases.includes(term)) score += 10;
      if (keywords.includes(term)) score += 8;
      if (description.includes(term)) score += 4;
    });

    return score + ({
      lesson: 4,
      topic: 3,
      core: 2,
      subject: 1
    }[entry.type] || 0);
  }

  function renderSearch(query) {
    if (!searchResults) return;

    if (!clean(query)) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }

    const results = INDEX.map(entry => ({
      ...entry,
      score: resultScore(entry, query)
    }))
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 35);

    searchResults.hidden = false;

    if (!results.length) {
      searchResults.innerHTML = `
        <div class="learning-empty">
          <h3>No exact matches found</h3>
          <p>Try a broader phrase or describe what you want to learn.</p>
        </div>`;
      return;
    }

    const labels = {
      subject: "Subject",
      core: "Core Topic",
      topic: "Topic",
      lesson: "Lesson"
    };

    searchResults.innerHTML = `
      <div class="learning-search-heading">
        <h3>Search results</h3>
        <p>${results.length} matching results shown</p>
      </div>

      <div class="learning-search-list">
        ${results.map(entry => `
          <button type="button" class="learning-search-result"
            data-search-type="${entry.type}"
            data-search-id="${safe(entry.item.id)}"
            data-search-subject="${safe(entry.parents[0]?.id || (entry.type === "subject" ? entry.item.id : ""))}"
            data-search-core="${safe(entry.parents[1]?.id || (entry.type === "core" ? entry.item.id : ""))}"
            data-search-topic="${safe(entry.parents[2]?.id || (entry.type === "topic" ? entry.item.id : ""))}">

            <span class="search-result-type">${labels[entry.type]}</span>
            <strong>${safe(entry.item.title || entry.item.name)}</strong>
            <span>${safe(entry.item.description || "")}</span>
            <small>${entry.parents.map(p => safe(p.name)).join(" → ")}</small>
          </button>
        `).join("")}
      </div>`;
  }

  /* 6. SEARCH RESULT NAVIGATION */

  function openSearchResult(button) {
    const type = button.dataset.searchType;
    const id = button.dataset.searchId;
    const subjectId = button.dataset.searchSubject;
    const coreId = button.dataset.searchCore;
    const topicId = button.dataset.searchTopic;

    if (type === "subject") {
      openSubject(id);
      return;
    }

    if (!subjectId) return;
    openSubject(subjectId);

    if (type === "core") {
      openCore(id);
      return;
    }

    if (!coreId) return;
    openCore(coreId);

    if (type === "topic") {
      openTopic(id);
      return;
    }

    if (!topicId) return;
    openTopic(topicId);
    openLesson(id);
  }

  /* 7. EVENTS */

  document.addEventListener("click", event => {
    const searchResult = event.target.closest("[data-search-type]");

    if (searchResult) {
      openSearchResult(searchResult);
      return;
    }

    const back = event.target.closest("[data-learning-back]");

    if (back) {
      const destination = back.dataset.learningBack;

      if (destination === "subject" && currentSubject) {
        openSubject(currentSubject.id);
      }

      if (destination === "core" && currentCore) {
        openCore(currentCore.id);
      }

      if (destination === "topic" && currentTopic) {
        openTopic(currentTopic.id);
      }

      return;
    }

    const card = event.target.closest("[data-learning-type]");
    if (!card) return;

    const type = card.dataset.learningType;
    const id = card.dataset.learningId;

    if (type === "subject") openSubject(id);
    if (type === "core") openCore(id);
    if (type === "topic") openTopic(id);
    if (type === "lesson") openLesson(id);
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderSearch(searchInput.value);
    });
  }

  if (backButton) {
    backButton.addEventListener("click", showHome);
  }

  /* 8. PUBLIC API */

  window.PELDRA_LEARNING = {
    catalogue: CATALOG,

    search(query, scope = null) {
      const previousScope = searchScope;
      searchScope = scope;

      const results = INDEX.map(entry => ({
        type: entry.type,
        title: entry.item.title || entry.item.name,
        description: entry.item.description,
        id: entry.item.id,
        score: resultScore(entry, query)
      }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);

      searchScope = previousScope;
      return results;
    },

    getSubject(id) {
      return CATALOG.find(item => item.id === id) || null;
    },

    getAllSubjects() {
      return CATALOG;
    },

    getLessonCount() {
      return INDEX.filter(item => item.type === "lesson").length;
    },

    getTopicCount() {
      return INDEX.filter(item => item.type === "topic").length;
    },

    getCoreTopicCount() {
      return INDEX.filter(item => item.type === "core").length;
    },

    resetSearchScope() {
      searchScope = null;
    }
  };

  /* 9. START */

  buildIndex();
  renderSubjects();
  showHome();

  console.log("PELDRA Learning Center initialized.");
  console.log("Subjects:", CATALOG.length);
  console.log("Core topics:", window.PELDRA_LEARNING.getCoreTopicCount());
  console.log("Topics:", window.PELDRA_LEARNING.getTopicCount());
  console.log("Listed lessons:", window.PELDRA_LEARNING.getLessonCount());

})();
