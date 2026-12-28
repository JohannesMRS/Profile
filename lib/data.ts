// Single source of content for the portfolio. Moved from the old src/script.js.
// Copy that changes with the language is an L ({ en, id }); names stay plain strings.

import type { L } from "./i18n";

export type Img = { src: string; alt?: L | string };

export const NAV = [
  { id: "home", label: { en: "Home", id: "Beranda" } },
  { id: "skills", label: { en: "Skills", id: "Keahlian" } },
  { id: "stack", label: { en: "Stack", id: "Teknologi" } },
  { id: "projects", label: { en: "Projects", id: "Proyek" } },
  { id: "organization", label: { en: "Organization", id: "Organisasi" } },
  { id: "achievements", label: { en: "Achievements", id: "Pencapaian" } },
  { id: "about", label: { en: "About", id: "Tentang" } },
  { id: "contact", label: { en: "Contact", id: "Kontak" } },
] as const;

export type SectionId = (typeof NAV)[number]["id"];

export const CONTACT = [
  { label: "GitHub", href: "https://github.com/JohannesMRS" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jmrs-/?isSelfProfile=false" },
  { label: "Instagram", href: "https://www.instagram.com/jhnssbrn/" },
  { label: "Email", href: "mailto:sibaranijohannes8@gmail.com", text: "sibaranijohannes8@gmail.com" },
];

export const SKILLS: { title: L; desc: L; items: L[] }[] = [
  {
    title: { en: "Frontend Development", id: "Pengembangan Frontend" },
    desc: { en: "Responsive, accessible interfaces.", id: "Antarmuka yang responsif dan aksesibel." },
    items: [
      { en: "Semantic HTML", id: "HTML semantik" },
      { en: "CSS & Tailwind", id: "CSS & Tailwind" },
      { en: "Vanilla JavaScript", id: "JavaScript murni" },
      { en: "Responsive design", id: "Desain responsif" },
    ],
  },
  {
    title: { en: "Backend Development", id: "Pengembangan Backend" },
    desc: { en: "Server logic and APIs.", id: "Logika server dan API." },
    items: [
      { en: "REST APIs", id: "REST API" },
      { en: "Authentication", id: "Autentikasi" },
      { en: "Server-side logic", id: "Logika sisi server" },
    ],
  },
  {
    title: { en: "Database Management", id: "Manajemen Basis Data" },
    desc: { en: "Modeling and querying data.", id: "Memodelkan dan mengolah data." },
    items: [
      { en: "Schema design", id: "Desain skema" },
      { en: "SQL queries", id: "Query SQL" },
      { en: "Data validation", id: "Validasi data" },
    ],
  },
  {
    title: { en: "Tools & Workflow", id: "Alat & Alur Kerja" },
    desc: { en: "How work gets shipped.", id: "Cara pekerjaan sampai selesai." },
    items: [
      { en: "Git & GitHub", id: "Git & GitHub" },
      { en: "Debugging", id: "Debugging" },
      { en: "Code review", id: "Code review" },
    ],
  },
];

export const STACK: { category: string; items: { name: string; note: L }[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", note: { en: "Markup", id: "Markup" } },
      { name: "CSS3", note: { en: "Styling", id: "Tampilan" } },
      { name: "Tailwind CSS", note: { en: "Utility styles", id: "Utility class" } },
      { name: "JavaScript", note: { en: "Behavior", id: "Interaksi" } },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", note: { en: "Runtime", id: "Runtime" } },
      { name: "PHP", note: { en: "Server", id: "Server" } },
      { name: "Go", note: { en: "Server", id: "Server" } },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", note: { en: "Relational", id: "Relasional" } },
      { name: "PostgreSQL", note: { en: "Relational", id: "Relasional" } },
      { name: "Oracle", note: { en: "Relational", id: "Relasional" } },
      { name: "MongoDB", note: { en: "No Relational", id: "Non-relasional" } },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", note: { en: "Version control", id: "Kontrol versi" } },
      { name: "VS Code", note: { en: "Editor", id: "Editor" } },
      { name: "Figma", note: { en: "Design", id: "Desain" } },
    ],
  },
];

