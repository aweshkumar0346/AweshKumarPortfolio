// ============================================================
//  ALL PORTFOLIO CONTENT LIVES HERE.
//  Edit this file to update the site — no need to touch components.
// ============================================================

export const SITE = {
  name: "Awesh Kumar",
  title: "Awesh Kumar — Software Engineer",
  description:
    "Awesh Kumar is a Java and Spring Boot software engineer building digital banking systems on Temenos T24, Infinity and Fabric, with AI and machine learning projects in Python.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aweshkumar.vercel.app",
};

export const PROFILE = {
  email: "aweshkumar0346@gmail.com",
  phone: "+92 370 1684085",
  linkedin: "https://www.linkedin.com/in/awesh-kumar-05169424b",
  github: "https://github.com/aweshkumar0346",
  resume: "/Awesh_Kumar_Resume.pdf", // file in /public — replace it with your latest CV
  photo: "/awesh-kumar.jpg", // file in /public — 720×960 (3:4) works best
};

export const NAV = [
  ["/about", "About"],
  ["/experience", "Experience"],
  ["/projects", "Projects"],
  ["/skills", "Skills"],
  ["/education", "Education"],
  ["/contact", "Contact"],
];

// Lines that cycle in the hero
export const ROLES = [
  "Java backend engineer",
  "Spring Boot developer",
  "Temenos integration engineer",
  "Microservices developer",
  "Full-stack builder",
  "AI / ML developer",
];

// The "API response" window in the hero. [className, text] — k = key, s = string, p = punctuation
export const API_LINES = [
  [["p", "{"]],
  [["k", '  "role"'], ["p", ": "], ["s", '"Associate Software Engineer"'], ["p", ","]],
  [["k", '  "company"'], ["p", ": "], ["s", '"Xpert Digital"'], ["p", ","]],
  [["k", '  "platforms"'], ["p", ": ["], ["s", '"T24"'], ["p", ", "], ["s", '"Infinity"'], ["p", ", "], ["s", '"Fabric"'], ["p", "],"]],
  [["k", '  "stack"'], ["p", ": ["], ["s", '"Java"'], ["p", ", "], ["s", '"Spring Boot"'], ["p", ", "], ["s", '"SQL"'], ["p", "],"]],
  [["k", '  "ai"'], ["p", ": ["], ["s", '"Python"'], ["p", ", "], ["s", '"scikit-learn"'], ["p", ", "], ["s", '"NLP"'], ["p", "],"]],
  [["k", '  "markets"'], ["p", ": ["], ["s", '"MENA"'], ["p", ", "], ["s", '"Europe"'], ["p", "],"]],
  [["k", '  "openToRemote"'], ["p", ": "], ["s", "true"], ["p", ","]],
  [["k", '  "based"'], ["p", ": "], ["s", '"Karachi, PK"']],
  [["p", "}"]],
];

export const STATS = [
  ["3", "Temenos platforms: T24, Infinity, Fabric"],
  ["2+ yrs", "Freelancing on Fiverr"],
  ["2", "Markets served: MENA & EU"],
  ["10", "Projects in Java, full stack and AI"],
];

export const JOBS = [
  {
    title: "Associate Software Engineer",
    org: "Xpert Digital · Karachi",
    when: "Nov 2025 — Present",
    current: true,
    points: [
      "Build and maintain Core Java backend services that power digital and core banking features on Temenos Fabric, Transact (T24) and Infinity.",
      "Design and expose RESTful APIs that connect Temenos Fabric with internal services and external banking systems.",
      "Integrate Temenos Transact (T24) with Temenos Infinity through Fabric services for seamless data exchange.",
      "Consume and integrate third-party APIs for banking operations, customer services and external communication.",
      "Implement business logic and transaction workflows for the Deposits, Accounts and Utilities modules.",
      "Write and optimise SQL, validate data and tune database operations.",
    ],
    platforms: ["Temenos Transact (T24)", "Temenos Infinity", "Temenos Fabric"],
    modules: ["Deposits", "Accounts", "Utilities"],
  },
  {
    title: "Software Development Trainee Engineer",
    org: "Techlogix · Karachi",
    when: "Sep 2025 — Nov 2025",
    points: [
      "Worked on banking-sector projects across both frontend and backend.",
      "Contributed to applications built on Oracle Banking Digital Experience (OBDX), supporting digital banking workflows and customer-facing features.",
      "Implemented backend services and RESTful APIs with Java and Spring Boot.",
      "Built responsive interfaces with HTML, CSS, JavaScript and Knockout.js, following the MVVM pattern for dynamic data binding.",
      "Integrated frontend components with backend APIs for consistent data flow and user experience.",
    ],
    platforms: ["Oracle OBDX", "Spring Boot", "Knockout.js"],
  },
  {
    title: "Professional Freelancer",
    org: "Fiverr · Remote",
    when: "Mar 2024 — Present",
    points: [
      "Deliver software development projects for clients worldwide as a freelancer on Fiverr, alongside full-time work.",
    ],
  },
  {
    title: "Student Teaching / Lab Assistant",
    org: "FAST NUCES · Karachi",
    when: "Aug 2022 — Aug 2024",
    points: [
      "Supported instructors in delivering undergraduate programming and lab courses, and mentored students.",
      "Guided students through coding assignments, debugging and problem-solving to strengthen core programming concepts.",
      "Gave technical feedback on programming assignments to improve code quality and learning outcomes.",
    ],
  },
];

