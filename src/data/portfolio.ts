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
  linkedin: "https://www.linkedin.com/in/faiqoctavian",
  instagram: "https://instagram.com/faiqoctavian",
  location: "Yogyakarta, Indonesia",
  resume: "https://docs.google.com/document/d/1t2fB5LMvH3n-ZkF_yrBeGCk9EPOVVw5GCjfXoL9MsLo/edit?usp=sharing",
  image: "/profile.png",
};

// Typed one after another on the homepage
export const heroRoles = ["Backend Developer", "Mobile Developer", "Game Developer"];

/** Blocks are out of 5, for the character card on phones. */
export const languages = [
  { name: "Indonesia", level: "Native", blocks: 5 },
  { name: "English", level: "Fluent", blocks: 4 },
  { name: "Sundanese", level: "Native", blocks: 5 },
];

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

  game: [
    "Unity",
    "C#",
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
    "VS Code",
    "Git",
    "GitHub",
    "Postman",
    "Figma",
    "XAMPP",
  ],
};

export type ProjectScreen = {
  src: string;
  name: string;
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  challenge: string;
  lesson: string;
  impact: string;
  stack: string[];
  /** Leave empty for private work. */
  repo: string;
  live: string;
  /** Card picture. Three images are shown side by side as phones. Zoom crops away empty sides,
   * and focus is the part to keep (0 = left, 100 = right) where the card is narrow. */
  cover: { images: string[]; zoom?: number; focus?: number };
  /** Width divided by height of the screenshot frame. Wider pictures lose their empty sides. */
  screenRatio: number;
  gallery: ProjectScreen[];
};