export type Project = {
  title: string;
  category: L;
  screenshot: string;
  /** Extra screens for the case-study gallery; the first one shown is `screenshot`. */
  screenshots?: Img[];
  short: L;
  description: L;
  /** Leave an empty string ("") to hide a field in the dialog. */
  problem: L | "";
  solution: L | "";
  features: L[];
  tech: string[];
  challenges: L | "";
  contribution: L | "";
  repo: string;
  live: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Klaso",
    category: { en: "E-commerce platform", id: "Platform e-commerce" },
    screenshot: "/assets/bd/home.png",
    short: {
      en: "E-commerce platform for casual hoodies and shoes",
      id: "Platform e-commerce untuk hoodie dan sepatu kasual",
    },
    description: {
      en: "KLASO is a marketplace-based e-commerce platform designed to connect sellers and customers in the casual fashion industry, with a primary focus on shoes and hoodies. The platform aims to provide a modern, intuitive, and responsive shopping experience while enabling multiple sellers to showcase and manage their products in one integrated marketplace.",
      id: "KLASO adalah platform e-commerce berbasis marketplace yang menghubungkan penjual dan pelanggan di industri fashion kasual, dengan fokus utama pada sepatu dan hoodie. Platform ini menghadirkan pengalaman belanja yang modern, intuitif, dan responsif, sekaligus memungkinkan banyak penjual menampilkan dan mengelola produk mereka dalam satu marketplace terpadu.",
    },
    problem: "",
    solution: {
      en: "Marketing and promoting their products or services through digital platforms such as this website",
      id: "Memasarkan dan mempromosikan produk atau jasa melalui platform digital seperti website ini",
    },
    features: [
      { en: "Seller management", id: "Manajemen penjual" },
      { en: "Product and service management", id: "Manajemen produk dan jasa" },
      { en: "Product and service search", id: "Pencarian produk dan jasa" },
      { en: "Product and service catalog", id: "Katalog produk dan jasa" },
      { en: "Seller profile", id: "Profil penjual" },
      { en: "Product and service details", id: "Detail produk dan jasa" },
    ],
    tech: ["Laravel", "TailwindCSS", "JavaScript", "PostgreSQL", "Localization"],
    challenges: {
      en: "The website does not support an integrated payment system, as payments are handled via WhatsApp directly with each seller.",
      id: "Website belum mendukung sistem pembayaran terintegrasi, karena pembayaran dilakukan langsung lewat WhatsApp dengan masing-masing penjual.",
    },
    contribution: {
      en: "Designing database structures, developing controllers, and implementing database queries using ORM to support data management and application business workflows, as well as creating AI agent prompts for the frontend.",
      id: "Merancang struktur basis data, membangun controller, dan menulis query basis data menggunakan ORM untuk mendukung pengelolaan data dan alur bisnis aplikasi, serta membuat prompt AI agent untuk frontend.",
    },
    repo: "",
    live: "",
  },

  {
    title: "SIPADES",
    category: { en: "POS", id: "POS" },
    screenshot: "/assets/sipades/home.jpg",
    short: {
      en: "Village budget transparency information system",
      id: "Sistem Informasi dan Transparansi Anggaran Desa",
    },
    description: {
      en: "SIPADES (Sistem Informasi Transparansi Anggaran dan Pengawasan Desa) is a web-based information system concept designed to promote transparency and public participation in village financial management. The platform aims to provide accessible information regarding village budgets, financial allocations, development programs, and budget realization",
      id: "SIPADES (Sistem Informasi Transparansi Anggaran dan Pengawasan Desa) adalah konsep sistem informasi berbasis web untuk mendorong transparansi dan partisipasi masyarakat dalam pengelolaan keuangan desa. Platform ini menyediakan informasi yang mudah diakses tentang anggaran desa, alokasi dana, program pembangunan, dan realisasi anggaran.",
    },
    problem: {
      en: "Information regarding village transparency is still available at the village office, displayed on a large signboard.",
      id: "Informasi transparansi desa masih hanya tersedia di kantor desa, ditampilkan pada papan informasi besar.",
    },
    solution: {
      en: "Developing a website that can be accessed from anywhere and at any time to view village budget transparency.",
      id: "Membangun website yang dapat diakses kapan saja dan dari mana saja untuk melihat transparansi anggaran desa.",
    },
    features: [
      { en: "Point of Sale", id: "Point of Sale" },
      { en: "Product Management", id: "Manajemen produk" },
      { en: "Inventory Management", id: "Manajemen stok" },
      { en: "Transaction History", id: "Riwayat transaksi" },
    ],
    tech: ["Laravel", "Laravel Reverb", "Inertia.js", "TailwindCSS", "JavaScript", "Oracle"],
    challenges: "",
    contribution: {
      en: "Designing database structures, developing controllers, and implementing database queries using ORM to support data management and application business workflows.",
      id: "Merancang struktur basis data, membangun controller, dan menulis query basis data menggunakan ORM untuk mendukung pengelolaan data dan alur bisnis aplikasi.",
    },
    repo: "",
    live: "",
  },
  {
    title: "Sistem Informasi Laundry Berkah",
    category: { en: "Web App", id: "Aplikasi Web" },
    screenshot: "/assets/Laundry/home.jpeg",
    screenshots: [
      { src: "/assets/Laundry/dashboardadmin.jpeg", alt: { en: "Admin dashboard", id: "Dashboard admin" } },
      { src: "/assets/Laundry/dashboardpelanggan.jpeg", alt: { en: "Customer dashboard", id: "Dashboard pelanggan" } },
    ],
    short: { en: "Digitizing the laundry ordering process", id: "Digitalisasi proses pemesanan laundry" },
    description: {
      en: "A web-based laundry management system developed for Laundry Berkah in Amplas, Medan. It is designed to streamline transaction management, the recording of customer orders, and the monitoring of laundry status, with the goal of enhancing operational business efficiency.",
      id: "Sistem manajemen laundry berbasis web yang dikembangkan untuk Laundry Berkah di Amplas, Medan. Sistem ini mempermudah pengelolaan transaksi, pencatatan pesanan pelanggan, dan pemantauan status cucian, dengan tujuan meningkatkan efisiensi operasional usaha.",
    },
    problem: {
      en: "Customers located far away find it difficult to visit in person.",
      id: "Pelanggan yang tinggal jauh kesulitan untuk datang langsung.",
    },
    solution: {
      en: "Developing a system with tracking and payment features.",
      id: "Membangun sistem dengan fitur pelacakan dan pembayaran.",
    },
    features: [
      { en: "Automatic calculation based on laundry weight", id: "Perhitungan otomatis berdasarkan berat cucian" },
      { en: "Location tracking", id: "Pelacakan lokasi" },
      { en: "Shipment tracking", id: "Pelacakan pengiriman" },
    ],
    tech: ["Laravel", "Tailwind CSS", "JavaScript", "PostgreSQL", "Leaflet", "Google Maps"],
    challenges: "",
    contribution: {
      en: "Setting up the database, building business logic, and creating relationships between models.",
      id: "Menyiapkan basis data, membangun logika bisnis, dan membuat relasi antar model.",
    },
    repo: "https://github.com/JohannesMRS/pkm-amplas",
    live: "",
  },
];