// Each project gets its own page at /projects/<slug>. Add a GitHub link in `repo` to show a "View code" button.
export const PROJECTS = [
  {
    slug: "help-com", name: "Help.com", tag: "Final year project", icon: "heart", color: "#2DD4BF", feat: true, repo: "",
    desc: "A social welfare platform that connects donors and volunteers with NGOs. JWT-secured REST APIs power donations and volunteer coordination, and Google Maps surfaces nearby NGOs and events.",
    short: "Donations, volunteers and NGO discovery on a map.",
    stack: ["React", "Spring Boot", "MySQL", "Hibernate", "JWT", "Google Maps API", "Maven"],
    highlights: [
      "Donation management for NGOs and donors",
      "Volunteer coordination for events and causes",
      "Secure RESTful APIs with JWT authentication",
      "Location-based discovery of NGOs and events with the Google Maps API",
      "Relational MySQL schema mapped with Hibernate",
    ],
    arch: [["React frontend", "Donor, volunteer and NGO screens"], ["Spring Boot REST API", "JWT authentication and business logic"], ["Hibernate / JPA", "Object–relational mapping"], ["MySQL", "Donations, users, NGOs and events"]],
    facts: [["Type", "Final year project"], ["Role", "Full-stack developer"], ["Build", "Maven"]],
  },
  {
    slug: "credit-scoring", name: "Credit Scoring Model", tag: "Machine learning · Fintech", icon: "chart", color: "#F5B942", feat: true, repo: "",
    desc: "A credit risk classifier in Python that predicts a customer's credit label from about 8,700 records, comparing four machine learning models side by side.",
    short: "Four ML models compared for credit risk.",
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib", "Seaborn"],
    highlights: ["Data exploration with distributions and a correlation heatmap", "Preprocessing: missing values, categorical encoding and feature scaling", "Logistic regression, decision tree, random forest and gradient boosting", "Evaluation with confusion matrix, classification report and ROC curves"],
    arch: [["Credit dataset", "About 8,700 customer records"], ["Preprocessing with pandas", "Cleaning, encoding and scaling"], ["scikit-learn models", "Four classifiers trained on the same split"], ["Evaluation", "ROC curves and classification metrics"]],
    facts: [["Type", "Machine learning project"], ["Language", "Python"], ["Domain", "Credit risk"]],
  },
  {
    slug: "lms", name: "Learning Management System", tag: "Full stack", icon: "book", color: "#22B8D8", repo: "",
    desc: "A platform that streamlines course delivery and student engagement, with role-based access for educational institutions.",
    short: "Course delivery with role-based access.",
    stack: ["Java 17", "Spring Boot", "Spring Security", "Hibernate", "MySQL", "Maven"],
    highlights: ["Course delivery and student engagement features", "Role-based access control with Spring Security", "Persistence with Spring Data JPA and Hibernate", "MySQL relational data model"],
    arch: [["Web client", "Course and student views"], ["Spring Boot + Spring Security", "Authentication and role-based access"], ["JPA / Hibernate", "Data access layer"], ["MySQL", "Courses, users and enrolments"]],
    facts: [["Type", "Personal project"], ["Language", "Java 17"], ["Build", "Maven"]],
  },
  {
    slug: "inventory", name: "Inventory Management", tag: "Retail", icon: "box", color: "#F5B942", repo: "",
    desc: "A retail inventory system with real-time order tracking, secure user management and dynamic media file handling.",
    short: "Real-time order tracking for retail.",
    stack: ["Spring Boot", "Hibernate", "MySQL", "JavaScript", "Maven"],
    highlights: ["Real-time order tracking", "Secure user management", "Dynamic media file handling for products", "MySQL persistence through Hibernate"],
    arch: [["JavaScript frontend", "Inventory and order screens"], ["Spring Boot", "Orders, users and media handling"], ["Hibernate", "ORM layer"], ["MySQL", "Products, orders and users"]],
    facts: [["Type", "Personal project"], ["Domain", "Retail"], ["Build", "Maven"]],
  },
  {
    slug: "cinema-booking", name: "Cinema Ticket Booking", tag: "Full stack", icon: "ticket", color: "#22B8D8", repo: "https://github.com/aweshkumar0346/Cinema-ticket-Booking_System",
    desc: "A cinema booking system with a Spring Boot REST API and a React + TypeScript frontend, covering movies, halls, showtimes, seat selection and bookings.",
    short: "Movies, showtimes and seat booking.",
    stack: ["Spring Boot", "Spring Security", "JWT", "Hibernate", "MySQL", "React", "TypeScript", "Maven"],
    highlights: ["Seat selection and ticket booking with booking history", "JWT login with role-based access for users and admins", "Admin tools for movies, halls, showtimes and bookings", "React and TypeScript frontend calling the REST API with Axios"],
    arch: [["React + TypeScript", "Movies, showtimes, booking and admin screens"], ["Spring Boot REST API", "Controllers and booking logic"], ["Spring Security + JWT", "Authentication and roles"], ["MySQL", "Movies, halls, seats, showtimes and bookings"]],
    facts: [["Type", "Full-stack project"], ["Backend", "Java, Spring Boot 3"], ["Frontend", "React 19, TypeScript"]],
  },
  {
    slug: "ecommerce-api", name: "E-commerce API", tag: "Java backend", icon: "cart", color: "#2DD4BF", repo: "https://github.com/aweshkumar0346/Spring-Boot-E-commerce-Application",
    desc: "A Spring Boot backend for an online store that manages products, customers and orders, with JWT security and a layered architecture.",
    short: "Products, orders and JWT security.",
    stack: ["Java 17", "Spring Boot", "Spring Security", "JWT", "Hibernate", "PostgreSQL", "Maven"],
    highlights: ["Layered design: controller, service, repository and entity", "JWT authentication with admin and customer roles", "Order processing with stock management", "Request validation and transaction management"],
    arch: [["REST controllers", "Auth, products, orders and users"], ["Service layer", "Business rules and transactions"], ["Spring Data JPA", "Repositories and entities"], ["PostgreSQL", "Users, customers, products and orders"]],
    facts: [["Type", "Backend project"], ["Language", "Java 17"], ["Build", "Maven"]],
  },
  {
    slug: "disease-prediction", name: "Disease Prediction", tag: "Machine learning", icon: "pulse", color: "#2DD4BF", repo: "https://github.com/aweshkumar0346/CodeAlpha-Project-Diease-Prediction-from-Medical-Data",
    desc: "A learning project that trains classifiers on a public healthcare dataset of about 55,000 records and exposes the trained model through a Flask API.",
    short: "Model training, tuning and a Flask API.",
    stack: ["Python", "scikit-learn", "pandas", "Flask", "Seaborn"],
    highlights: ["Preprocessing with label encoding and feature scaling", "Random forest and logistic regression classifiers", "Hyperparameter tuning with GridSearchCV", "Trained model saved with joblib and served by a Flask endpoint"],
    arch: [["Healthcare dataset", "About 55,000 records"], ["Preprocessing", "Encoding and scaling"], ["scikit-learn", "Training and grid search"], ["Flask API", "JSON prediction endpoint"]],
    facts: [["Type", "Machine learning project"], ["Language", "Python"], ["Purpose", "Learning, not medical use"]],
  },
  {
    slug: "feel-tracker", name: "Feel Tracker", tag: "NLP", icon: "chat", color: "#22B8D8", repo: "https://github.com/aweshkumar0346/Feel-Tracker-Project-in-SE",
    desc: "A Flask web app I built on my own that analyses the sentiment of typed text or reviews collected from a web page, and charts the result.",
    short: "Sentiment analysis for text and reviews.",
    stack: ["Python", "Flask", "VADER", "NLTK", "Beautiful Soup", "Matplotlib"],
    highlights: ["Positive, neutral and negative scoring with VADER", "Text clean-up and stop-word removal with NLTK", "Review collection from a URL with Beautiful Soup", "Charts of the sentiment results"],
    arch: [["Web form", "Text or a page URL"], ["Flask", "Routes and request handling"], ["NLTK + VADER", "Text clean-up and sentiment scoring"], ["Matplotlib", "Result charts"]],
    facts: [["Type", "University project"], ["Role", "Solo developer"], ["Course", "Software engineering"], ["Language", "Python"]],
  },
  {
    slug: "pathfinding", name: "Pathfinding Visualizer", tag: "AI algorithms", icon: "route", color: "#F5B942", repo: "https://github.com/aweshkumar0346/PathFinding_Vizualizer-Project-in-AI",
    desc: "An interactive visualizer that shows step by step how A*, greedy search and breadth-first search find a path through a grid.",
    short: "A*, greedy and BFS search, step by step.",
    stack: ["Python", "Pygame"],
    highlights: ["A* search with a Manhattan distance heuristic", "Greedy and breadth-first search for comparison", "Custom start point, end point and walls", "Live view of visited tiles and the final path"],
    arch: [["Pygame interface", "Menu, buttons and grid"], ["Grid module", "Tiles, walls and drawing"], ["Search algorithms", "A*, greedy and BFS"]],
    facts: [["Type", "University project"], ["Course", "Artificial intelligence"], ["Language", "Python"]],
  },
  {
    slug: "quiz-master", name: "Quiz Master", tag: "Game", icon: "bulb", color: "#2DD4BF", repo: "https://github.com/aweshkumar0346/Quiz-Master-in-C",
    desc: "An interactive quiz game written in C with multi-category questions, lifelines and high-score tracking.",
    short: "A terminal quiz game written in C.",
    stack: ["C", "C standard library"],
    highlights: ["Multi-category question bank", "Lifelines to help players", "High-score tracking", "Written in plain C with the standard library"],
    arch: [["Terminal interface", "Menus and prompts"], ["Game logic in C", "Questions, lifelines and scoring"], ["High-score tracking", "Keeps the best results"]],
    facts: [["Type", "Early project"], ["Language", "C"], ["Tools", "GitHub, VS Code"]],
  },
];

