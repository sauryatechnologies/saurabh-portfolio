/**
 * Add your own portfolio projects here.
 * Keep liveUrl / githubUrl empty until the links are publicly available.
 */
const independentProjects = [
  {
    id: "mobile-developer-interview-hub",
    number: "01",
    name: "Mobile Developer Interview Hub & Guide",
    category: "Developer Education Platform",
    status: "Published",
    icon: "📚",
    accent: "independent-violet",
    description:
      "A self-built learning portal for mobile developers to prepare for technical interviews through structured topics, searchable questions, progress tracking and quizzes.",
    highlights: [
      "Structured React Native and JavaScript interview preparation",
      "Topic search, difficulty levels and learning progress tracking",
      "Quiz-based revision with a responsive, GitHub Pages-ready frontend",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "GitHub Pages",
    ],
    liveUrl:
      "https://sauryatechnologies.github.io/mobile-developer-interview-hub/",
    githubUrl:
      "https://github.com/sauryatechnologies/mobile-developer-interview-hub",
  },
  {
    id: "trading-demo-platform",
    number: "02",
    name: "Trading Demo – Full-Stack Paper Trading Platform",
    category: "Full-Stack Fintech Application",
    status: "Completed",
    icon: "📈",
    accent: "independent-blue",
    description:
      "A full-stack paper trading platform developed with separate customer and admin applications, supported by a REST API and PostgreSQL database. It simulates stock trading workflows without executing real market transactions.",
    highlights: [
      "Customer application with authentication, stock market listings, simulated buy/sell orders and portfolio management",
      "Virtual wallet, transaction history, watchlist and notification management",
      "Admin application for managing platform data and users",
      "REST API backend with JWT authentication, role-based access and stock management",
      "Database design and integration using Prisma ORM and PostgreSQL",
      "Feature-based frontend architecture with reusable components and API services",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "JWT",
      "REST API",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
  id: "sme-shopkart",
  number: "03",
  name: "SME ShopKart – E-Commerce Shopping Platform",
  category: "Full-Stack E-Commerce Web Application",
  status: "Published",
  icon: "🛍️",
  accent: "independent-blue",
  description:
    "A responsive e-commerce shopping platform designed to provide a complete online shopping experience. Built with React and JavaScript, it includes product discovery, category browsing, shopping cart, wishlist, checkout, customer account management and order workflows. The application is deployed using GitHub Pages.",
  highlights: [
    "Product catalogue with category-based browsing, product details, search and product discovery",
    "Shopping cart and wishlist management with Redux Toolkit and persistent state",
    "Complete checkout workflow with customer address management",
    "Customer account management with profile editing, authentication and protected routes",
    "Order management with order history, order details and cancellation workflows",
    "Recently viewed products with localStorage persistence and duplicate handling",
    "Responsive UI with Tailwind CSS, reusable components, Lucide icons and interactive animations",
    "Announcement bar, shopping highlights, global Back to Top button and polished homepage experience",
    "Feature-based project architecture with reusable services, repositories, hooks and Redux slices",
    "ESLint validation, production builds and GitHub Actions CI/CD workflow",
  ],
  technologies: [
    "React",
    "JavaScript (ES6+)",
    "Vite",
    "Redux Toolkit",
    "Redux Persist",
    "React Router",
    "Tailwind CSS",
    "Lucide React",
    "React Hot Toast",
    "Motion",
    "localStorage",
    "Git",
    "GitHub Actions",
    "GitHub Pages",
  ],
  liveUrl: "https://sauryatechnologies.github.io/sme-shopkart/",
  githubUrl: "https://github.com/sauryatechnologies/sme-shopkart",
},
];

export default independentProjects;
