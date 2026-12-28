// Single source of content for the portfolio. Moved from the old src/script.js.

export type Img = { src: string; alt?: string };

export const NAV = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "organization", label: "Organization" },
  { id: "achievements", label: "Achievements" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV)[number]["id"];

export const CONTACT = [
  { label: "GitHub", href: "https://github.com/JohannesMRS" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jmrs-/?isSelfProfile=false" },
  { label: "Instagram", href: "https://www.instagram.com/jhnssbrn/" },
  { label: "Email", href: "mailto:sibaranijohannes8@gmail.com", text: "sibaranijohannes8@gmail.com" },
];

export const SKILLS = [
  {
    title: "Frontend Development",
    desc: "Responsive, accessible interfaces.",
    items: ["Semantic HTML", "CSS & Tailwind", "Vanilla JavaScript", "Responsive design"],
  },
  { title: "Backend Development", desc: "Server logic and APIs.", items: ["REST APIs", "Authentication", "Server-side logic"] },
  { title: "Database Management", desc: "Modeling and querying data.", items: ["Schema design", "SQL queries", "Data validation"] },
  { title: "Tools & Workflow", desc: "How work gets shipped.", items: ["Git & GitHub", "Debugging", "Code review"] },
];

export const STACK = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", note: "Markup" },
      { name: "CSS3", note: "Styling" },
      { name: "Tailwind CSS", note: "Utility styles" },
      { name: "JavaScript", note: "Behavior" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", note: "Runtime" },
      { name: "PHP", note: "Server" },
      { name: "Go", note: "Server" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", note: "Relational" },
      { name: "PostgreSQL", note: "Relational" },
      { name: "Oracle", note: "Relational" },
      { name: "MongoDB", note: "No Relational" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", note: "Version control" },
      { name: "VS Code", note: "Editor" },
      { name: "Figma", note: "Design" },
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  screenshot: string;
  /** Extra screens for the case-study gallery; the first one shown is `screenshot`. */
  screenshots?: Img[];
  short: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  challenges: string;
  contribution: string;
  repo: string;
  live: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Klaso",
    category: "E-commerce platform",
    screenshot: "/assets/bd/home.png",
    short: "E-commerce platform for casual hoodies and shoes",
    description:
      "KLASO is a marketplace-based e-commerce platform designed to connect sellers and customers in the casual fashion industry, with a primary focus on shoes and hoodies. The platform aims to provide a modern, intuitive, and responsive shopping experience while enabling multiple sellers to showcase and manage their products in one integrated marketplace.",
    problem: "",
    solution: "Marketing and promoting their products or services through digital platforms such as this website",
    features: [
      "Seller management",
      "Product and service management",
      "Product and service search",
      "Product and service catalog",
      "Seller profile",
      "Product and service details",
    ],
    tech: ["Laravel", "TailwindCSS", "JavaScript", "PostgreSQL", "Localization"],
    challenges:
      "The website does not support an integrated payment system, as payments are handled via WhatsApp directly with each seller.",
    contribution:
      "Designing database structures, developing controllers, and implementing database queries using ORM to support data management and application business workflows, as well as creating AI agent prompts for the frontend.",
    repo: "",
    live: "",
  },
  
  {
    title: "SIPADES",
    category: "POS",
    screenshot: "/assets/sipades/home.jpg",
    short: "Sistem Informasi dan Transparansi Anggaran Desa",
    description:
      "SIPADES (Sistem Informasi Transparansi Anggaran dan Pengawasan Desa) is a web-based information system concept designed to promote transparency and public participation in village financial management. The platform aims to provide accessible information regarding village budgets, financial allocations, development programs, and budget realization",
    problem: "Information regarding village transparency is still available at the village office, displayed on a large signboard.",
    solution: "Developing a website that can be accessed from anywhere and at any time to view village budget transparency.",
    features: ["Point of Sale", "Product Management", "Inventory Management", "Transaction History"],
    tech: ["Laravel", "Laravel Reverb", "Inertia.js", "TailwindCSS", "JavaScript", "Oracle"],
    challenges: "-",
    contribution:
      "Designing database structures, developing controllers, and implementing database queries using ORM to support data management and application business workflows.",
    repo: "",
    live: "",
  },
  // {
  //   title: "Bussiness Development Katalog",
  //   category: "Katalog Product",
  //   screenshot: "/assets/bd/home.png",
  //   short: "Landing page with a product catalog",
  //   description:
  //     "This landing page serves as a promotional platform and product catalog for products created by students of the Medan State Polytechnic. It showcases a variety of products registered through the Business Development platform, making it easy for potential customers to discover student-made products in a single location. The platform employs a business model based on renting digital storefronts to sellers via a monthly subscription fee. Project development focuses on presenting product information in an engaging manner, ensuring intuitive navigation, and providing a responsive design to support digital marketing and foster the growth of student businesses.",
  //   problem: "Many students struggle to promote the products or services they are working on.",
  //   solution: "Marketing and promoting their products or services through digital platforms such as this website",
  //   features: [
  //     "Seller management",
  //     "Product and service management",
  //     "Product and service search",
  //     "Product and service catalog",
  //     "Seller profile",
  //     "Product and service details",
  //   ],
  //   tech: ["Laravel", "TailwindCSS", "JavaScript", "PostgreSQL", "Localization"],
  //   challenges:
  //     "The website does not support an integrated payment system, as payments are handled via WhatsApp directly with each seller.",
  //   contribution:
  //     "Designing database structures, developing controllers, and implementing database queries using ORM to support data management and application business workflows, as well as creating AI agent prompts for the frontend.",
  //   repo: "",
  //   live: "",
  // },
  {
    title: "Sistem Informasi Laundry Berkah",
    category: "Web App",
    screenshot: "/assets/Laundry/home.jpeg",
    screenshots: [
      { src: "/assets/Laundry/dashboardadmin.jpeg", alt: "Admin dashboard" },
      { src: "/assets/Laundry/dashboardpelanggan.jpeg", alt: "Customer dashboard" },
    ],
    short: "Digitizing the laundry ordering process",
    description:
      "A web-based laundry management system developed for Laundry Berkah in Amplas, Medan. It is designed to streamline transaction management, the recording of customer orders, and the monitoring of laundry status, with the goal of enhancing operational business efficiency.",
    problem: "Customers located far away find it difficult to visit in person.",
    solution: "Developing a system with tracking and payment features.",
    features: ["Automatic calculation based on laundry weight", "Location tracking", "Shipment tracking"],
    tech: ["Laravel", "Tailwind CSS", "JavaScript", "PostgreSQL", "Leaflet", "Google Maps"],
    challenges: "-",
    contribution: "Setting up the database, building business logic, and creating relationships between models.",
    repo: "https://github.com/JohannesMRS/pkm-amplas",
    live: "",
  },
];

const ORG_DESC =
  "The internal division is responsible for activities aimed at strengthening bonds among students, and it serves as a communication bridge between the study program and the students—and vice versa.";

export const ORGANIZATIONS = [
  {
    name: "HMPS Manajemen Informatika",
    role: "Internal Division Member",
    period: "2024 – 2025",
    description: ORG_DESC,
    images: [
      { src: "/assets/organizations/2024.jpeg", alt: "Internal Division" },
      { src: "/assets/organizations/2024(2).jpg", alt: "Grand Deliberation" },
      { src: "/assets/organizations/2024(3).jpg", alt: "MI Goes To School (Introduction to Information Management at SMKN 16 Medan)" },
      { src: "/assets/organizations/2024(4).jpg", alt: "Mi Care & Share (Visiting an orphanage)" },
    ] as Img[],
  },
  {
    name: "HMPS Manajemen Informatika",
    role: "Head of Internal Division",
    period: "2025 – 2026",
    description: ORG_DESC,
    images: [
      { src: "/assets/organizations/2025.jpeg", alt: "Internal Division" },
      { src: "/assets/organizations/2025(3).jpg", alt: "Convergence Cabinet" },
      { src: "/assets/organizations/2025(4).jpg", alt: "MI Kindness Day (Visiting an orphanage)" },
    ] as Img[],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Python Certificate",
    issuer: "Dicoding Indonesia",
    year: "2026",
    description:
      "Completed the Python programming course on Dicoding to gain an understanding of programming fundamentals, the use of variables, control structures, functions, and data processing using Python.",
    images: [
      { src: "/assets/achievements/python/python.jpg", alt: "Python certificate from Dicoding Indonesia" },
      { src: "/assets/achievements/python/python(2).jpg", alt: "Python certificate from Dicoding Indonesia, page 2" },
      { src: "/assets/achievements/python/python(3).jpg", alt: "Python certificate from Dicoding Indonesia, page 3" },
    ] as Img[],
  },
  {
    title: "AI Fundamentals Certificate",
    issuer: "Dicoding Indonesia",
    year: "2025",
    description:
      "Successfully completed the AI Fundamentals course at Dicoding, gaining foundational knowledge of artificial intelligence concepts, real-world applications, and the role of AI in modern technology development.",
    images: [
      { src: "/assets/achievements/fundamental_ai/fundamental_ai.jpg", alt: "AI Fundamentals certificate from Dicoding Indonesia" },
      { src: "/assets/achievements/fundamental_ai/fundamental_ai(2).jpg", alt: "AI Fundamentals certificate, page 2" },
    ] as Img[],
  },
  {
    title: "Machine Learning Certificate",
    issuer: "Google Developer Group on Campus USU",
    year: "2025",
    description:
      "Gained foundational knowledge of machine learning concepts and their applications in developing data-driven solutions through a learning program organized by Google Developer Groups (GDG).",
    images: [{ src: "/assets/achievements/gdg/MLgdg/ml.jpg", alt: "Machine learning certificate from GDG" }] as Img[],
  },
  {
    title: "Web Development Certificate",
    issuer: "Google Developer Group on Campus USU",
    year: "2025",
    description:
      "Gained knowledge of web development concepts, web technologies, and development practices for building functional web applications through a learning program organized by Google Developer Groups (GDG).",
    images: [{ src: "/assets/achievements/gdg/webgdg/web.jpg", alt: "Web development certificate from GDG" }] as Img[],
  },
];

export const ABOUT = [
  {
    t: "Biography",
    p: "My name is Johannes Mario Rafael Sibarani. I was born in Pematang Siantar on August 8, 2006, and I currently live in Medan.",
  },
  { t: "Development interests", p: "For now, I am interested in web and mobile app development." },
  { t: "Problem-solving approach", p: "I don't solve problems using a broad outline; instead, I break them down into detailed parts." },
  { t: "Professional goals", p: "In the future, I want to become a backend developer." },
];

export const ABOUT_PHOTO = {
  src: "/assets/jo-pixel(2).jpeg",
  real: "/assets/jo-800.webp",
  alt: "Foto Johannes Mario Rafael Sibarani",
  caption: "JMRS · Medan, Indonesia",
};