export const FILTERS = ["All", "Spring Boot", "Python", "React", "MySQL", "PostgreSQL", "C"];

// [group name, colour, items]
export const SKILLS = [
  ["Backend", "#2DD4BF", ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "Spring Cloud", "Microservices", "Kafka", "Redis"]],
  ["AI & machine learning", "#22B8D8", ["Python", "scikit-learn", "pandas", "NumPy", "Sentiment analysis (NLP)", "Classification models", "Search algorithms (A*, BFS)", "NLTK", "Flask", "Matplotlib", "Seaborn", "Jupyter", "Google Colab"]],
  ["Banking platforms", "#F5B942", ["Temenos Transact (T24)", "Temenos Infinity", "Temenos Fabric", "Oracle OBDX", "Core banking integration"]],
  ["Frontend", "#22B8D8", ["React", "Next.js", "Angular", "JavaScript", "Knockout.js", "JSF", "Thymeleaf", "HTML", "CSS", "Bootstrap"]],
  ["Databases", "#F5B942", ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Indexing", "Query tuning"]],
  ["Security & APIs", "#2DD4BF", ["Spring Security", "JWT", "CORS", "REST", "OpenAPI 3.0", "Swagger UI", "API documentation", "Postman"]],
  ["Testing & DevOps", "#22B8D8", ["JUnit 5", "Mockito", "Docker", "Maven", "Gradle", "Git", "GitHub", "Linux"]],
  ["Tools", "#2DD4BF", ["IntelliJ IDEA", "VS Code", "DBeaver", "SQL Developer", "Sourcetree"]],
  ["Foundations", "#F5B942", ["OOP", "SOLID", "Design patterns", "MVC & MVVM", "DSA", "System design", "PHP", "C / C++"]],
  ["Languages", "#22B8D8", ["English — professional working", "Urdu — full professional"]],
];