export const featuredProjects: Project[] = [
  {
    slug: "educational-platformer",
    title: "Educational 2D Platformer",
    summary:
      "Mario-style Android game where the way into every castle is a trivia question. Built for a client, with offline co-op for up to 4 players.",
    description:
      "A 2D platformer for Android made with Unity and C#. Players run, jump and stomp through 10 levels, then answer a biology question to get into the castle. Coins buy skins and helpers in the shop, and up to 4 phones can play together without internet.",
    problem:
      "The client wanted a 2D game in the style of Mario that also teaches, so that learning is part of playing and not a separate quiz screen.",
    solution:
      "Put a gatekeeper in front of every castle. A right answer opens the door, and a wrong one sends the player back to the middle of the level to try again. Questions are shuffled, so none repeats until all of them have been asked.",
    challenge:
      "Co-op had to work with no internet. Phones on the same hotspot or Wi-Fi find each other, and the host keeps coins, characters, checkpoints and questions the same for up to 4 players.",
    lesson:
      "Learned how to keep several phones in sync from one host, and how to turn a client's teaching goal into rules the player meets inside the game.",
    impact: "Turns revision questions into something players have to beat to finish a level, alone or with friends.",
    stack: ["Unity", "C#", "Android"],
    repo: "",
    live: "",
    cover: { images: ["/projectimage/platformer/castle.jpg"], focus: 90 },
    screenRatio: 16 / 9,
    gallery: [
      {
        src: "/projectimage/platformer/enemies.jpg",
        name: "Enemies",
        text: "Jump on germs to beat them. Some guard the high ground, others patrol the path.",
      },
      {
        src: "/projectimage/platformer/castle.jpg",
        name: "Castle gate",
        text: "A gatekeeper stands at the door of every castle.",
      },
      {
        src: "/projectimage/platformer/quiz.jpg",
        name: "Quiz",
        text: "A right answer opens the door. A wrong one sends the player back to try again.",
      },
      {
        src: "/projectimage/platformer/controls.jpg",
        name: "Touch controls",
        text: "Made for phones, with large buttons for moving and jumping.",
      },
      {
        src: "/projectimage/platformer/coins.jpg",
        name: "Coins and stars",
        text: "High platforms hold extra coins, and the rare blue star gives a heart back.",
      },
      {
        src: "/projectimage/platformer/levels.jpg",
        name: "Level select",
        text: "10 levels. Finishing one unlocks the next.",
      },
      {
        src: "/projectimage/platformer/characters.jpg",
        name: "Characters",
        text: "Two characters to start with, and four more to buy with coins.",
      },
      {
        src: "/projectimage/platformer/coop.jpg",
        name: "Co-op",
        text: "Host or join a game for 2 to 4 players on the same hotspot or Wi-Fi.",
      },
    ],
  },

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
    cover: { images: ["/projectimage/postoko/products.jpeg", "/projectimage/postoko/cashier.jpeg", "/projectimage/postoko/dashboard.jpeg"] },
    screenRatio: 738 / 1600,
    gallery: [
      {
        src: "/projectimage/postoko/cashier.jpeg",
        name: "Cashier",
        text: "Search or filter products and tap + to add them to the sale.",
      },
      {
        src: "/projectimage/postoko/cart.jpeg",
        name: "Cart",
        text: "Change quantities or remove items while the total updates.",
      },
      {
        src: "/projectimage/postoko/payment-method.jpeg",
        name: "Payment method",
        text: "Choose cash or QRIS to finish the sale.",
      },
      {
        src: "/projectimage/postoko/qris-payment.jpeg",
        name: "QRIS payment",
        text: "Shows the QR code and the amount for the customer to scan.",
      },
      {
        src: "/projectimage/postoko/products.jpeg",
        name: "Products",
        text: "Prices, cost and stock, with edit, restock and delete for each item.",
      },
      {
        src: "/projectimage/postoko/dashboard.jpeg",
        name: "Daily summary",
        text: "Revenue, profit and number of sales today, plus low-stock items.",
      },
    ],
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
    cover: { images: ["/projectimage/freshcart/dashboard.png"] },
    screenRatio: 927 / 912,
    gallery: [
      {
        src: "/projectimage/freshcart/dashboard.png",
        name: "Home",
        text: "Search, browse by category and see favourite products.",
      },
      {
        src: "/projectimage/freshcart/favorite.png",
        name: "Favourites",
        text: "Saved products with price, rating and quantity buttons.",
      },
      {
        src: "/projectimage/freshcart/cart.png",
        name: "Cart",
        text: "Quantities, subtotal, tax and promo codes before checkout.",
      },
      {
        src: "/projectimage/freshcart/checkout.png",
        name: "Checkout: delivery",
        text: "The first step asks for contact and delivery details.",
      },
      {
        src: "/projectimage/freshcart/checkout1.png",
        name: "Checkout: address",
        text: "A progress bar shows which step the shopper is on.",
      },
      {
        src: "/projectimage/freshcart/payments.png",
        name: "Payment",
        text: "Pay by card, UPI, wallet or net banking.",
      },
      {
        src: "/projectimage/freshcart/payment successful.png",
        name: "Order paid",
        text: "Confirms the payment and links to the delivery status.",
      },
      {
        src: "/projectimage/freshcart/profile.png",
        name: "Profile",
        text: "Orders, payments, reviews, notifications and addresses in one place.",
      },
      {
        src: "/projectimage/freshcart/blog.png",
        name: "Blog",
        text: "Food articles inside the app.",
      },
      {
        src: "/projectimage/freshcart/welcome.png",
        name: "Welcome",
        text: "The first screen new users see.",
      },
      {
        src: "/projectimage/freshcart/welcome1.png",
        name: "Welcome, step 2",
        text: "A short introduction before signing in.",
      },
      {
        src: "/projectimage/freshcart/login.png",
        name: "Sign in",
        text: "Email and password, with an option to stay signed in.",
      },
      {
        src: "/projectimage/freshcart/signup.png",
        name: "Sign up",
        text: "New users can join as a customer, vendor or driver.",
      },
    ],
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
    cover: { images: ["/projectimage/helpinghands/landing.png"], zoom: 1.2, focus: 75 },
    screenRatio: 1860 / 915,
    gallery: [
      {
        src: "/projectimage/helpinghands/landing.png",
        name: "Landing page",
        text: "Explains the goal and leads straight to donating.",
      },
      {
        src: "/projectimage/helpinghands/donationpage.png",
        name: "Campaigns",
        text: "People and causes that need help today.",
      },
      {
        src: "/projectimage/helpinghands/donationform.png",
        name: "Donation form",
        text: "Pick or type an amount, leave a message, or stay anonymous.",
      },
      {
        src: "/projectimage/helpinghands/aboutus.png",
        name: "About",
        text: "Who the platform is for and what it does.",
      },
      {
        src: "/projectimage/helpinghands/login.png",
        name: "Login",
        text: "Sign in to an existing account.",
      },
      {
        src: "/projectimage/helpinghands/regis.png",
        name: "Register",
        text: "Create an account to start donating.",
      },
    ],
  },

  {
    slug: "tb-predictions",
    title: "TB Predictions",
    summary: "A random forest based website that predicts TB treatment results, built with Flask and SQLite.",
    description:
      "TB Predictions is a web application that uses a random forest model to predict whether tuberculosis treatment will succeed, based on patient data. Built with Flask and SQLite.",
    problem: "There is a need for simple, accessible tools that help estimate TB treatment results in low-resource settings.",
    solution:
      "Built a lightweight web app with a random forest model backend that takes patient data and quickly predicts the treatment result.",
    stack: ["Flask", "Python", "SQLite", "HTML"],
    challenge: "Presenting model predictions clearly while keeping the app lightweight and easy to deploy.",
    lesson: "Learned to integrate simple ML models into web apps and optimize for small deployments.",
    impact: "Provides an accessible tool that gives an early view of how a patient's TB treatment may turn out.",
    repo: "https://github.com/Decvten-cloud/TB_Predictions",
    live: "",
    cover: { images: ["/projectimage/tb/dashboard.png"], zoom: 1.8, focus: 40 },
    screenRatio: 1.2,
    gallery: [
      {
        src: "/projectimage/tb/dashboard.png",
        name: "Dashboard",
        text: "What TB is, how the system works and which data it uses.",
      },
      {
        src: "/projectimage/tb/predict.png",
        name: "Prediction form",
        text: "Enter patient data and check the summary before predicting.",
      },
      {
        src: "/projectimage/tb/profil.png",
        name: "Profile",
        text: "Account details with totals of past predictions.",
      },
      {
        src: "/projectimage/tb/settings.png",
        name: "Settings",
        text: "Account, notification and display options.",
      },
      {
        src: "/projectimage/tb/login.png",
        name: "Login",
        text: "Sign in to an existing account.",
      },
      {
        src: "/projectimage/tb/regis.png",
        name: "Register",
        text: "New users confirm their account by email.",
      },
    ],
  },
];

export const experience = [
  {
    role: "Freelance Game Developer",
    company: "Independent Client",
    period: "2026",
    details:
      "Turned a client's idea for a Mario-style 2D platformer into an educational Android game with Unity and C#. Players answer trivia questions to progress through 10 levels, with a character shop and offline co-op for up to 4 players.",
  },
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