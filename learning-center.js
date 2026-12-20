
/* =========================================================
   PELDRA LEARNING CENTER
   Complete four-level learning catalogue
   Subject → Core Topic → Topic → Individual Lesson
   ========================================================= */

(() => {
"use strict";

/* =========================================================
   1. CATALOGUE DATA
   ========================================================= */

// Format:
// Subject: [Core Topic, [Topics]]

const RAW_CATALOG = [
{
name:"Mathematics",
icon:"∑",
description:"The study of numbers, patterns, structures and problem-solving.",
cores:[
["Mathematical Foundations",["Numbers and Numerals","Number Systems","Basic Operations","Fractions","Decimals","Percentages","Ratios and Proportions","Exponents and Radicals","Order of Operations","Estimation and Rounding"]],
["Arithmetic",["Whole Number Arithmetic","Integer Operations","Fraction Operations","Decimal Operations","Percentage Calculations","Ratio Problems","Proportional Reasoning","Measurement Calculations"]],
["Algebra",["Variables and Constants","Algebraic Expressions","Linear Equations","Linear Inequalities","Polynomials","Factoring","Quadratic Equations","Rational Expressions","Radical Expressions","Systems of Equations","Functions and Relations","Sequences and Series","Exponential Equations","Logarithmic Equations"]],
["Geometry",["Points Lines and Planes","Angles","Triangles","Quadrilaterals","Polygons","Circles","Perimeter and Area","Surface Area and Volume","Coordinate Geometry","Transformations","Congruence and Similarity","Geometric Proofs","Vectors in Geometry"]],
["Trigonometry",["Angle Measurement","Right Triangle Trigonometry","Sine Cosine and Tangent","Trigonometric Identities","Unit Circle","Graphs of Trigonometric Functions","Inverse Trigonometric Functions","Trigonometric Equations","Laws of Sines and Cosines"]],
["Calculus",["Limits","Continuity","Derivatives","Differentiation Rules","Applications of Derivatives","Integrals","Integration Techniques","Definite Integrals","Applications of Integration","Sequences and Series","Multivariable Calculus"]],
["Statistics",["Data Collection","Data Classification","Frequency Distributions","Measures of Central Tendency","Measures of Variability","Data Visualization","Correlation","Regression","Sampling","Statistical Inference","Hypothesis Testing"]],
["Probability",["Basic Probability","Sample Spaces","Counting Principles","Permutations","Combinations","Conditional Probability","Independent Events","Probability Distributions","Expected Value","Bayesian Probability"]],
["Number Theory",["Divisibility","Prime Numbers","Factors and Multiples","Greatest Common Divisor","Least Common Multiple","Modular Arithmetic","Diophantine Equations","Congruences"]],
["Discrete Mathematics",["Sets","Relations","Functions","Logic","Combinatorics","Graph Theory","Trees","Algorithms","Recurrence Relations","Boolean Algebra"]],
["Linear Algebra",["Vectors","Matrices","Matrix Operations","Determinants","Systems of Linear Equations","Vector Spaces","Linear Transformations","Eigenvalues and Eigenvectors"]],
["Mathematical Logic",["Propositional Logic","Predicate Logic","Logical Equivalence","Proof Techniques","Quantifiers","Set Theory","Formal Systems"]],
["Mathematical Analysis",["Real Numbers","Sequences","Series","Limits of Functions","Continuity","Differentiability","Metric Spaces","Complex Analysis"]],
["Differential Equations",["First-Order Equations","Second-Order Equations","Linear Differential Equations","Systems of Differential Equations","Partial Differential Equations","Numerical Solutions"]],
["Applied Mathematics",["Mathematical Modeling","Optimization","Operations Research","Financial Mathematics","Mathematical Physics","Computational Mathematics"]],
["Numerical Mathematics",["Numerical Approximation","Error Analysis","Numerical Integration","Numerical Differentiation","Numerical Linear Algebra","Computational Methods"]],
["Topology",["Topological Spaces","Open and Closed Sets","Continuity in Topology","Compactness","Connectedness","Metric Topology"]]
]},
{
name:"Science",
icon:"⚛",
description:"Understanding the natural world through observation and experimentation.",
cores:[
["Biology",["Cell Biology","Cell Structure","Cell Division","Genetics","Heredity","Evolution","Ecology","Human Biology","Plant Biology","Animal Biology","Microbiology","Biotechnology","Molecular Biology","Anatomy and Physiology"]],
["Chemistry",["Atomic Structure","Elements and Compounds","Periodic Table","Chemical Bonding","Chemical Reactions","Chemical Equations","Stoichiometry","Acids and Bases","Solutions","Reaction Rates","Chemical Equilibrium","Organic Chemistry","Inorganic Chemistry","Electrochemistry"]],
["Physics",["Measurement and Units","Motion","Forces","Newton's Laws","Work and Energy","Momentum","Gravity","Waves","Sound","Light","Optics","Electricity","Magnetism","Thermodynamics","Modern Physics","Nuclear Physics"]],
["Earth Science",["Earth's Structure","Minerals and Rocks","Plate Tectonics","Earthquakes","Volcanoes","Weathering and Erosion","Soil","Atmosphere","Weather","Climate","Oceans","Water Cycle","Geologic Time"]],
["Astronomy",["Solar System","Sun and Stars","Moon","Planets","Galaxies","Universe","Cosmology","Space Exploration","Telescopes","Black Holes"]],
["Environmental Science",["Ecosystems","Biodiversity","Climate Change","Pollution","Conservation","Natural Resources","Sustainability","Waste Management","Environmental Chemistry"]],
["Scientific Research",["Scientific Method","Observation","Hypothesis","Variables","Experimental Design","Data Analysis","Scientific Models","Research Ethics","Scientific Communication"]],
["Microbiology",["Bacteria","Viruses","Fungi","Protozoa","Microbial Growth","Microbial Genetics","Immunology Foundations","Microbial Ecology"]],
["Genetics and Genomics",["DNA","RNA","Genes","Chromosomes","Inheritance Patterns","Mutations","Gene Expression","Genetic Engineering","Genomics"]],
["Neuroscience",["Nervous System","Neurons","Brain Structure","Brain Functions","Sensory Systems","Learning and Memory","Neurobiology"]],
["Materials Science",["Properties of Materials","Metals","Polymers","Ceramics","Composites","Material Testing","Nanomaterials"]],
["Ocean Science",["Ocean Zones","Marine Ecosystems","Ocean Currents","Marine Biodiversity","Ocean Chemistry","Ocean Conservation"]]
]},
{
name:"Humanities",
icon:"🏛",
description:"Human experience, history, ideas, values and civilizations.",
cores:[
["History",["Ancient Civilizations","Classical Civilizations","Medieval History","Renaissance","Age of Exploration","Colonialism","Imperialism","Revolutions","Nationalism","World War I","World War II","Cold War","Modern History","Philippine History"]],
["Geography",["Physical Geography","Human Geography","Population Geography","Economic Geography","Political Geography","Cultural Geography","Urban Geography","Cartography","Geographic Information Systems"]],
["Philosophy",["Introduction to Philosophy","Epistemology","Metaphysics","Logic","Ethics","Political Philosophy","Philosophy of Science","Aesthetics","Eastern Philosophy","Western Philosophy"]],
["Ethics",["Moral Principles","Moral Reasoning","Virtue Ethics","Consequentialism","Deontology","Applied Ethics","Professional Ethics","Environmental Ethics"]],
["Culture and Civilization",["Cultural Identity","Traditions","Belief Systems","Social Customs","World Civilizations","Cultural Exchange","Cultural Heritage"]],
["Religious Studies",["World Religions","Religious Texts","Religious Traditions","Comparative Religion","Religion and Society","Religion and Philosophy"]],
["Archaeology",["Archaeological Methods","Ancient Artifacts","Excavation","Dating Methods","Prehistoric Societies","Cultural Archaeology"]],
["Classical Studies",["Ancient Greece","Ancient Rome","Classical Mythology","Classical Literature","Ancient Philosophy"]],
["Art History",["Prehistoric Art","Ancient Art","Medieval Art","Renaissance Art","Modern Art","Contemporary Art"]],
["Linguistic History",["Language Origins","Language Families","Language Change","Historical Linguistics"]]
]},
{
name:"Languages & Literature",
icon:"文",
description:"Language, communication, literature and expression.",
cores:[
["English Language",["Grammar","Parts of Speech","Sentence Structure","Punctuation","Vocabulary","Reading Comprehension","Speaking","Listening","Academic English"]],
["Filipino Language",["Wika at Gramatika","Bahagi ng Pananalita","Pangungusap","Talasalitaan","Pagbasa","Pagsulat","Pagsasalita","Panitikan"]],
["World Languages",["Spanish","Mandarin Chinese","Japanese","Korean","French","German","Arabic","Other Languages"]],
["Linguistics",["Phonetics","Phonology","Morphology","Syntax","Semantics","Pragmatics","Sociolinguistics","Psycholinguistics"]],
["Literature",["Poetry","Short Stories","Novels","Drama","Mythology","Folklore","Literary Genres","Literary Analysis","World Literature","Philippine Literature"]],
["Writing",["Paragraph Writing","Essay Writing","Creative Writing","Technical Writing","Research Writing","Argumentative Writing","Narrative Writing","Editing and Revision"]],
["Communication",["Verbal Communication","Nonverbal Communication","Public Speaking","Interpersonal Communication","Media Literacy","Digital Communication"]],
["Translation Studies",["Translation Principles","Interpretation","Literary Translation","Technical Translation","Translation Ethics"]],
["Rhetoric",["Persuasion","Argumentation","Rhetorical Devices","Speech Writing","Critical Reading"]],
["Language Learning",["Pronunciation","Vocabulary Development","Grammar Practice","Language Acquisition","Conversation Skills"]]
]},
{
name:"Arts & Culture",
icon:"🎨",
description:"Creative expression, performance, design and cultural heritage.",
cores:[
["Visual Arts",["Drawing","Painting","Sculpture","Printmaking","Illustration","Mixed Media","Color Theory","Composition"]],
["Music",["Music Theory","Rhythm","Melody","Harmony","Musical Instruments","Music History","Composition","Music Performance"]],
["Dance",["Dance Fundamentals","Ballet","Contemporary Dance","Folk Dance","Cultural Dance","Choreography","Dance History"]],
["Theater",["Acting","Stagecraft","Playwriting","Directing","Stage Design","Theater History","Performance"]],
["Film",["Film History","Cinematography","Screenwriting","Film Editing","Sound Design","Documentary Film","Film Analysis"]],
["Photography",["Camera Basics","Exposure","Lighting","Composition","Portrait Photography","Landscape Photography","Photo Editing"]],
["Graphic Design",["Design Principles","Typography","Layout","Brand Identity","Digital Illustration","Visual Communication"]],
["Architecture and Design",["Design Fundamentals","Architectural History","Building Design","Interior Design","Landscape Design"]],
["Art Appreciation",["Elements of Art","Principles of Design","Art Criticism","Art Interpretation","Cultural Art Forms"]],
["Crafts and Heritage",["Traditional Crafts","Textile Arts","Ceramics","Wood Crafts","Cultural Heritage Preservation"]]
]},
{
name:"Technology & Computing",
icon:"💻",
description:"Computers, digital systems, programming and emerging technologies.",
cores:[
["Computer Science",["Algorithms","Data Structures","Computational Thinking","Programming Concepts","Operating Systems","Computer Architecture","Theory of Computation"]],
["Programming",["HTML","CSS","JavaScript","Python","Java","C Programming","Object-Oriented Programming","Web Development","Debugging","Software Testing"]],
["Artificial Intelligence",["AI Fundamentals","Machine Learning","Neural Networks","Deep Learning","Natural Language Processing","Computer Vision","AI Ethics","Generative AI"]],
["Cybersecurity",["Security Fundamentals","Network Security","Encryption","Authentication","Privacy","Threat Awareness","Digital Safety","Ethical Hacking Concepts"]],
["Information Technology",["Computer Hardware","Software Systems","IT Support","Cloud Computing","Databases","IT Infrastructure","Technical Support"]],
["Networking",["Network Fundamentals","IP Addressing","Routing","Switching","Wireless Networks","Network Protocols","Network Administration"]],
["Data Science",["Data Collection","Data Cleaning","Data Visualization","Data Analysis","Statistical Learning","Big Data","Data Ethics"]],
["Robotics",["Robot Components","Sensors","Actuators","Control Systems","Robot Programming","Autonomous Systems"]],
["Electronics",["Electronic Components","Circuits","Digital Electronics","Analog Electronics","Microcontrollers","Sensors","Embedded Systems"]],
["Human-Computer Interaction",["Interface Design","User Experience","Accessibility","Usability Testing","Interaction Design"]],
["Digital Media",["Digital Content","Animation","Video Editing","Audio Editing","Interactive Media"]],
["Information Systems",["Systems Analysis","Database Systems","Business Information Systems","Systems Design","Information Management"]]
]},
{
name:"Engineering & Applied Sciences",
icon:"⚙",
description:"Applying scientific and mathematical principles to real-world systems.",
cores:[
["Civil Engineering",["Structural Engineering","Geotechnical Engineering","Transportation Engineering","Water Resources","Construction Materials","Surveying"]],
["Mechanical Engineering",["Mechanics","Thermodynamics","Fluid Mechanics","Machine Design","Manufacturing","Heat Transfer"]],
["Electrical Engineering",["Circuit Analysis","Power Systems","Electrical Machines","Control Systems","Signal Processing","Electrical Safety"]],
["Electronics Engineering",["Electronic Circuits","Semiconductor Devices","Digital Systems","Communication Systems","Microelectronics"]],
["Aerospace Engineering",["Aerodynamics","Aircraft Structures","Propulsion","Flight Mechanics","Spacecraft Systems"]],
["Chemical Engineering",["Chemical Processes","Mass Transfer","Heat Transfer","Reaction Engineering","Process Control"]],
["Industrial Engineering",["Operations Research","Quality Engineering","Production Systems","Ergonomics","Supply Chain Systems"]],
["Computer Engineering",["Computer Hardware Design","Digital Logic","Embedded Systems","Computer Networks","Processor Architecture"]],
["Environmental Engineering",["Water Treatment","Wastewater Treatment","Air Pollution Control","Solid Waste Systems","Environmental Impact"]],
["Materials Engineering",["Material Properties","Metallurgy","Polymers","Ceramics","Composite Materials","Materials Testing"]],
["Biomedical Engineering",["Medical Devices","Biomechanics","Biomaterials","Medical Imaging","Bioinstrumentation"]],
["Engineering Mathematics",["Engineering Calculus","Numerical Methods","Engineering Statistics","Modeling and Simulation"]]
]},
{
name:"Social Sciences",
icon:"🌐",
description:"People, societies, institutions and human behavior.",
cores:[
["Psychology",["Introduction to Psychology","Developmental Psychology","Cognitive Psychology","Social Psychology","Behavioral Psychology","Personality","Learning","Emotion"]],
["Sociology",["Social Institutions","Social Groups","Social Stratification","Social Change","Family","Education and Society","Culture and Society"]],
["Anthropology",["Cultural Anthropology","Biological Anthropology","Archaeology","Linguistic Anthropology","Human Evolution","Ethnography"]],
["Political Science",["Political Systems","Government","Political Ideologies","Public Policy","Political Theory","Comparative Politics","Political Institutions"]],
["Economics and Society",["Economic Behavior","Labor","Poverty","Inequality","Development","Globalization","Social Welfare"]],
["International Relations",["Diplomacy","International Organizations","Foreign Policy","Conflict and Cooperation","International Law","Global Governance"]],
["Communication Studies",["Mass Communication","Media Studies","Interpersonal Communication","Digital Media","Public Opinion"]],
["Criminology",["Crime and Society","Criminal Justice","Law Enforcement","Corrections","Crime Prevention","Forensic Foundations"]],
["Demography",["Population Studies","Birth and Death Rates","Migration","Population Growth","Population Policies"]],
["Public Administration",["Public Organizations","Public Management","Governance","Public Services","Policy Implementation"]]
]},
{
name:"Business & Economics",
icon:"📊",
description:"Organizations, markets, money, management and entrepreneurship.",
cores:[
["Economics",["Microeconomics","Macroeconomics","Supply and Demand","Market Structures","Economic Growth","Inflation","Unemployment","International Economics","Development Economics"]],
["Accounting",["Accounting Principles","Financial Statements","Bookkeeping","Cost Accounting","Managerial Accounting","Auditing","Taxation"]],
["Finance",["Financial Literacy","Personal Finance","Banking","Investments","Financial Markets","Corporate Finance","Risk Management"]],
["Entrepreneurship",["Business Ideas","Business Models","Business Planning","Market Research","Startup Management","Business Ethics"]],
["Management",["Management Principles","Leadership","Organizational Behavior","Strategic Management","Human Resources","Operations Management"]],
["Marketing",["Marketing Principles","Consumer Behavior","Market Research","Branding","Digital Marketing","Advertising","Sales"]],
["Business Law",["Legal Foundations","Contracts","Business Regulations","Consumer Protection","Employment Law","Intellectual Property"]],
["Business Analytics",["Business Data","Forecasting","Performance Measurement","Decision Analysis","Data Visualization"]],
["International Business",["Global Trade","International Markets","Cross-Cultural Management","Global Supply Chains"]],
["Project Management",["Project Planning","Scheduling","Budgeting","Risk Management","Project Evaluation"]]
]},
{
name:"Health & Physical Education",
icon:"❤",
description:"Health knowledge, human well-being, movement and physical activity.",
cores:[
["Health Education",["Personal Health","Mental Well-Being","Emotional Health","Social Health","Healthy Relationships","Health Literacy"]],
["Human Anatomy",["Skeletal System","Muscular System","Nervous System","Circulatory System","Respiratory System","Digestive System","Urinary System","Endocrine System","Reproductive System"]],
["Human Physiology",["Homeostasis","Body Systems","Muscle Function","Nerve Function","Blood Circulation","Respiration","Digestion"]],
["Nutrition",["Nutrients","Balanced Diet","Macronutrients","Micronutrients","Food Safety","Nutrition Across Life Stages"]],
["Medicine and Health Sciences",["Medical Terminology","Disease Prevention","Infectious Diseases","Noncommunicable Diseases","First Aid Awareness","Healthcare Systems"]],
["Public Health",["Epidemiology","Community Health","Health Promotion","Disease Prevention","Environmental Health","Health Policy"]],
["Physical Education",["Physical Fitness","Movement Skills","Exercise Principles","Sportsmanship","Physical Activity Planning"]],
["Team Sports",["Basketball","Volleyball","Football","Baseball","Team Strategy","Sports Rules"]],
["Individual Sports",["Badminton","Tennis","Athletics","Swimming","Gymnastics","Martial Arts"]],
["Exercise Science",["Exercise Physiology","Biomechanics","Fitness Assessment","Training Principles","Recovery and Rest"]],
["Sports Science",["Sports Psychology","Sports Nutrition","Sports Injuries","Performance Analysis","Sports Coaching"]],
["Safety and Wellness",["Personal Safety","Injury Prevention","Stress Management","Sleep and Health","Healthy Lifestyle Choices"]]
]},
{
name:"Agriculture & Environment",
icon:"🌱",
description:"Food systems, plants, animals, ecosystems and natural resources.",
cores:[
["Agriculture",["Crop Production","Soil Preparation","Planting Methods","Irrigation","Fertilization","Pest Management","Harvesting"]],
["Animal Science",["Animal Anatomy","Animal Nutrition","Animal Breeding","Livestock Management","Animal Welfare","Animal Health"]],
["Horticulture",["Gardening","Ornamental Plants","Fruit Production","Vegetable Production","Plant Propagation","Greenhouse Production"]],
["Forestry",["Forest Ecology","Forest Management","Tree Identification","Reforestation","Forest Conservation"]],
["Ecology",["Ecosystems","Food Chains","Food Webs","Population Ecology","Community Ecology","Biodiversity"]],
["Environmental Management",["Resource Management","Environmental Planning","Conservation","Environmental Assessment","Sustainability"]],
["Aquaculture and Fisheries",["Aquaculture Systems","Fish Biology","Fish Nutrition","Aquatic Ecosystems","Fisheries Management"]],
["Soil Science",["Soil Formation","Soil Classification","Soil Fertility","Soil Conservation","Soil Microbiology"]],
["Climate and Natural Resources",["Climate Systems","Water Resources","Mineral Resources","Renewable Resources","Climate Adaptation"]],
["Food Systems",["Food Production","Food Processing","Food Preservation","Food Security","Sustainable Agriculture"]]
]},
{
name:"Technical & Vocational Studies",
icon:"🛠",
description:"Practical skills, trades, workplace knowledge and technical occupations.",
cores:[
["Automotive Technology",["Vehicle Systems","Engine Fundamentals","Braking Systems","Electrical Systems","Vehicle Maintenance","Automotive Diagnostics"]],
["Electrical Installation",["Electrical Safety","Wiring Fundamentals","Electrical Tools","Circuit Installation","Electrical Maintenance"]],
["Electronics Servicing",["Electronic Components","Circuit Testing","Soldering Theory","Electronic Troubleshooting","Device Maintenance"]],
["Plumbing",["Plumbing Tools","Pipe Materials","Water Supply Systems","Drainage Systems","Fixtures","Plumbing Maintenance"]],
["Woodworking",["Wood Types","Measuring and Marking","Hand Tools","Power Tool Safety","Wood Joints","Finishing"]],
["Construction",["Construction Materials","Building Methods","Technical Drawing","Site Safety","Masonry","Carpentry"]],
["Welding and Fabrication",["Welding Safety","Welding Processes","Metal Preparation","Fabrication Basics","Quality Inspection"]],
["Hospitality",["Food and Beverage Service","Housekeeping","Front Office","Guest Relations","Hospitality Operations"]],
["Cookery",["Kitchen Safety","Food Preparation","Cooking Methods","Menu Planning","Food Hygiene","Food Presentation"]],
["Information Technology Services",["Computer Setup","Operating System Support","Basic Networking","Hardware Troubleshooting","Technical Documentation"]],
["Agricultural Technology",["Farm Tools","Farm Machinery","Crop Care","Animal Care","Postharvest Handling"]],
["Entrepreneurial Skills",["Workplace Communication","Customer Service","Basic Business Planning","Financial Records","Professional Conduct"]]
]}
];

/* =========================================================
   2. LESSON GENERATION
   ========================================================= */

const lessonPatterns = [
  ["Introduction to {topic}","Understand the meaning, purpose and importance of {topic}."],
  ["Fundamental Concepts of {topic}","Explore the essential ideas, terms and principles of {topic}."],
  ["Key Principles of {topic}","Learn the main rules, relationships and processes involved in {topic}."],
  ["Types and Classifications of {topic}","Identify and compare the major types and classifications of {topic}."],
  ["Methods and Applications of {topic}","Explore common methods and practical applications of {topic}."],
  ["Examples and Real-World Uses of {topic}","Connect {topic} to real situations, examples and everyday life."],
  ["Problem-Solving in {topic}","Apply knowledge of {topic} to answer questions and solve problems."],
  ["Advanced Concepts in {topic}","Explore deeper ideas and more complex applications of {topic}."]
];

const slug = value => value.toLowerCase()
  .replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

const catalog = RAW_CATALOG.map((subject,si) => ({
  id:"subject-"+slug(subject.name),
  name:subject.name,
  icon:subject.icon,
  description:subject.description,
  coreTopics:subject.cores.map((core,ci) => ({
    id:`${si}-${ci}`,
    name:core[0],
    topics:core[1].map((topic,ti) => ({
      id:`${si}-${ci}-${ti}`,
      name:topic,
      lessons:lessonPatterns.map((pattern,li) => ({
        id:`${si}-${ci}-${ti}-${li}`,
        title:pattern[0].replaceAll("{topic}",topic),
        description:pattern[1].replaceAll("{topic}",topic),
        keywords:[topic,core[0],subject.name,pattern[0].replaceAll("{topic}",topic)],
        status:"outline",
        level:li<2?"Beginner":li<5?"Intermediate":"Advanced"
      }))
    }))
  }))
}));

/* =========================================================
   3. DOM HELPERS
   ========================================================= */

const $ = selector => document.querySelector(selector);

const escapeHTML = value => String(value).replace(/[&<>"']/g,char => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[char]));

const normalize = value => String(value || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"")
  .replace(/[^a-z0-9\s]/g," ")
  .replace(/\s+/g," ")
  .trim();

const allTopics = () => catalog.flatMap(subject =>
  subject.coreTopics.flatMap(core =>
    core.topics.map(topic => ({subject,core,topic}))
  )
);

const allLessons = () => allTopics().flatMap(item =>
  item.topic.lessons.map(lesson => ({...item,lesson}))
);

const countLessons = subject => subject.coreTopics.reduce(
  (sum,core) => sum + core.topics.reduce(
    (n,topic) => n + topic.lessons.length,0
  ),0
);

/* =========================================================
   4. LEARNING CENTER ELEMENTS
   ========================================================= */

let home = $("#learning-home");
let detail = $("#learning-detail");
let subjectGrid = $("#subject-grid");
let detailContent = $("#learning-detail-content");
let globalSearch = $("#global-search");
let globalResults = $("#global-search-results");
let backButton = $("#learning-back");

if (!subjectGrid || !detailContent) {
  console.error("PELDRA Learning Center: Required HTML elements were not found.");
  return;
}

let currentSubject = null;
let currentCore = null;
let currentTopic = null;
let currentLesson = null;
let searchScope = "global";

/* =========================================================
   5. UI HELPERS
   ========================================================= */

function showHome() {
  if(home) home.hidden = false;
  if(detail) detail.hidden = true;
  if(globalResults) globalResults.hidden = true;
  currentSubject = currentCore = currentTopic = currentLesson = null;
}

function showDetail() {
  if(home) home.hidden = true;
  if(detail) detail.hidden = false;
  if(globalResults) globalResults.hidden = true;
}

function setDetail(html) {
  detailContent.innerHTML = html;
  showDetail();
  detailContent.scrollIntoView({behavior:"smooth",block:"start"});
}

function card(title,description,meta,action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "learning-card";
  button.innerHTML = `
    <span class="learning-card-title">${escapeHTML(title)}</span>
    <span class="learning-card-description">${escapeHTML(description || "")}</span>
    <span class="learning-card-meta">${escapeHTML(meta || "")}</span>
  `;
  button.addEventListener("click",action);
  return button;
}

function heading(title,description,backText,backAction) {
  const wrapper = document.createElement("div");
  wrapper.className = "learning-heading";

  const back = document.createElement("button");
  back.className = "learning-back-link";
  back.textContent = "← " + (backText || "Back");
  back.addEventListener("click",backAction);

  const h = document.createElement("h2");
  h.textContent = title;

  const p = document.createElement("p");
  p.textContent = description || "";

  wrapper.append(back,h,p);
  return wrapper;
}

function sectionTitle(title,description) {
  const el = document.createElement("div");
  el.className = "learning-section-title";
  el.innerHTML = `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(description || "")}</p>`;
  return el;
}

function renderGrid(items,container) {
  const grid = document.createElement("div");
  grid.className = "learning-grid";
  items.forEach(item => grid.appendChild(item));
  container.appendChild(grid);
}

/* =========================================================
   6. HOME PAGE
   ========================================================= */

function renderHome() {
  showHome();
  subjectGrid.innerHTML = "";

  const intro = document.createElement("div");
  intro.className = "learning-intro";
  intro.innerHTML = `
    <h2>Explore Knowledge</h2>
    <p>Discover subjects, core topics, topics and individual lessons.</p>
    <div class="learning-stats">
      <span><strong>${catalog.length}</strong> Subjects</span>
      <span><strong>${catalog.reduce((n,s)=>n+s.coreTopics.length,0)}</strong> Core topics</span>
      <span><strong>${allTopics().length}</strong> Topics</span>
      <span><strong>${allLessons().length}</strong> Lesson outlines</span>
    </div>
  `;
  subjectGrid.appendChild(intro);

  subjectGrid.appendChild(sectionTitle("All Subjects","Choose a subject to explore its core topics."));

  const cards = catalog.map(subject => card(
    subject.icon+"  "+subject.name,
    subject.description,
    `${subject.coreTopics.length} core topics · ${countLessons(subject)} lesson outlines`,
    () => renderSubject(subject)
  ));

  renderGrid(cards,subjectGrid);
}

/* =========================================================
   7. SUBJECT PAGE
   ========================================================= */

function renderSubject(subject) {
  currentSubject = subject;
  currentCore = currentTopic = currentLesson = null;
  showDetail();

  const container = document.createElement("div");
  container.appendChild(heading(
    subject.name,
    subject.description,
    "All Subjects",
    renderHome
  ));

  addScopedSearch(container,"Search core topics, topics or lessons...",subject);

  container.appendChild(sectionTitle(
    "Core Topics",
    "Choose a core area to explore its topics and lessons."
  ));

  const cards = subject.coreTopics.map(core => card(
    core.name,
    `${core.topics.length} topics`,
    `${core.topics.reduce((n,t)=>n+t.lessons.length,0)} lesson outlines`,
    () => renderCore(subject,core)
  ));

  renderGrid(cards,container);
  setDetail("");
  detailContent.appendChild(container);
}

/* =========================================================
   8. CORE TOPIC PAGE
   ========================================================= */

function renderCore(subject,core) {
  currentSubject = subject;
  currentCore = core;
  currentTopic = currentLesson = null;

  const container = document.createElement("div");
  container.appendChild(heading(
    core.name,
    `Core topic in ${subject.name}`,
    subject.name,
    () => renderSubject(subject)
  ));

  addScopedSearch(container,"Search topics or individual lessons...",subject,core);

  container.appendChild(sectionTitle(
    "Topics",
    "Explore the topics included in this core area."
  ));

  renderGrid(core.topics.map(topic => card(
    topic.name,
    `${topic.lessons.length} lessons`,
    "Open topic",
    () => renderTopic(subject,core,topic)
  )),container);

  setDetail("");
  detailContent.appendChild(container);
}

/* =========================================================
   9. TOPIC PAGE
   ========================================================= */

function renderTopic(subject,core,topic) {
  currentSubject = subject;
  currentCore = core;
  currentTopic = topic;
  currentLesson = null;

  const container = document.createElement("div");
  container.appendChild(heading(
    topic.name,
    `${subject.name} → ${core.name}`,
    core.name,
    () => renderCore(subject,core)
  ));

  addScopedSearch(container,"Search lessons or describe what you want to learn...",subject,core,topic);

  container.appendChild(sectionTitle(
    "Individual Lessons",
    "Select a lesson to open its learning outline."
  ));

  renderGrid(topic.lessons.map(lesson => card(
    lesson.title,
    lesson.description,
    `${lesson.level} · Outline`,
    () => renderLesson(subject,core,topic,lesson)
  )),container);

  setDetail("");
  detailContent.appendChild(container);
}

/* =========================================================
   10. LESSON PAGE
   ========================================================= */

function renderLesson(subject,core,topic,lesson) {
  currentSubject = subject;
  currentCore = core;
  currentTopic = topic;
  currentLesson = lesson;

  const container = document.createElement("div");
  container.appendChild(heading(
    lesson.title,
    `${subject.name} → ${core.name} → ${topic.name}`,
    topic.name,
    () => renderTopic(subject,core,topic)
  ));

  const body = document.createElement("div");
  body.className = "lesson-content";

  body.innerHTML = `
    <div class="lesson-meta">
      <span>${escapeHTML(lesson.level)}</span>
      <span>Content status: Outline</span>
    </div>

    <h3>About this lesson</h3>
    <p>${escapeHTML(lesson.description)}</p>

    <h3>What you will explore</h3>
    <ul>
      <li>The meaning and purpose of ${escapeHTML(topic.name)}.</li>
      <li>Important concepts and terminology.</li>
      <li>Key principles, methods and applications.</li>
      <li>Examples and connections to real-world situations.</li>
    </ul>

    <h3>Learning objectives</h3>
    <p>After completing this lesson, learners should be able to explain the main concepts, recognize relevant examples, and apply their understanding to appropriate questions.</p>

    <h3>Continue researching</h3>
    <p>Use the resource search below to discover educational explanations and references. External resources have not yet been individually reviewed by PELDRA.</p>

    <div class="lesson-resource-buttons">
      <a target="_blank" rel="noopener noreferrer"
         href="${googleURL(lesson.title+" "+topic.name+" lesson")}">
         Search Google
      </a>
      <a target="_blank" rel="noopener noreferrer"
         href="${googleURL(lesson.title+" site:khanacademy.org OR site:openstax.org OR site:britannica.com")}">
         Search trusted learning sources
      </a>
    </div>

    <div class="lesson-status">
      <strong>Catalogue status:</strong> Lesson outline generated.
      Full researched teaching content still needs to be written and reviewed.
    </div>
  `;

  container.appendChild(body);
  setDetail("");
  detailContent.appendChild(container);
}

/* =========================================================
   11. GOOGLE RESOURCE SEARCH
   ========================================================= */

function googleURL(query) {
  return "https://www.google.com/search?q="+encodeURIComponent(query);
}

function trustedGoogleURL(query) {
  return googleURL(
    query+" (site:khanacademy.org OR site:openstax.org OR site:britannica.com OR site:nasa.gov OR site:unesco.org OR site:nih.gov)"
  );
}

/* =========================================================
   12. SEARCH ENGINE
   ========================================================= */

function searchCatalog(query,scope={}) {
  const q = normalize(query);
  if(!q) return [];

  const words = q.split(" ");
  const results = [];

  catalog.forEach(subject => {
    if(scope.subject && subject.id !== scope.subject.id) return;

    const subjectMatch = normalize(subject.name).includes(q);

    subject.coreTopics.forEach(core => {
      if(scope.core && core.id !== scope.core.id) return;

      const coreMatch = normalize(core.name).includes(q);

      core.topics.forEach(topic => {
        if(scope.topic && topic.id !== scope.topic.id) return;

        const topicMatch = normalize(topic.name).includes(q);

        topic.lessons.forEach(lesson => {
          const fields = [
            lesson.title,
            lesson.description,
            ...lesson.keywords,
            topic.name,
            core.name,
            subject.name
          ].map(normalize);

          const exactMatch = fields.some(field => field.includes(q));
          const wordMatch = words.every(word =>
            fields.some(field => field.includes(word))
          );

          let score = 0;

          if(normalize(lesson.title) === q) score += 100;
          else if(normalize(lesson.title).includes(q)) score += 50;
          if(topicMatch) score += 35;
          if(coreMatch) score += 25;
          if(subjectMatch) score += 20;
          if(exactMatch) score += 15;
          if(wordMatch) score += 10;

          if(score > 0) {
            results.push({
              subject,core,topic,lesson,score,
              type:"Lesson"
            });
          }
        });

        if(topicMatch) {
          results.push({subject,core,topic,score:70,type:"Topic"});
        }
      });

      if(coreMatch) {
        results.push({subject,core,score:65,type:"Core Topic"});
      }
    });

    if(subjectMatch) {
      results.push({subject,score:60,type:"Subject"});
    }
  });

  return results.sort((a,b)=>b.score-a.score);
}

/* =========================================================
   13. SEARCH RESULT DISPLAY
   ========================================================= */

function showSearchResults(query,results,container,scope={}) {
  container.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = `Search results for "${query}"`;
  container.appendChild(title);

  if(!results.length) {
    const empty = document.createElement("div");
    empty.className = "learning-empty";
    empty.innerHTML = `
      <h3>No exact matches found</h3>
      <p>Try a broader term or describe what you want to learn in your own words.</p>
      <a target="_blank" rel="noopener noreferrer"
         href="${googleURL(query+" educational explanation")}">
         Search Google for this question
      </a>
    `;
    container.appendChild(empty);
    return;
  }

  const unique = [];
  const seen = new Set();

  results.forEach(result => {
    const key = result.type+":"+(
      result.lesson?.id || result.topic?.id ||
      result.core?.id || result.subject?.id
    );
    if(!seen.has(key)) {
      seen.add(key);
      unique.push(result);
    }
  });

  const maxResults = unique.slice(0,60);

  maxResults.forEach(result => {
    const titleText =
      result.lesson?.title ||
      result.topic?.name ||
      result.core?.name ||
      result.subject?.name;

    const path = [
      result.subject?.name,
      result.core?.name,
      result.topic?.name
    ].filter(Boolean).join(" → ");

    const button = card(
      titleText,
      path,
      result.type,
      () => {
        if(result.type==="Subject") renderSubject(result.subject);
        else if(result.type==="Core Topic") renderCore(result.subject,result.core);
        else if(result.type==="Topic") renderTopic(result.subject,result.core,result.topic);
        else renderLesson(result.subject,result.core,result.topic,result.lesson);
      }
    );

    container.appendChild(button);
  });

  const google = document.createElement("a");
  google.className = "learning-google-link";
  google.target = "_blank";
  google.rel = "noopener noreferrer";
  google.href = trustedGoogleURL(query);
  google.textContent = "Find more educational resources on Google";
  container.appendChild(google);
}

/* =========================================================
   14. DISCOVERY SEARCH
   ========================================================= */

const discoveryMap = [
  {terms:["how plants make food","plants make food","plant food","food from sunlight"],match:"Photosynthesis"},
  {terms:["how the heart works","heart pumps blood","blood pumping"],match:"Circulatory System"},
  {terms:["why things fall","things falling","gravity"],match:"Gravity"},
  {terms:["how electricity works","electric current","electricity"],match:"Electricity"},
  {terms:["how computers work","computer works"],match:"Computer Architecture"},
  {terms:["how language works","language structure"],match:"Linguistics"},
  {terms:["money management","manage money","saving money"],match:"Personal Finance"},
  {terms:["how societies work","society works"],match:"Sociology"},
  {terms:["how the earth moves","moving continents"],match:"Plate Tectonics"},
  {terms:["how animals inherit traits","traits passed down"],match:"Inheritance Patterns"},
  {terms:["how to write an essay","essay writing"],match:"Essay Writing"},
  {terms:["how machines work","machine design"],match:"Machine Design"},
  {terms:["how to stay healthy","healthy lifestyle"],match:"Healthy Lifestyle Choices"},
  {terms:["how weather forms","weather formation"],match:"Weather"}
];

function discoverLessons(query) {
  const q = normalize(query);
  const suggestions = [];

  discoveryMap.forEach(item => {
    if(item.terms.some(term => q.includes(normalize(term)))) {
      const found = allLessons().filter(entry =>
        normalize(entry.topic.name).includes(normalize(item.match)) ||
        normalize(entry.lesson.title).includes(normalize(item.match))
      );
      suggestions.push(...found.slice(0,5));
    }
  });

  // Search concepts and descriptions even if the exact lesson name is unknown.
  const words = q.split(" ").filter(word=>word.length>2);

  allLessons().forEach(entry => {
    const searchable = normalize([
      entry.subject.name,
      entry.core.name,
      entry.topic.name,
      entry.lesson.title,
      entry.lesson.description
    ].join(" "));

    const matches = words.filter(word=>searchable.includes(word)).length;
    if(matches>0) {
      suggestions.push({...entry,discoveryScore:matches});
    }
  });

  const unique = new Map();
  suggestions.forEach(entry=>unique.set(entry.lesson.id,entry));

  return [...unique.values()].slice(0,30);
}

/* =========================================================
   15. GLOBAL SEARCH
   ========================================================= */

function runGlobalSearch(query) {
  if(!globalResults) return;

  if(!query.trim()) {
    globalResults.hidden = true;
    globalResults.innerHTML = "";
    return;
  }

  globalResults.hidden = false;

  const exact = searchCatalog(query);
  const discovery = discoverLessons(query);

  globalResults.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = "learning-search-panel";

  showSearchResults(query,exact,wrapper);

  if(discovery.length) {
    wrapper.appendChild(sectionTitle(
      "Possible Lessons",
      "Suggested learning content based on what you described."
    ));

    discovery.forEach(entry => {
      wrapper.appendChild(card(
        entry.lesson.title,
        `${entry.subject.name} → ${entry.core.name} → ${entry.topic.name}`,
        "Suggested lesson",
        () => renderLesson(entry.subject,entry.core,entry.topic,entry.lesson)
      ));
    });
  }

  globalResults.appendChild(wrapper);
}

/* =========================================================
   16. SCOPED SEARCH
   ========================================================= */

function addScopedSearch(container,placeholder,subject,core,topic) {
  const wrap = document.createElement("div");
  wrap.className = "learning-scoped-search";

  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = placeholder;
  input.setAttribute("aria-label",placeholder);

  const results = document.createElement("div");
  results.className = "learning-scoped-results";
  results.hidden = true;

  input.addEventListener("input",()=>{
    const query = input.value.trim();
    results.innerHTML = "";

    if(!query) {
      results.hidden = true;
      return;
    }

    results.hidden = false;

    const exact = searchCatalog(query,{subject,core,topic});
    const possible = discoverLessons(query).filter(entry =>
      entry.subject.id === subject.id &&
      (!core || entry.core.id===core.id) &&
      (!topic || entry.topic.id===topic.id)
    );

    showSearchResults(query,exact,results,{subject,core,topic});

    if(possible.length) {
      results.appendChild(sectionTitle(
        "Possible Lessons",
        "Other lessons that may match your learning goal."
      ));

      possible.forEach(entry=>results.appendChild(card(
        entry.lesson.title,
        `${entry.core.name} → ${entry.topic.name}`,
        "Suggested",
        ()=>renderLesson(entry.subject,entry.core,entry.topic,entry.lesson)
      )));
    }
  });

  wrap.append(input,results);
  container.appendChild(wrap);
}

/* =========================================================
   17. GLOBAL SEARCH EVENTS
   ========================================================= */

if(globalSearch) {
  globalSearch.addEventListener("input",()=>{
    runGlobalSearch(globalSearch.value);
  });

  globalSearch.addEventListener("keydown",event=>{
    if(event.key==="Escape") {
      globalSearch.value="";
      runGlobalSearch("");
    }
  });
}

if(backButton) {
  backButton.addEventListener("click",()=>{
    if(currentTopic) renderTopic(currentSubject,currentCore,currentTopic);
    else if(currentCore) renderCore(currentSubject,currentCore);
    else if(currentSubject) renderSubject(currentSubject);
    else renderHome();
  });
}

/* =========================================================
   18. PUBLIC API
   ========================================================= */

window.PELDRA_LearningCenter = {
  catalog,
  renderHome,
  renderSubject,
  renderCore,
  renderTopic,
  renderLesson,
  search:searchCatalog,
  discover:discoverLessons,
  getAllTopics:allTopics,
  getAllLessons:allLessons,
  getCoverage() {
    return {
      subjects:catalog.length,
      coreTopics:catalog.reduce((n,s)=>n+s.coreTopics.length,0),
      topics:allTopics().length,
      lessonOutlines:allLessons().length,
      fullyReviewedLessons:0
    };
  },
  onPageOpen:renderHome
};

/* =========================================================
   19. INITIALIZE
   ========================================================= */

renderHome();

console.log("PELDRA Learning Center loaded.");
console.log("Catalogue coverage:",window.PELDRA_LearningCenter.getCoverage());

})();