// Scrolling bar under the menu
export const MARQUEE = ["Java", "Spring Boot", "AI", "Microservices", "Machine Learning", "FinTech", "Temenos T24", "Python", "Cloud", "REST APIs", "System Design", "Blockchain & Crypto", "Mentoring", "Kafka", "Redis", "PostgreSQL", "Spring Security", "Docker", "React", "Next.js", "Oracle", "JWT", "MySQL", "JUnit 5", "Mockito"];

export const DEGREE = {
  title: "BS Computer Science",
  meta: "FAST NUCES, Karachi — Sep 2021 to Jun 2025",
  note: "Concentrations in enterprise backend systems and Java application development. CGPA: 3.1/4.0.",
  coursework: ["Data structures", "Design & analysis of algorithms", "Object-oriented programming", "Database systems", "Parallel & distributed computing", "Software design & analysis", "Software engineering", "Web programming", "Artificial intelligence", "Information security", "IS audit & control", "Blockchain & cryptocurrency", "Graph theory", "Fundamentals of accounting", "Psychology", "International business"],
};

export const EARLIER_EDU = [
  ["Intermediate, Pre-Engineering", "Kainat College", "2019 – 2021"],
  ["Matric, Science", "Paradise Public Higher Secondary School", "2017 – 2019"],
];

