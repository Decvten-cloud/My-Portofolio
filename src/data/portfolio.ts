export const profile = {
  name: "Faiq Octavian",
  role: "Backend & Mobile Developer",
  intro:
    "Computer Science student passionate about building practical web and mobile applications using Laravel, Flutter, and modern backend technologies.",
  focus: [
    "Backend Development",
    "Mobile Development",
    "REST API",
    "Database Design",
  ],
  email: "faiqoctavian@gmail.com",
  github: "https://github.com/Decvten-cloud",
  resume: "https://drive.google.com/file/d/1l3QtMeyuvtR9mxEShTAwCGPxI6Hwi9hk/view?usp=sharing",
  image: "/profile.png",
};

export const skills = {
  backend: [
    "PHP",
    "Laravel",
    "REST API",
    "Python",
    "Flask",
  ],

  mobile: [
    "Flutter",
    "Dart",
    "SQLite",
  ],

  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "Tailwind CSS",
    "Next.js",
  ],

  database: [
    "MySQL",
    "SQLite",
  ],

  tools: [
    "Git",
    "GitHub",
    "Postman",
    "Figma",
    "XAMPP",
  ],
};

export const featuredProjects = [
  {
  slug: "pos-toko-app",

  title: "POS Toko App",

  summary:
    "Offline Point of Sale application built for small retail stores to simplify inventory and sales management.",

  description:
    "A Flutter-based mobile application that helps small businesses manage products, sales transactions, debt tracking, profit calculations, and inventory without requiring an internet connection.",

  problem:
    "Many small stores still rely on handwritten notes or spreadsheets, making inventory tracking and daily sales management inefficient.",

  solution:
    "Developed an offline-first Flutter application using SQLite that centralizes product management, sales recording, debt tracking, and reporting in a single mobile application.",

  stack: [
    "Flutter",
    "Dart",
    "SQLite",
  ],

  challenge:
    "Designing the application architecture while keeping inventory data consistent across multiple screens and transactions.",

  lesson:
    "Learned how to organize larger Flutter projects, separate business logic from UI, and design efficient local databases.",

  impact:
    "Provides small business owners with an easy-to-use offline POS system for managing daily operations.",

  repo:
    "https://github.com/Decvten-cloud/POS-Toko_app",

  live: ""
  },
] as const;

export const experience = [
  {
    role: "Freelance Web Developer",
    company: "Independent Client",
    period: "2026",
    details:
      "Developed a website integrating a machine learning prediction model based on client requirements and deployed the application for real-world use.",
  },
  {
    role: "Computer Science Student",
    company: "Universitas Teknologi Yogyakarta",
    period: "2023 - Present",
    details:
      "Building web and mobile applications through academic and personal projects with a focus on backend development, Flutter, Laravel, and database systems.",
  },
];