const ORG_DESC: L = {
  en: "The internal division is responsible for activities aimed at strengthening bonds among students, and it serves as a communication bridge between the study program and the students—and vice versa.",
  id: "Divisi internal bertanggung jawab atas kegiatan untuk mempererat hubungan antar mahasiswa, dan menjadi jembatan komunikasi antara program studi dan mahasiswa, begitu juga sebaliknya.",
};

export const ORGANIZATIONS = [
  {
    name: "HMPS Manajemen Informatika",
    role: { en: "Internal Division Member", id: "Anggota Divisi Internal" } as L,
    period: "2024 – 2025",
    description: ORG_DESC,
    images: [
      { src: "/assets/organizations/2024.jpeg", alt: { en: "Internal Division", id: "Divisi Internal" } },
      { src: "/assets/organizations/2024(2).jpg", alt: { en: "Grand Deliberation", id: "Musyawarah Besar" } },
      {
        src: "/assets/organizations/2024(3).jpg",
        alt: {
          en: "MI Goes To School (Introduction to Information Management at SMKN 16 Medan)",
          id: "MI Goes To School (Pengenalan Manajemen Informatika di SMKN 16 Medan)",
        },
      },
      {
        src: "/assets/organizations/2024(4).jpg",
        alt: { en: "Mi Care & Share (Visiting an orphanage)", id: "Mi Care & Share (Kunjungan ke panti asuhan)" },
      },
    ] as Img[],
  },
  {
    name: "HMPS Manajemen Informatika",
    role: { en: "Head of Internal Division", id: "Kepala Divisi Internal" } as L,
    period: "2025 – 2026",
    description: ORG_DESC,
    images: [
      { src: "/assets/organizations/2025.jpeg", alt: { en: "Internal Division", id: "Divisi Internal" } },
      { src: "/assets/organizations/2025(3).jpg", alt: { en: "Convergence Cabinet", id: "Kabinet Convergence" } },
      {
        src: "/assets/organizations/2025(4).jpg",
        alt: { en: "MI Kindness Day (Visiting an orphanage)", id: "MI Kindness Day (Kunjungan ke panti asuhan)" },
      },
    ] as Img[],
  },
];

