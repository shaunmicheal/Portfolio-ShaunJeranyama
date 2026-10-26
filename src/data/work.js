// ─────────────────────────────────────────────────────────────
// Single source of truth for Shaun Jeranyama's project work.
// Used by the homepage featured gallery, the /works archive,
// and the /works/:slug case-study pages.
// Never hardcode project content into components; read from here.
//───────────────────────────────────────────────────────────────
//
// Schema per project:
//   slug        URL-safe id, used in /works/:slug
//   name        Display name
//   tagline     Short factual statement
//   description Longer case-study style description
//   tags        Tech / discipline labels (confirmed technologies only)
//   liveUrl     Live project URL ("" hides the link)
//   githubUrl   Repository URL ("" hides the link)
//   cover       Image path imported from ../assets/projectPics
//   coverAlt    Alt text
//   featured    Show on the homepage featured gallery
// ─────────────────────────────────────────────────────────────

import schoolMgmtImg from "../assets/projectPics/SchoolManagement.PNG";
import foodWebsiteImg from "../assets/projectPics/BeanandBrew.png";
import expenseTrackerImg from "../assets/projectPics/TeamExpenseTracker.png";
import campaignImg from "../assets/projectPics/Blog Campaign.png";
import todoImg from "../assets/projectPics/ToDo.png";

const GITHUB = "https://github.com/shaunmicheal";

const projects = [
  {
    slug: "school-management-system",
    name: "Rumbidzai ECD School Management System",
    tagline: "Class, teacher, and attendance management for ECD schools.",
    description:
      "A full-stack admin portal for managing classes, assigning teachers, tracking learner directories, and generating attendance reports.",
    tags: ["React", "Node.js", "Express", "Prisma", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: GITHUB,
    cover: schoolMgmtImg,
    coverAlt: "Rumbidzai ECD School Management System interface",
    featured: true,
  },
  {
    slug: "bean-and-brew-food-website",
    name: "Bean & Brew Food Website",
    tagline: "Landing page and digital experience for a coffee and breakfast brand.",
    description:
      "A sleek landing page and digital experience built for a modern coffee shop and breakfast brand.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl: "",
    githubUrl: GITHUB,
    cover: foodWebsiteImg,
    coverAlt: "Bean & Brew Food Website landing page",
    featured: true,
  },
  {
    slug: "team-expense-tracker",
    name: "Team Expense Tracker",
    tagline: "Dashboard for team expenses, receipts, and budget allocation.",
    description:
      "A dashboard application designed to manage team expenditures, log receipts, and calculate budget allocation.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "",
    githubUrl: GITHUB,
    cover: expenseTrackerImg,
    coverAlt: "Team Expense Tracker dashboard",
    featured: true,
  },
  {
    slug: "bean-and-brew-marketing-campaign",
    name: "Bean & Brew Marketing Campaign",
    tagline: "Promotional campaign slides and visual branding assets.",
    description:
      "Digital promotional campaign slides and visual branding assets crafted for social media distribution.",
    tags: ["Canva", "Figma"],
    liveUrl: "",
    githubUrl: GITHUB,
    cover: campaignImg,
    coverAlt: "Bean & Brew Marketing Campaign branding",
    featured: false,
  },
  {
    slug: "interactive-todo-list-app",
    name: "Interactive To-Do List App",
    tagline: "Task management app with local storage and dynamic state.",
    description:
      "A lightweight task management app featuring persistent local storage and dynamic state updates.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "",
    githubUrl: GITHUB,
    cover: todoImg,
    coverAlt: "Interactive To-Do List App interface",
    featured: false,
  },
];

export default projects;