// ============================================
// PELDRA — LEARNING CENTER
// Subject → Topic → Lesson
// ============================================

(() => {
    "use strict";

    // ----------------------------------------
    // 1. LEARNING CATALOG
    // ----------------------------------------

    const catalog = [
        {
            id: "mathematics",
            name: "Mathematics",
            icon: "∑",
            description: "Explore numbers, patterns, shapes, and mathematical reasoning.",
            topics: [
                {
                    id: "arithmetic",
                    name: "Arithmetic",
                    lessons: [
                        "Understanding Numbers",
                        "Place Value",
                        "Comparing and Ordering Numbers",
                        "Addition",
                        "Subtraction",
                        "Multiplication",
                        "Division",
                        "Order of Operations",
                        "Factors and Multiples",
                        "Prime and Composite Numbers",
                        "Fractions",
                        "Decimals",
                        "Percentages",
                        "Ratios and Proportions",
                        "Integers",
                        "Rational Numbers",
                        "Exponents and Roots"
                    ]
                },
                {
                    id: "algebra",
                    name: "Algebra",
                    lessons: [
                        "Introduction to Algebra",
                        "Variables and Constants",
                        "Algebraic Expressions",
                        "Evaluating Expressions",
                        "Simplifying Expressions",
                        "Properties of Real Numbers",
                        "Linear Equations",
                        "Multi-Step Equations",
                        "Literal Equations",
                        "Inequalities",
                        "Compound Inequalities",
                        "Systems of Linear Equations",
                        "Polynomials",
                        "Factoring Polynomials",
                        "Quadratic Equations",
                        "Functions and Relations",
                        "Linear Functions",
                        "Sequences and Series"
                    ]
                },
                {
                    id: "geometry",
                    name: "Geometry",
                    lessons: [
                        "Introduction to Geometry",
                        "Points, Lines, and Planes",
                        "Angles and Angle Relationships",
                        "Parallel and Perpendicular Lines",
                        "Triangles",
                        "Congruent Triangles",
                        "Similar Triangles",
                        "Quadrilaterals",
                        "Polygons",
                        "Circles",
                        "Perimeter and Circumference",
                        "Area of Plane Figures",
                        "Surface Area",
                        "Volume",
                        "Coordinate Geometry",
                        "Geometric Transformations",
                        "Pythagorean Theorem"
                    ]
                },
                {
                    id: "trigonometry",
                    name: "Trigonometry",
                    lessons: [
                        "Introduction to Trigonometry",
                        "Right Triangles",
                        "Sine, Cosine, and Tangent",
                        "Trigonometric Ratios",
                        "Angles of Elevation and Depression",
                        "Unit Circle",
                        "Trigonometric Identities",
                        "Trigonometric Equations",
                        "Graphs of Trigonometric Functions"
                    ]
                },
                {
                    id: "calculus",
                    name: "Calculus",
                    lessons: [
                        "Introduction to Calculus",
                        "Limits",
                        "Continuity",
                        "Introduction to Derivatives",
                        "Differentiation Rules",
                        "Applications of Derivatives",
                        "Introduction to Integration",
                        "Integration Rules",
                        "Definite and Indefinite Integrals",
                        "Applications of Integrals"
                    ]
                },
                {
                    id: "statistics",
                    name: "Statistics",
                    lessons: [
                        "Introduction to Statistics",
                        "Types of Data",
                        "Collecting Data",
                        "Organizing Data",
                        "Frequency Distribution",
                        "Mean, Median, and Mode",
                        "Range and Variability",
                        "Measures of Dispersion",
                        "Data Visualization",
                        "Interpreting Graphs"
                    ]
                },
                {
                    id: "probability",
                    name: "Probability",
                    lessons: [
                        "Introduction to Probability",
                        "Possible Outcomes",
                        "Sample Spaces",
                        "Experimental Probability",
                        "Theoretical Probability",
                        "Independent and Dependent Events",
                        "Compound Probability",
                        "Permutations and Combinations"
                    ]
                }
            ]
        },

        {
            id: "science",
            name: "Science",
            icon: "⚛",
            description: "Understand the natural world through observation and investigation.",
            topics: [
                {
                    id: "biology",
                    name: "Biology",
                    lessons: [
                        "Introduction to Biology",
                        "Characteristics of Living Things",
                        "Levels of Biological Organization",
                        "Cell Theory",
                        "Cell Structures and Functions",
                        "Plant and Animal Cells",
                        "Cell Transport",
                        "Photosynthesis",
                        "Cellular Respiration",
                        "Cell Division",
                        "Mitosis",
                        "Meiosis",
                        "DNA and Genes",
                        "Heredity and Genetics",
                        "Evolution",
                        "Classification of Living Things",
                        "Human Body Systems",
                        "Reproduction",
                        "Ecology and Ecosystems"
                    ]
                },
                {
                    id: "chemistry",
                    name: "Chemistry",
                    lessons: [
                        "Introduction to Chemistry",
                        "Matter and Its Properties",
                        "States of Matter",
                        "Physical and Chemical Changes",
                        "Elements and Compounds",
                        "Atoms and Subatomic Particles",
                        "Atomic Models",
                        "The Periodic Table",
                        "Groups and Periods",
                        "Valence Electrons",
                        "Chemical Bonds",
                        "Ionic and Covalent Bonding",
                        "Chemical Formulas",
                        "Chemical Reactions",
                        "Balancing Chemical Equations",
                        "Acids and Bases",
                        "Solutions and Mixtures"
                    ]
                },
                {
                    id: "physics",
                    name: "Physics",
                    lessons: [
                        "Introduction to Physics",
                        "Measurement and Units",
                        "Distance and Displacement",
                        "Speed and Velocity",
                        "Acceleration",
                        "Motion and Graphs",
                        "Newton's Laws of Motion",
                        "Force and Friction",
                        "Work, Energy, and Power",
                        "Forms of Energy",
                        "Momentum",
                        "Gravity",
                        "Waves",
                        "Sound",
                        "Light and Optics",
                        "Electricity",
                        "Magnetism",
                        "Heat and Temperature"
                    ]
                },
                {
                    id: "earth-science",
                    name: "Earth Science",
                    lessons: [
                        "Introduction to Earth Science",
                        "Structure of the Earth",
                        "Minerals and Rocks",
                        "The Rock Cycle",
                        "Plate Tectonics",
                        "Convergent Boundaries",
                        "Divergent Boundaries",
                        "Transform Boundaries",
                        "Earthquakes",
                        "Volcanoes",
                        "Mountain Formation",
                        "Weathering and Erosion",
                        "The Water Cycle",
                        "Weather and Climate",
                        "Oceans and Ocean Systems"
                    ]
                },
                {
                    id: "astronomy",
                    name: "Astronomy",
                    lessons: [
                        "Introduction to Astronomy",
                        "The Solar System",
                        "The Sun",
                        "Planets and Their Moons",
                        "Stars and Their Life Cycles",
                        "Galaxies",
                        "The Milky Way",
                        "The Moon and Its Phases",
                        "Eclipses",
                        "Gravity in Space",
                        "The Universe and Cosmology"
                    ]
                },
                {
                    id: "environmental-science",
                    name: "Environmental Science",
                    lessons: [
                        "Introduction to Environmental Science",
                        "Natural Resources",
                        "Biodiversity",
                        "Ecosystems",
                        "Food Chains and Food Webs",
                        "Pollution",
                        "Climate Change",
                        "Conservation",
                        "Renewable and Nonrenewable Resources",
                        "Environmental Sustainability"
                    ]
                }
            ]
        },

        {
            id: "humanities",
            name: "Humanities",
            icon: "🏛",
            description: "Study human history, ideas, places, values, and cultures.",
            topics: [
                {
                    id: "history",
                    name: "History",
                    lessons: [
                        "Introduction to History",
                        "Historical Sources",
                        "Historical Timelines",
                        "Ancient Civilizations",
                        "Classical Civilizations",
                        "The Middle Ages",
                        "The Renaissance",
                        "The Age of Exploration",
                        "Colonialism and Imperialism",
                        "Nationalism",
                        "World War I",
                        "World War II",
                        "The Cold War",
                        "Modern World History",
                        "Philippine History"
                    ]
                },
                {
                    id: "geography",
                    name: "Geography",
                    lessons: [
                        "Introduction to Geography",
                        "Maps and Map Reading",
                        "Latitude and Longitude",
                        "Continents and Oceans",
                        "Landforms",
                        "Bodies of Water",
                        "Climate and Weather Patterns",
                        "Population and Settlement",
                        "Human-Environment Interaction",
                        "World Regions"
                    ]
                },
                {
                    id: "philosophy",
                    name: "Philosophy",
                    lessons: [
                        "Introduction to Philosophy",
                        "Branches of Philosophy",
                        "Logic and Reasoning",
                        "Knowledge and Truth",
                        "Existence and Reality",
                        "Political Philosophy",
                        "Major Philosophical Thinkers",
                        "Philosophy of Science"
                    ]
                },
                {
                    id: "ethics",
                    name: "Ethics",
                    lessons: [
                        "Introduction to Ethics",
                        "Moral Values",
                        "Right and Wrong",
                        "Ethical Decision-Making",
                        "Consequences and Responsibility",
                        "Justice and Fairness",
                        "Applied Ethics"
                    ]
                },
                {
                    id: "culture",
                    name: "Culture",
                    lessons: [
                        "Introduction to Culture",
                        "Cultural Identity",
                        "Traditions and Customs",
                        "Language and Culture",
                        "Cultural Diversity",
                        "Cultural Heritage",
                        "Globalization and Culture"
                    ]
                }
            ]
        },

        {
            id: "languages",
            name: "Languages & Literature",
            icon: "文",
            description: "Develop communication, language knowledge, and literary skills.",
            topics: [
                {
                    id: "english",
                    name: "English",
                    lessons: [
                        "Parts of Speech",
                        "Nouns",
                        "Pronouns",
                        "Verbs",
                        "Adjectives",
                        "Adverbs",
                        "Prepositions",
                        "Conjunctions",
                        "Interjections",
                        "Subject-Verb Agreement",
                        "Sentence Structure",
                        "Punctuation",
                        "Vocabulary Development",
                        "Reading Comprehension",
                        "Speaking and Listening"
                    ]
                },
                {
                    id: "filipino",
                    name: "Filipino",
                    lessons: [
                        "Wastong Gamit ng mga Salita",
                        "Bahagi ng Pananalita",
                        "Pangngalan at Panghalip",
                        "Pandiwa at Pang-uri",
                        "Pang-abay",
                        "Kayarian ng Pangungusap",
                        "Panitikan",
                        "Tula at mga Uri Nito",
                        "Tanaga, Haiku, at Tanka",
                        "Maikling Kuwento",
                        "Dula",
                        "Pag-unawa sa Binasa"
                    ]
                },
                {
                    id: "writing",
                    name: "Writing",
                    lessons: [
                        "Introduction to Writing",
                        "Sentence Construction",
                        "Paragraph Development",
                        "Topic Sentences",
                        "Writing an Introduction",
                        "Supporting Details",
                        "Writing Conclusions",
                        "Essay Structure",
                        "Narrative Writing",
                        "Descriptive Writing",
                        "Expository Writing",
                        "Argumentative Writing",
                        "Research Writing",
                        "Editing and Proofreading"
                    ]
                },
                {
                    id: "linguistics",
                    name: "Linguistics",
                    lessons: [
                        "Introduction to Linguistics",
                        "Phonetics",
                        "Phonology",
                        "Morphology",
                        "Syntax",
                        "Semantics",
                        "Pragmatics",
                        "Language Acquisition",
                        "Language Families",
                        "Sociolinguistics"
                    ]
                },
                {
                    id: "literature",
                    name: "Literature",
                    lessons: [
                        "Introduction to Literature",
                        "Literary Genres",
                        "Elements of Fiction",
                        "Characterization",
                        "Plot and Conflict",
                        "Setting and Theme",
                        "Figurative Language",
                        "Poetry Analysis",
                        "Drama and Theater Texts",
                        "Literary Criticism"
                    ]
                }
            ]
        },

        {
            id: "arts",
            name: "Arts & Culture",
            icon: "🎨",
            description: "Explore creative expression, performance, and artistic traditions.",
            topics: [
                {
                    id: "visual-arts",
                    name: "Visual Arts",
                    lessons: [
                        "Introduction to Visual Arts",
                        "Elements of Art",
                        "Principles of Design",
                        "Drawing",
                        "Painting",
                        "Sculpture",
                        "Printmaking",
                        "Color Theory",
                        "Perspective and Composition"
                    ]
                },
                {
                    id: "music",
                    name: "Music",
                    lessons: [
                        "Introduction to Music",
                        "Elements of Music",
                        "Musical Notation",
                        "Rhythm and Tempo",
                        "Melody and Harmony",
                        "Musical Instruments",
                        "Music History",
                        "Music Appreciation"
                    ]
                },
                {
                    id: "dance",
                    name: "Dance",
                    lessons: [
                        "Introduction to Dance",
                        "Elements of Dance",
                        "Dance Movements",
                        "Dance Composition",
                        "Traditional Dances",
                        "Contemporary Dance",
                        "Dance Appreciation"
                    ]
                },
                {
                    id: "theater",
                    name: "Theater",
                    lessons: [
                        "Introduction to Theater",
                        "Elements of Drama",
                        "Acting Fundamentals",
                        "Stage Directions",
                        "Stage Design",
                        "Theater Production",
                        "Theater History"
                    ]
                },
                {
                    id: "film",
                    name: "Film & Photography",
                    lessons: [
                        "Introduction to Film",
                        "Elements of Film",
                        "Cinematography",
                        "Film Editing",
                        "Storyboarding",
                        "Photography Basics",
                        "Camera Composition",
                        "Lighting in Photography"
                    ]
                }
            ]
        },

        {
            id: "technology",
            name: "Technology & Computing",
            icon: "⌘",
            description: "Learn how computers, software, and digital systems work.",
            topics: [
                {
                    id: "computer-science",
                    name: "Computer Science",
                    lessons: [
                        "Introduction to Computer Science",
                        "Computer Hardware",
                        "Computer Software",
                        "Operating Systems",
                        "Data Representation",
                        "Binary Numbers",
                        "Algorithms",
                        "Data Structures",
                        "Databases",
                        "Computer Networks"
                    ]
                },
                {
                    id: "programming",
                    name: "Programming",
                    lessons: [
                        "Introduction to Programming",
                        "Programming Languages",
                        "Variables and Data Types",
                        "Operators",
                        "Conditional Statements",
                        "Loops",
                        "Functions",
                        "Arrays",
                        "Objects",
                        "Debugging",
                        "Object-Oriented Programming",
                        "Web Development Fundamentals",
                        "HTML",
                        "CSS",
                        "JavaScript"
                    ]
                },
                {
                    id: "artificial-intelligence",
                    name: "Artificial Intelligence",
                    lessons: [
                        "Introduction to Artificial Intelligence",
                        "Machine Learning",
                        "Neural Networks",
                        "Deep Learning",
                        "Natural Language Processing",
                        "Computer Vision",
                        "AI Ethics",
                        "Responsible AI"
                    ]
                },
                {
                    id: "cybersecurity",
                    name: "Cybersecurity",
                    lessons: [
                        "Introduction to Cybersecurity",
                        "Digital Safety",
                        "Passwords and Authentication",
                        "Phishing Awareness",
                        "Malware Awareness",
                        "Data Privacy",
                        "Network Security",
                        "Cybersecurity Ethics"
                    ]
                },
                {
                    id: "robotics",
                    name: "Robotics",
                    lessons: [
                        "Introduction to Robotics",
                        "Robot Components",
                        "Sensors and Actuators",
                        "Basic Electronics",
                        "Microcontrollers",
                        "Robot Programming",
                        "Automation Fundamentals"
                    ]
                }
            ]
        },

        {
            id: "engineering",
            name: "Engineering & Applied Sciences",
            icon: "⚙",
            description: "Apply scientific and mathematical principles to solve practical problems.",
            topics: [
                {
                    id: "civil-engineering",
                    name: "Civil Engineering",
                    lessons: [
                        "Introduction to Civil Engineering",
                        "Engineering Materials",
                        "Structural Fundamentals",
                        "Surveying Fundamentals",
                        "Construction Methods",
                        "Transportation Engineering",
                        "Water Resources Engineering"
                    ]
                },
                {
                    id: "mechanical-engineering",
                    name: "Mechanical Engineering",
                    lessons: [
                        "Introduction to Mechanical Engineering",
                        "Mechanics",
                        "Thermodynamics",
                        "Fluid Mechanics",
                        "Machine Elements",
                        "Manufacturing Processes"
                    ]
                },
                {
                    id: "electrical-engineering",
                    name: "Electrical Engineering",
                    lessons: [
                        "Introduction to Electrical Engineering",
                        "Electrical Quantities",
                        "Basic Circuit Theory",
                        "Series and Parallel Circuits",
                        "Electrical Machines",
                        "Power Systems",
                        "Electrical Safety"
                    ]
                },
                {
                    id: "aerospace-engineering",
                    name: "Aerospace Engineering",
                    lessons: [
                        "Introduction to Aerospace Engineering",
                        "Principles of Flight",
                        "Aerodynamics",
                        "Aircraft Structures",
                        "Propulsion Systems",
                        "Spacecraft Fundamentals"
                    ]
                },
                {
                    id: "electronics",
                    name: "Electronics",
                    lessons: [
                        "Introduction to Electronics",
                        "Electronic Components",
                        "Resistors and Capacitors",
                        "Diodes and Transistors",
                        "Digital Electronics",
                        "Logic Gates",
                        "Circuit Design"
                    ]
                }
            ]
        },

        {
            id: "social-sciences",
            name: "Social Sciences",
            icon: "🌐",
            description: "Study people, societies, behavior, and institutions.",
            topics: [
                {
                    id: "psychology",
                    name: "Psychology",
                    lessons: [
                        "Introduction to Psychology",
                        "Branches of Psychology",
                        "Human Development",
                        "Learning and Memory",
                        "Emotion and Motivation",
                        "Personality",
                        "Social Behavior",
                        "Research Methods in Psychology"
                    ]
                },
                {
                    id: "sociology",
                    name: "Sociology",
                    lessons: [
                        "Introduction to Sociology",
                        "Society and Social Groups",
                        "Social Institutions",
                        "Socialization",
                        "Social Norms",
                        "Social Inequality",
                        "Social Change"
                    ]
                },
                {
                    id: "anthropology",
                    name: "Anthropology",
                    lessons: [
                        "Introduction to Anthropology",
                        "Human Evolution",
                        "Cultural Anthropology",
                        "Archaeology",
                        "Human Diversity",
                        "Language and Society"
                    ]
                },
                {
                    id: "political-science",
                    name: "Political Science",
                    lessons: [
                        "Introduction to Political Science",
                        "Forms of Government",
                        "Democracy",
                        "Political Ideologies",
                        "Constitutions",
                        "Citizenship",
                        "Political Institutions",
                        "Public Policy"
                    ]
                },
                {
                    id: "international-relations",
                    name: "International Relations",
                    lessons: [
                        "Introduction to International Relations",
                        "States and Sovereignty",
                        "Diplomacy",
                        "International Organizations",
                        "International Law",
                        "Global Cooperation",
                        "Conflict and Peace"
                    ]
                }
            ]
        },

        {
            id: "business",
            name: "Business & Economics",
            icon: "▤",
            description: "Understand markets, organizations, money, and enterprise.",
            topics: [
                {
                    id: "economics",
                    name: "Economics",
                    lessons: [
                        "Introduction to Economics",
                        "Scarcity and Choice",
                        "Supply and Demand",
                        "Markets",
                        "Competition",
                        "Inflation",
                        "Unemployment",
                        "Economic Growth",
                        "Macroeconomics",
                        "Microeconomics"
                    ]
                },
                {
                    id: "accounting",
                    name: "Accounting",
                    lessons: [
                        "Introduction to Accounting",
                        "Accounting Principles",
                        "Assets, Liabilities, and Equity",
                        "The Accounting Equation",
                        "Financial Statements",
                        "Recording Transactions",
                        "Budgeting"
                    ]
                },
                {
                    id: "finance",
                    name: "Finance",
                    lessons: [
                        "Introduction to Finance",
                        "Personal Budgeting",
                        "Saving and Spending",
                        "Banking Fundamentals",
                        "Interest",
                        "Financial Planning",
                        "Risk and Return"
                    ]
                },
                {
                    id: "entrepreneurship",
                    name: "Entrepreneurship",
                    lessons: [
                        "Introduction to Entrepreneurship",
                        "Identifying Opportunities",
                        "Business Ideas",
                        "Business Models",
                        "Business Plans",
                        "Marketing Fundamentals",
                        "Business Operations"
                    ]
                },
                {
                    id: "management",
                    name: "Management & Marketing",
                    lessons: [
                        "Introduction to Management",
                        "Planning and Organizing",
                        "Leadership",
                        "Decision-Making",
                        "Marketing Principles",
                        "Market Research",
                        "Customer Relations"
                    ]
                }
            ]
        },

        {
            id: "health-pe",
            name: "Health & Physical Education",
            icon: "＋",
            description: "Explore health knowledge, well-being, movement, and physical activity.",
            sections: [
                {
                    id: "health",
                    name: "Health",
                    topics: [
                        {
                            id: "anatomy",
                            name: "Anatomy & Physiology",
                            lessons: [
                                "Introduction to the Human Body",
                                "Levels of Organization",
                                "The Skeletal System",
                                "The Muscular System",
                                "The Nervous System",
                                "The Circulatory System",
                                "The Respiratory System",
                                "The Digestive System",
                                "The Endocrine System",
                                "The Immune System"
                            ]
                        },
                        {
                            id: "nutrition",
                            name: "Nutrition",
                            lessons: [
                                "Introduction to Nutrition",
                                "Macronutrients",
                                "Micronutrients",
                                "Balanced Nutrition",
                                "Food Groups",
                                "Food Safety",
                                "Reading Food Labels"
                            ]
                        },
                        {
                            id: "public-health",
                            name: "Public Health",
                            lessons: [
                                "Introduction to Public Health",
                                "Disease Prevention",
                                "Communicable Diseases",
                                "Noncommunicable Diseases",
                                "Community Health",
                                "Health Education",
                                "Environmental Health"
                            ]
                        },
                        {
                            id: "mental-wellbeing",
                            name: "Mental Well-being",
                            lessons: [
                                "Understanding Well-being",
                                "Stress and Coping",
                                "Healthy Relationships",
                                "Emotional Awareness",
                                "Seeking Support",
                                "Healthy Daily Habits"
                            ]
                        }
                    ]
                },
                {
                    id: "physical-education",
                    name: "Physical Education",
                    topics: [
                        {
                            id: "sports",
                            name: "Sports",
                            lessons: [
                                "Introduction to Sports",
                                "Team Sports",
                                "Individual Sports",
                                "Volleyball Fundamentals",
                                "Badminton Fundamentals",
                                "Basketball Fundamentals",
                                "Football Fundamentals",
                                "Sportsmanship and Fair Play"
                            ]
                        },
                        {
                            id: "fitness",
                            name: "Fitness",
                            lessons: [
                                "Introduction to Physical Fitness",
                                "Components of Fitness",
                                "Cardiovascular Endurance",
                                "Muscular Strength and Endurance",
                                "Flexibility",
                                "Coordination and Balance",
                                "Principles of Physical Activity",
                                "Exercise Safety"
                            ]
                        },
                        {
                            id: "movement",
                            name: "Movement & Dance",
                            lessons: [
                                "Fundamental Movement Skills",
                                "Locomotor Movements",
                                "Non-Locomotor Movements",
                                "Manipulative Skills",
                                "Rhythmic Activities",
                                "Dance and Movement"
                            ]
                        }
                    ]
                }
            ]
        },

        {
            id: "agriculture",
            name: "Agriculture & Environment",
            icon: "🌱",
            description: "Explore food production, natural systems, and sustainability.",
            topics: [
                {
                    id: "agriculture-basics",
                    name: "Agriculture",
                    lessons: [
                        "Introduction to Agriculture",
                        "Types of Agriculture",
                        "Soil Science",
                        "Plant Cultivation",
                        "Crop Production",
                        "Pest Management",
                        "Agricultural Technology"
                    ]
                },
                {
                    id: "forestry",
                    name: "Forestry",
                    lessons: [
                        "Introduction to Forestry",
                        "Forest Ecosystems",
                        "Forest Resources",
                        "Forest Conservation",
                        "Deforestation",
                        "Reforestation"
                    ]
                },
                {
                    id: "ecology",
                    name: "Ecology",
                    lessons: [
                        "Introduction to Ecology",
                        "Populations and Communities",
                        "Ecosystem Relationships",
                        "Biodiversity Conservation",
                        "Ecological Succession",
                        "Human Impacts on Ecosystems"
                    ]
                },
                {
                    id: "sustainability",
                    name: "Sustainability",
                    lessons: [
                        "Introduction to Sustainability",
                        "Sustainable Development",
                        "Renewable Energy",
                        "Waste Management",
                        "Circular Economy",
                        "Sustainable Communities"
                    ]
                }
            ]
        },

        {
            id: "technical-vocational",
            name: "Technical & Vocational Studies",
            icon: "🔧",
            description: "Develop practical knowledge and skills for technical fields.",
            topics: [
                {
                    id: "automotive",
                    name: "Automotive",
                    lessons: [
                        "Introduction to Automotive Technology",
                        "Basic Vehicle Systems",
                        "Engine Fundamentals",
                        "Vehicle Electrical Systems",
                        "Automotive Maintenance",
                        "Workshop Safety"
                    ]
                },
                {
                    id: "plumbing",
                    name: "Plumbing",
                    lessons: [
                        "Introduction to Plumbing",
                        "Plumbing Materials",
                        "Water Supply Systems",
                        "Drainage Systems",
                        "Plumbing Plans",
                        "Plumbing Safety"
                    ]
                },
                {
                    id: "woodworking",
                    name: "Woodworking",
                    lessons: [
                        "Introduction to Woodworking",
                        "Types of Wood",
                        "Woodworking Tools",
                        "Measuring and Marking",
                        "Wood Joints",
                        "Finishing Techniques",
                        "Workshop Safety"
                    ]
                },
                {
                    id: "construction",
                    name: "Construction",
                    lessons: [
                        "Introduction to Construction",
                        "Construction Materials",
                        "Reading Technical Drawings",
                        "Basic Building Methods",
                        "Construction Safety",
                        "Project Planning"
                    ]
                },
                {
                    id: "hospitality",
                    name: "Hospitality",
                    lessons: [
                        "Introduction to Hospitality",
                        "Customer Service",
                        "Food Service Fundamentals",
                        "Housekeeping Fundamentals",
                        "Tourism Fundamentals",
                        "Workplace Professionalism"
                    ]
                }
            ]
        }
    ];

    // ----------------------------------------
    // 2. ELEMENTS
    // ----------------------------------------

    const home = document.getElementById("learning-home");
    const detail = document.getElementById("learning-detail");
    const detailContent = document.getElementById("learning-detail-content");
    const subjectGrid = document.getElementById("subject-grid");
    const globalSearch = document.getElementById("global-search");
    const globalResults = document.getElementById("global-search-results");
    const backButton = document.getElementById("learning-back");

    if (!home || !detail || !detailContent || !subjectGrid) {
        console.error("PELDRA Learning Center: Required HTML elements were not found.");
        return;
    }

    let currentView = "subjects";
    let currentSubject = null;
    let currentSection = null;
    let currentTopic = null;

    // ----------------------------------------
    // 3. HELPERS
    // ----------------------------------------

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function allTopics(subject) {
        if (subject.sections) {
            return subject.sections.flatMap(section =>
                section.topics.map(topic => ({
                    ...topic,
                    sectionId: section.id,
                    sectionName: section.name
                }))
            );
        }

        return subject.topics || [];
    }

    function countLessons(subject) {
        return allTopics(subject).reduce(
            (total, topic) => total + topic.lessons.length,
            0
        );
    }

    function showHome() {
        home.classList.remove("hidden");
        detail.classList.add("hidden");
        currentView = "subjects";
        currentSubject = null;
        currentSection = null;
        currentTopic = null;
    }

    function showDetail() {
        home.classList.add("hidden");
        detail.classList.remove("hidden");
    }

    function renderSubjects() {
        showHome();

        subjectGrid.innerHTML = catalog.map(subject => `
            <button class="subject-card" type="button"
                data-subject="${escapeHTML(subject.id)}">
                <span class="subject-icon">${escapeHTML(subject.icon)}</span>
                <h3>${escapeHTML(subject.name)}</h3>
                <p>${escapeHTML(subject.description)}</p>
                <span class="lesson-meta">
                    ${countLessons(subject)} catalog entries
                </span>
            </button>
        `).join("");
    }

    // ----------------------------------------
    // 4. SUBJECT VIEW
    // ----------------------------------------

    function renderSubject(subject) {
        currentView = "topics";
        currentSubject = subject;
        currentSection = null;
        currentTopic = null;

        showDetail();

        if (subject.sections) {
            detailContent.innerHTML = `
                <h2 class="detail-title">${escapeHTML(subject.name)}</h2>
                <p class="detail-description">${escapeHTML(subject.description)}</p>
                <p>Select a learning area to explore.</p>

                <div class="discipline-list">
                    ${subject.sections.map(section => `
                        <button class="discipline-item" type="button"
                            data-section="${escapeHTML(section.id)}">
                            <strong>${escapeHTML(section.name)}</strong>
                            <span>${section.topics.length} topics</span>
                        </button>
                    `).join("")}
                </div>
            `;
            return;
        }

        detailContent.innerHTML = `
            <h2 class="detail-title">${escapeHTML(subject.name)}</h2>
            <p class="detail-description">${escapeHTML(subject.description)}</p>

            <div class="search-box">
                <span>⌕</span>
                <input id="subject-search"
                    placeholder="Search topics and lessons in ${escapeHTML(subject.name)}...">
            </div>

            <div id="subject-search-results" class="learning-results"></div>

            <h3 class="detail-section-title">Topics</h3>
            <div class="topic-list">
                ${subject.topics.map(topic => `
                    <button class="topic-item" type="button"
                        data-topic="${escapeHTML(topic.id)}">
                        <strong>${escapeHTML(topic.name)}</strong>
                        <span>${topic.lessons.length} lessons</span>
                    </button>
                `).join("")}
            </div>
        `;

        attachScopedSearch(subject, null);
    }

    // ----------------------------------------
    // 5. HEALTH / PE SECTION VIEW
    // ----------------------------------------

    function renderSection(subject, section) {
        currentView = "section";
        currentSubject = subject;
        currentSection = section;
        currentTopic = null;

        showDetail();

        detailContent.innerHTML = `
            <h2 class="detail-title">${escapeHTML(section.name)}</h2>
            <p class="detail-description">
                Explore the topics and lessons in ${escapeHTML(section.name)}.
            </p>

            <div class="search-box">
                <span>⌕</span>
                <input id="subject-search"
                    placeholder="Search ${escapeHTML(section.name)} topics and lessons...">
            </div>

            <div id="subject-search-results" class="learning-results"></div>

            <h3 class="detail-section-title">Topics</h3>
            <div class="topic-list">
                ${section.topics.map(topic => `
                    <button class="topic-item" type="button"
                        data-topic="${escapeHTML(topic.id)}">
                        <strong>${escapeHTML(topic.name)}</strong>
                        <span>${topic.lessons.length} lessons</span>
                    </button>
                `).join("")}
            </div>
        `;

        attachScopedSearch(subject, section);
    }

    // ----------------------------------------
    // 6. TOPIC VIEW
    // ----------------------------------------

    function renderTopic(subject, topic, section = null) {
        currentView = "lessons";
        currentSubject = subject;
        currentSection = section;
        currentTopic = topic;

        showDetail();

        detailContent.innerHTML = `
            <h2 class="detail-title">${escapeHTML(topic.name)}</h2>
            <p class="detail-description">
                Individual lessons in ${escapeHTML(topic.name)}.
            </p>

            <div class="search-box">
                <span>⌕</span>
                <input id="topic-search"
                    placeholder="Search lessons in ${escapeHTML(topic.name)}...">
            </div>

            <div id="topic-search-results" class="learning-results"></div>

            <h3 class="detail-section-title">Lessons</h3>
            <div class="topic-list">
                ${topic.lessons.map((lesson, index) => `
                    <button class="topic-item lesson-item" type="button"
                        data-lesson-index="${index}">
                        <strong>${escapeHTML(lesson)}</strong>
                        <span>Open lesson →</span>
                    </button>
                `).join("")}
            </div>
        `;

        const search = document.getElementById("topic-search");
        const results = document.getElementById("topic-search-results");

        search.addEventListener("input", () => {
            const query = search.value.trim().toLowerCase();

            if (!query) {
                results.innerHTML = "";
                return;
            }

            const matches = topic.lessons
                .map((lesson, index) => ({ lesson, index }))
                .filter(item => item.lesson.toLowerCase().includes(query));

            results.innerHTML = matches.length
                ? matches.map(item => `
                    <button class="result-item" type="button"
                        data-lesson-index="${item.index}">
                        ${escapeHTML(item.lesson)}
                    </button>
                `).join("")
                : `<p class="no-results">No matching lessons found.</p>`;
        });
    }

    // ----------------------------------------
    // 7. LESSON VIEW
    // ----------------------------------------

    function renderLesson(topic, lesson) {
        currentView = "lesson";
        showDetail();

        detailContent.innerHTML = `
            <h2 class="detail-title">${escapeHTML(lesson)}</h2>
            <p class="detail-description">
                ${escapeHTML(topic.name)} · Learning lesson
            </p>

            <div class="lesson-content">
                <h3>Lesson overview</h3>
                <p>
                    This lesson is part of PELDRA's ${escapeHTML(topic.name)}
                    learning collection.
                </p>

                <h3>Learning objectives</h3>
                <p>Objectives and detailed lesson content will be added
                as this lesson is developed and reviewed.</p>

                <h3>Lesson material</h3>
                <p>
                    This catalog entry is currently awaiting its full
                    educational content, examples, activities, and references.
                </p>

                <h3>References</h3>
                <p>Verified learning references will be listed here.</p>

                <p class="lesson-meta">
                    Content status: Catalog entry — not yet developed.
                </p>
            </div>
        `;
    }

    // ----------------------------------------
    // 8. SEARCH
    // ----------------------------------------

    function searchCatalog(query, subjectLimit = null, sectionLimit = null) {
        const term = query.toLowerCase();
        const results = [];

        const subjects = subjectLimit ? [subjectLimit] : catalog;

        subjects.forEach(subject => {
            const topics = sectionLimit
                ? sectionLimit.topics.map(topic => ({
                    ...topic,
                    sectionName: sectionLimit.name
                }))
                : allTopics(subject);

            topics.forEach(topic => {
                topic.lessons.forEach(lesson => {
                    const matches =
                        lesson.toLowerCase().includes(term) ||
                        topic.name.toLowerCase().includes(term) ||
                        subject.name.toLowerCase().includes(term);

                    if (matches) {
                        results.push({
                            subject,
                            topic,
                            lesson
                        });
                    }
                });
            });
        });

        return results;
    }

    function resultHTML(result) {
        return `
            <button class="result-item" type="button"
                data-result-subject="${escapeHTML(result.subject.id)}"
                data-result-topic="${escapeHTML(result.topic.id)}"
                data-result-lesson="${escapeHTML(result.lesson)}">
                <strong>${escapeHTML(result.lesson)}</strong>
                <span>
                    ${escapeHTML(result.subject.name)}
                    → ${escapeHTML(result.topic.name)}
                    ${result.topic.sectionName
                        ? " → " + escapeHTML(result.topic.sectionName)
                        : ""}
                </span>
            </button>
        `;
    }

    function attachScopedSearch(subject, section) {
        const search = document.getElementById("subject-search");
        const results = document.getElementById("subject-search-results");

        search.addEventListener("input", () => {
            const query = search.value.trim();

            if (!query) {
                results.innerHTML = "";
                return;
            }

            const matches = searchCatalog(query, subject, section);

            results.innerHTML = matches.length
                ? matches.map(resultHTML).join("")
                : `<p class="no-results">No matching topics or lessons found.</p>`;
        });
    }

    // ----------------------------------------
    // 9. CLICK HANDLING
    // ----------------------------------------

    document.addEventListener("click", event => {
        const subjectButton = event.target.closest("[data-subject]");
        if (subjectButton && subjectGrid.contains(subjectButton)) {
            const subject = catalog.find(
                item => item.id === subjectButton.dataset.subject
            );
            if (subject) renderSubject(subject);
            return;
        }

        const sectionButton = event.target.closest("[data-section]");
        if (sectionButton && detailContent.contains(sectionButton)) {
            const section = currentSubject?.sections?.find(
                item => item.id === sectionButton.dataset.section
            );
            if (section) renderSection(currentSubject, section);
            return;
        }

        const topicButton = event.target.closest("[data-topic]");
        if (topicButton && detailContent.contains(topicButton)) {
            const topics = currentSection
                ? currentSection.topics
                : currentSubject?.topics || [];

            const topic = topics.find(
                item => item.id === topicButton.dataset.topic
            );

            if (topic) renderTopic(currentSubject, topic, currentSection);
            return;
        }

        const lessonButton = event.target.closest("[data-lesson-index]");
        if (lessonButton && detailContent.contains(lessonButton)) {
            const index = Number(lessonButton.dataset.lessonIndex);
            const lesson = currentTopic?.lessons[index];

            if (lesson) renderLesson(currentTopic, lesson);
            return;
        }

        const resultButton = event.target.closest("[data-result-lesson]");
        if (resultButton && detailContent.contains(resultButton)) {
            const subject = catalog.find(
                item => item.id === resultButton.dataset.resultSubject
            );

            if (!subject) return;

            let topic = null;
            let section = null;

            if (subject.sections) {
                for (const candidate of subject.sections) {
                    topic = candidate.topics.find(
                        item => item.id === resultButton.dataset.resultTopic
                    );
                    if (topic) {
                        section = candidate;
                        break;
                    }
                }
            } else {
                topic = subject.topics.find(
                    item => item.id === resultButton.dataset.resultTopic
                );
            }

            if (topic) {
                renderTopic(subject, topic, section);
                renderLesson(topic, resultButton.dataset.resultLesson);
            }
        }
    });

    // ----------------------------------------
    // 10. GLOBAL SEARCH
    // ----------------------------------------

    if (globalSearch && globalResults) {
        globalSearch.addEventListener("input", () => {
            const query = globalSearch.value.trim();

            if (!query) {
                globalResults.classList.add("hidden");
                globalResults.innerHTML = "";
                return;
            }

            const matches = searchCatalog(query);

            globalResults.classList.remove("hidden");

            globalResults.innerHTML = `
                <h3 class="result-heading">
                    Search results (${matches.length})
                </h3>
                ${matches.length
                    ? matches.slice(0, 100).map(resultHTML).join("")
                    : `<p class="no-results">No matching subjects, topics, or lessons found.</p>`
                }
            `;
        });

        globalResults.addEventListener("click", event => {
            const resultButton = event.target.closest("[data-result-lesson]");
            if (!resultButton) return;

            const subject = catalog.find(
                item => item.id === resultButton.dataset.resultSubject
            );

            if (!subject) return;

            let topic = null;
            let section = null;

            if (subject.sections) {
                for (const candidate of subject.sections) {
                    topic = candidate.topics.find(
                        item => item.id === resultButton.dataset.resultTopic
                    );
                    if (topic) {
                        section = candidate;
                        break;
                    }
                }
            } else {
                topic = subject.topics.find(
                    item => item.id === resultButton.dataset.resultTopic
                );
            }

            if (topic) {
                renderTopic(subject, topic, section);
                renderLesson(topic, resultButton.dataset.resultLesson);
                globalResults.classList.add("hidden");
            }
        });
    }

    // ----------------------------------------
    // 11. BACK NAVIGATION
    // ----------------------------------------

    if (backButton) {
        backButton.addEventListener("click", () => {
            if (currentView === "lesson" && currentTopic) {
                renderTopic(currentSubject, currentTopic, currentSection);
            } else if (currentView === "lessons" && currentSubject) {
                if (currentSection) {
                    renderSection(currentSubject, currentSection);
                } else {
                    renderSubject(currentSubject);
                }
            } else if (currentView === "section" && currentSubject) {
                renderSubject(currentSubject);
            } else {
                renderSubjects();
            }
        });
    }

    // ----------------------------------------
    // 12. INITIALIZE
    // ----------------------------------------

    renderSubjects();

    console.log("PELDRA Learning Center loaded.");
    console.log("Catalog subjects:", catalog.length);
})();