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
  resume: "https://docs.google.com/document/d/1t2fB5LMvH3n-ZkF_yrBeGCk9EPOVVw5GCjfXoL9MsLo/edit?usp=sharing",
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
      "Built an offline-first POS application with Flutter and SQLite, allowing store owners to manage products, record sales, track customer debt, and generate reports without relying on an internet connection.",

    stack: [
      "Flutter",
      "Dart",
      "SQLite",
    ],

    challenge:

      "Sales and stock updates were handled through coordinated database operations so that a completed transaction could not leave inventory in an inconsistent state.",

    lesson:
      "Learned how to organize larger Flutter projects, separate business logic from UI, and design efficient local databases.",

    impact:
      "Provides small business owners with an easy-to-use offline POS system for managing daily operations.",

    repo:
      "https://github.com/Decvten-cloud/POS-Toko_app",

    live: "",
    image: "/logo/cart.jpeg",
    gallery: [
      "/projectimage/postoko/cashier.jpeg",
      "/projectimage/postoko/dashboard.jpeg",
      "/projectimage/postoko/products.jpeg",
      "/projectimage/postoko/payment-method.jpeg",
      "/projectimage/postoko/qris-payment.jpeg",

    ],
    language: "Dart",
  },

  {
    slug: "freshcart",
    title: "FreshCart",
    summary: "Online grocery shopping application with product browsing, cart management and ordering.",
    description:
      "FreshCart is a full-stack grocery shopping platform that lets users browse products, manage carts, and place orders. It includes authentication, product catalog management, and order processing.",
    problem: "Local grocery stores lack an easy-to-use online storefront to reach customers and manage orders efficiently.",
    solution:
      "Built a web application with a product catalog, user authentication, and shopping cart + checkout flow to streamline online grocery sales.",
    stack: ["Dart", "Flutter", "Firebase"],
    challenge: "Designing smooth ordering flows and managing product availability in real-time.",
    lesson: "Improved skills in full-stack app structuring and managing user flows in commerce apps.",
    impact: "Enables online ordering for grocery businesses and a better shopping experience for customers.",
    repo: "https://github.com/Decvten-cloud/FreshCart",
    live: "",
    image: "/projectimage/freshcart/dashboard.png",
    gallery: [
      "/projectimage/freshcart/welcome.png",
      "/projectimage/freshcart/welcome1.png",
      "/projectimage/freshcart/login.png",
      "/projectimage/freshcart/signup.png",
      "/projectimage/freshcart/dashboard.png",
      "/projectimage/freshcart/cart.png",
      "/projectimage/freshcart/favorite.png",
      "/projectimage/freshcart/checkout.png",
      "/projectimage/freshcart/checkout1.png",
      "/projectimage/freshcart/payment successful.png",
      "/projectimage/freshcart/profile.png",
      "/projectimage/freshcart/blog.png",
      "/projectimage/freshcart/payments.png",

    ],
    language: "Dart",
  },

  {
    slug: "helpinghands",
    title: "HelpingHands",
    summary: "A community donation platform for creating and contributing to crowdfunding campaigns.",
    description:
      "HelpingHands is a full-stack donation platform inspired by community crowdfunding sites. Users can create accounts, browse campaigns, and contribute securely.",
    problem: "Community fundraisers often lack an easy, secure platform to collect and manage donations online.",
    solution:
      "Implemented a platform with campaign creation, donation tracking, and secure payment workflows to simplify community fundraising.",
    stack: ["HTML", "CSS", "JavaScript", "Backend"],
    challenge: "Handling fund flows securely and presenting clear campaign information to donors.",
    lesson: "Gained experience integrating payment flows and designing trust-focused UI for donations.",
    impact: "Makes it simple for communities to launch campaigns and collect donations effectively.",
    repo: "https://github.com/Decvten-cloud/HelpingHands",
    live: "",
    image: "/logo/HelpingHands.png",
    gallery: [
      "/projectimage/helpinghands/landing.png",
      "/projectimage/helpinghands/donationpage.png",
      "/projectimage/helpinghands/donationform.png",
      "/projectimage/helpinghands/aboutus.png",
      "/projectimage/helpinghands/login.png",
      "/projectimage/helpinghands/regis.png",
    ],
    language: "HTML/CSS/Python",
  },

  {
    slug: "tb-predictions",
    title: "TB Predictions",
    summary: "A decision-tree based TB prediction website built with Flask and SQLite.",
    description:
      "TB Predictions is a web application that uses a decision tree model to help predict tuberculosis risk based on user inputs, implemented with Flask and SQLite.",
    problem: "There is a need for simple, accessible tools to help with early TB risk assessment in low-resource settings.",
    solution:
      "Built a lightweight web app with a decision-tree model backend to offer quick risk predictions and explanations.",
    stack: ["Flask", "Python", "SQLite", "HTML"],
    challenge: "Presenting model predictions clearly while keeping the app lightweight and easy to deploy.",
    lesson: "Learned to integrate simple ML models into web apps and optimize for small deployments.",
    impact: "Provides an accessible tool for preliminary TB risk assessment that can aid awareness and referrals.",
    repo: "https://github.com/Decvten-cloud/TB_Predictions",
    live: "",
    image: "/logo/TB.png",
    gallery: [
      "/projectimage/tb/dashboard.png",
      "/projectimage/tb/predict.png",
      "/projectimage/tb/profil.png",
      "/projectimage/tb/settings.png",
      "/projectimage/tb/login.png",
      "/projectimage/tb/regis.png",
    ],
    language: "Python/HTML",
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