export const ACHIEVEMENTS: { title: L; issuer: string; year: string; description: L; images: Img[] }[] = [
  {
    title: { en: "Python Certificate", id: "Sertifikat Python" },
    issuer: "Dicoding Indonesia",
    year: "2026",
    description: {
      en: "Completed the Python programming course on Dicoding to gain an understanding of programming fundamentals, the use of variables, control structures, functions, and data processing using Python.",
      id: "Menyelesaikan kelas pemrograman Python di Dicoding untuk memahami dasar-dasar pemrograman, penggunaan variabel, struktur kontrol, fungsi, dan pengolahan data dengan Python.",
    },
    images: [
      { src: "/assets/achievements/python/python.jpg", alt: { en: "Python certificate from Dicoding Indonesia", id: "Sertifikat Python dari Dicoding Indonesia" } },
      { src: "/assets/achievements/python/python(2).jpg", alt: { en: "Python certificate from Dicoding Indonesia, page 2", id: "Sertifikat Python dari Dicoding Indonesia, halaman 2" } },
      { src: "/assets/achievements/python/python(3).jpg", alt: { en: "Python certificate from Dicoding Indonesia, page 3", id: "Sertifikat Python dari Dicoding Indonesia, halaman 3" } },
    ],
  },
  {
    title: { en: "AI Fundamentals Certificate", id: "Sertifikat Dasar-Dasar AI" },
    issuer: "Dicoding Indonesia",
    year: "2025",
    description: {
      en: "Successfully completed the AI Fundamentals course at Dicoding, gaining foundational knowledge of artificial intelligence concepts, real-world applications, and the role of AI in modern technology development.",
      id: "Menyelesaikan kelas AI Fundamentals di Dicoding dan memperoleh pemahaman dasar tentang konsep kecerdasan buatan, penerapannya di dunia nyata, dan peran AI dalam pengembangan teknologi modern.",
    },
    images: [
      { src: "/assets/achievements/fundamental_ai/fundamental_ai.jpg", alt: { en: "AI Fundamentals certificate from Dicoding Indonesia", id: "Sertifikat AI Fundamentals dari Dicoding Indonesia" } },
      { src: "/assets/achievements/fundamental_ai/fundamental_ai(2).jpg", alt: { en: "AI Fundamentals certificate, page 2", id: "Sertifikat AI Fundamentals, halaman 2" } },
    ],
  },
  {
    title: { en: "Machine Learning Certificate", id: "Sertifikat Machine Learning" },
    issuer: "Google Developer Group on Campus USU",
    year: "2025",
    description: {
      en: "Gained foundational knowledge of machine learning concepts and their applications in developing data-driven solutions through a learning program organized by Google Developer Groups (GDG).",
      id: "Memperoleh pemahaman dasar tentang konsep machine learning dan penerapannya dalam membangun solusi berbasis data melalui program belajar yang diselenggarakan Google Developer Groups (GDG).",
    },
    images: [{ src: "/assets/achievements/gdg/MLgdg/ml.jpg", alt: { en: "Machine learning certificate from GDG", id: "Sertifikat machine learning dari GDG" } }],
  },
  {
    title: { en: "Web Development Certificate", id: "Sertifikat Pengembangan Web" },
    issuer: "Google Developer Group on Campus USU",
    year: "2025",
    description: {
      en: "Gained knowledge of web development concepts, web technologies, and development practices for building functional web applications through a learning program organized by Google Developer Groups (GDG).",
      id: "Memperoleh pemahaman tentang konsep pengembangan web, teknologi web, dan praktik pengembangan untuk membangun aplikasi web yang fungsional melalui program belajar yang diselenggarakan Google Developer Groups (GDG).",
    },
    images: [{ src: "/assets/achievements/gdg/webgdg/web.jpg", alt: { en: "Web development certificate from GDG", id: "Sertifikat pengembangan web dari GDG" } }],
  },
];

export const ABOUT: { t: L; p: L }[] = [
  {
    t: { en: "Biography", id: "Biografi" },
    p: {
      en: "My name is Johannes Mario Rafael Sibarani. I was born in Pematang Siantar on August 8, 2006, and I currently live in Medan.",
      id: "Nama saya Johannes Mario Rafael Sibarani. Saya lahir di Pematang Siantar pada 8 Agustus 2006, dan sekarang tinggal di Medan.",
    },
  },
  {
    t: { en: "Development interests", id: "Minat pengembangan" },
    p: {
      en: "For now, I am interested in web and mobile app development.",
      id: "Saat ini saya tertarik pada pengembangan web dan aplikasi mobile.",
    },
  },
  {
    t: { en: "Problem-solving approach", id: "Cara memecahkan masalah" },
    p: {
      en: "I don't solve problems using a broad outline; instead, I break them down into detailed parts.",
      id: "Saya tidak menyelesaikan masalah dari gambaran besarnya saja, tetapi memecahnya menjadi bagian-bagian yang detail.",
    },
  },
  {
    t: { en: "Professional goals", id: "Tujuan karier" },
    p: {
      en: "In the future, I want to become a backend developer.",
      id: "Ke depannya, saya ingin menjadi backend developer.",
    },
  },
];

export const ABOUT_PHOTO = {
  src: "/assets/jo-pixel(2).jpeg",
  real: "/assets/jo-800.webp",
  alt: "Johannes Mario Rafael Sibarani",
  caption: "JMRS, Medan, Indonesia",
};