export const LANGUAGES = [
  ["English", "Professional working proficiency"],
  ["Urdu", "Full professional proficiency"],
];

// [icon, title, description]
export const AWARDS = [
  ["medal", "Dean's List, June 2025", "Academic excellence, with a 7th semester GPA of 3.67/4.0."],
  ["trophy", "Runner-up, Speed Programming", "Developers Day Speed Programming Competition 2022–2023, FAST NUCES."],
];

// ---------- About page ----------
export const ABOUT = {
  short:
    "I'm a software engineer in Karachi building the backend of digital banking — Java, Spring Boot and the APIs that keep money moving correctly — and AI and machine learning projects in Python.",
  paragraphs: [
    "I work as an Associate Software Engineer at Xpert Digital on enterprise banking projects in the Temenos ecosystem: Transact (T24), Infinity and Fabric. Most of my day is Core Java services, REST APIs that connect systems which were never designed to talk to each other, and SQL that has to be right the first time, because it moves real money.",
    "Before that I trained at Techlogix on banking projects built with Oracle Banking Digital Experience, working on both the Spring Boot backend and the Knockout.js frontend. That mix is how I like to work: I understand the screen the customer sees as well as the service behind it.",
    "I studied Computer Science at FAST NUCES Karachi and graduated in 2025 with Dean's List recognition. For two years I was a teaching assistant for Programming Fundamentals in C and a lab assistant for Data Structures, which taught me to explain hard ideas simply — still the most useful skill I have in code reviews. My final year project, Help.com, connected donors and volunteers with NGOs on a map.",
    "Alongside full-time work I've been freelancing on Fiverr since 2024 and I keep building side projects. I also work with AI and machine learning in Python: credit scoring and disease prediction models with scikit-learn, sentiment analysis with NLP, and an A* pathfinding visualizer. I want to bring that into the backend systems I build. I'm also interested in microservices, cloud and fintech, and I follow blockchain and crypto closely.",
  ],
  values: [
    ["Clean, maintainable code", "I'd rather write something the next engineer can read than something clever. Clear names, small classes, and the patterns the team already uses."],
    ["Security by default", "In banking there is no 'we'll add auth later'. Spring Security, JWT, validated input and least-privilege access from the first commit."],
    ["Learn the domain first", "A deposit, an account and a utility payment each have rules. Understanding them before coding prevents most bugs."],
    ["Explain it simply", "Two years of teaching taught me that if I can't explain a design in plain words, I don't understand it well enough yet."],
  ],
  interests: ["Artificial intelligence", "Microservices", "Cloud", "FinTech", "Blockchain & crypto", "System design", "Mentoring"],
  facts: [
    ["Now", "Associate Software Engineer, Xpert Digital"],
    ["Based in", "Karachi, Pakistan"],
    ["Open to", "Remote backend and AI roles, freelance work"],
    ["Education", "BS Computer Science, FAST NUCES '25"],
    ["Languages", "English, Urdu"],
  ],
};

// Contact form "purpose" options: [id, emoji, label]
export const PURPOSES = [
  ["job", "💼", "Job opportunity"],
  ["freelance", "🛠️", "Freelance project"],
  ["collab", "🤝", "Collaboration"],
  ["mentor", "🎓", "Mentoring / advice"],
  ["hi", "👋", "Just saying hi"],
];
