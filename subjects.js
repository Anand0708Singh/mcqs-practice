// Master Examination Timetable & Subjects Catalog
// Priority Order:
// 1. Tomorrow's Exam Subjects (04/11/2026) with Questions/Quiz Ready FIRST
// 2. Core Active Subjects with Questions/Quiz Ready (e.g. Introduction to Algorithms & Analysis, Web .NET, DCN)
// 3. Tomorrow's Exam Subjects Pending Upload
// 4. Any remaining subjects
const SUBJECTS_CATALOG = [
  // ==========================================
  // TOMORROW'S EXAMS (04/11/2026) - QUESTIONS READY (TOP PRIORITY)
  // ==========================================
  {
    id: "windows-dotnet",
    code: "MOB503",
    name: "Windows .NET (WPF)",
    date: "04/11/2026",
    time: "9:00 – 9:20 AM",
    description: "Unit V: Vector Graphics, Shapes, Brushes, Transforms, Geometries, Data & Control Templates, Visual States, Storyboards. Unit VI: Window Class, Nonrectangular Windows, Taskbar, Page Navigation, Menus, Toolbars, Ribbons, Sound/Video & 3D Drawing.",
    icon: "📱",
    available: true,
    totalQuestions: 100,
    unitsCount: 2,
    topicsCount: 12,
    dataPath: "subjects/windows-dotnet/questions.json",
    scriptPath: "subjects/windows-dotnet/questions.js",
    pdfPath: "subjects/windows-dotnet/MOB503_Windows_DotNet_Units_V_VI_MCQ_Question_Bank.pdf",
    dataVar: "WIN_DATA"
  },
  {
    id: "information-security",
    code: "IT5054",
    name: "Information Security",
    date: "04/11/2026",
    time: "10:30 – 10:50 AM",
    description: "Unit V: Authentication Methods, Passwords, Dictionary/Rainbow Table Attacks, Biometric Systems (FAR/FRR/CER). Unit VI: CAPTCHA architectures, Firewalls (Packet Filtering, Stateful, Application Proxy), DMZ, IDS/IPS & Snort.",
    icon: "🔒",
    available: true,
    totalQuestions: 108,
    unitsCount: 2,
    topicsCount: 23,
    dataPath: "subjects/information-security/questions.json",
    scriptPath: "subjects/information-security/questions.js",
    pdfPath: "subjects/information-security/IT5054_IS_Units_V_VI_MCQ_Question_Bank.pdf",
    dataVar: "IS_DATA"
  },
  {
    id: "machine-learning",
    code: "AI502",
    name: "Machine Learning",
    date: "04/11/2026",
    time: "02:15 PM – 02:35 PM",
    description: "Unit V: Unsupervised Learning, k-Means, k-Medoids, Hierarchical, DBSCAN, Apriori, Neural Networks (McCulloch-Pitts, Perceptron, ADALINE, Backpropagation, CNN, Transformers). Unit VI: Representation Learning, Active Learning, Ensembles (Bagging/Boosting), Regularization (L1/L2/Dropout), GANs, Diffusion Models & Reinforcement Learning.",
    icon: "🤖",
    available: true,
    totalQuestions: 106,
    unitsCount: 2,
    topicsCount: 19,
    dataPath: "subjects/machine-learning/questions.json",
    scriptPath: "subjects/machine-learning/questions.js",
    pdfPath: "subjects/machine-learning/AI502_ML_Units_V_VI_MCQ_Question_Bank.pdf",
    dataVar: "ML_DATA"
  },

  // ==========================================
  // ACTIVE CORE SUBJECTS - QUESTIONS READY
  // ==========================================
  {
    id: "iaa",
    code: "CS163",
    name: "Introduction to Algorithms and Analysis (IAA)",
    date: "Semester Core",
    time: "NPTEL / SWAYAM (noc26_cs163)",
    description: "Weeks 0 to 12 Complete: Asymptotic Notations, Recurrences, Sorting, Randomized Quick Sort, Heaps, Hash Tables, BST & Red-Black Trees, Dynamic Order Statistics, Amortized Analysis, Graphs (BFS/DFS), MST (Prim/Kruskal), Shortest Paths (Dijkstra/Bellman-Ford/Floyd-Warshall/Johnson), Disjoint Sets, Network Flow & NP-Completeness.",
    icon: "⚡",
    available: true,
    totalQuestions: 130,
    unitsCount: 13,
    topicsCount: 130,
    dataPath: "subjects/iaa/questions.json",
    scriptPath: "subjects/iaa/questions.js",
    pdfPath: "subjects/iaa/CS163_IAA_Weeks_0_to_12_MCQ_Question_Bank.pdf",
    dataVar: "IAA_DATA"
  },
  {
    id: "web-dotnet",
    code: "IT5058",
    name: "Web Technology with .NET",
    date: "03/11/2026",
    time: "9:45 – 10:05 AM & 10:30 – 10:50 AM",
    description: "Razor Views, Controllers, Layouts, Model Binding, Validations, Form Applications, Payments, Emails, and Social Logins.",
    icon: "🌐",
    available: true,
    totalQuestions: 465,
    unitsCount: 2,
    topicsCount: 13,
    dataPath: "subjects/web-dotnet/questions.json",
    scriptPath: "subjects/web-dotnet/questions.js",
    pdfPath: "subjects/web-dotnet/IT5058_Unit_V_VI_MCQ_Question_Bank.pdf",
    dataVar: "MCQ_DATA"
  },
  {
    id: "dcn",
    code: "IT5052",
    name: "Data Communication and Networking",
    date: "03/11/2026",
    time: "01:30 PM – 01:50 PM & 02:15 PM – 02:35 PM",
    description: "Network Layer (Services, Packet Switching, IPv4, IPv6, Forwarding, Routing Algorithms & Protocols), Transport Layer (Services, UDP, TCP, SCTP), and Application Layer (WWW/HTTP, FTP, Email, SSH, DNS, Compression).",
    icon: "📡",
    available: true,
    totalQuestions: 395,
    unitsCount: 3,
    topicsCount: 26,
    dataPath: "subjects/dcn/questions.json",
    scriptPath: "subjects/dcn/questions.js",
    pdfPath: "subjects/dcn/IT5052_DCN_Units_IV_V_VI_MCQ_Question_Bank.pdf",
    dataVar: "DCN_DATA"
  },

  // ==========================================
  // TOMORROW'S EXAMS (04/11/2026) - PENDING QUESTION UPLOAD
  // ==========================================
  {
    id: "cloud-infrastructure",
    code: "IT5056",
    name: "Cloud Infrastructure and Resource Management",
    date: "04/11/2026",
    time: "12:45 PM – 01:05 PM",
    description: "Virtualization, IaaS/PaaS/SaaS architectures, cloud storage, containerization, and orchestration.",
    icon: "☁️",
    available: false,
    totalQuestions: 0,
    unitsCount: 0,
    topicsCount: 0,
    dataPath: "subjects/cloud-infrastructure/questions.json"
  },
  {
    id: "software-testing",
    code: "SE504",
    name: "Software Testing",
    date: "04/11/2026",
    time: "02:15 PM – 02:35 PM",
    description: "Test life cycle, black-box & white-box methodologies, unit/integration testing, bug life cycle and QA.",
    icon: "🧪",
    available: false,
    totalQuestions: 0,
    unitsCount: 0,
    topicsCount: 0,
    dataPath: "subjects/software-testing/questions.json"
  },

  // ==========================================
  // OTHER PENDING EXAMS
  // ==========================================
  {
    id: "wearable-gadgets",
    code: "DWG501",
    name: "Design of Wearable and Smart Gadgets",
    date: "03/11/2026",
    time: "12:00 PM – 12:20 PM",
    description: "Wearable architectures, embedded sensors, smart gadget protocols, battery optimization & edge interfacing.",
    icon: "⌚",
    available: false,
    totalQuestions: 0,
    unitsCount: 0,
    topicsCount: 0,
    dataPath: "subjects/wearable-gadgets/questions.json"
  }
];

window.SUBJECTS_CATALOG = SUBJECTS_CATALOG;
