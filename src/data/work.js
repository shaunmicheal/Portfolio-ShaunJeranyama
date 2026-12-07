// Single source of truth for project work across the homepage and /works.
// Only add public deployment URLs after confirming that they load publicly.
//
// cover is optional. Projects without an authored screenshot use the existing
// abstract artwork rather than presenting placeholder art as a product image.

import appleWorldImg from "../assets/projectPics/AppleWorld.png";
import chiedzaImg from "../assets/projectPics/Chiedza.png";
import oakImg from "../assets/projectPics/Oak.png";
import schoolMgmtImg from "../assets/projectPics/SchoolManagement.PNG";
import symptomImg from "../assets/projectPics/Symptom.png";
import foodWebsiteImg from "../assets/projectPics/BeanandBrew.png";
import expenseTrackerImg from "../assets/projectPics/TeamExpenseTracker.png";
import campaignImg from "../assets/projectPics/Blog Campaign.png";
import todoImg from "../assets/projectPics/ToDo.png";
import vetAlertImg from "../assets/projectPics/Vetalert.png";

const projects = [
  {
    slug: "chiedza-smart-assistant",
    name: "Chiedza Smart Assistant",
    tagline: "School administration and learning support for ECD and primary schools.",
    description:
      "A role-based platform for school administration, learner records, attendance, assessments, early-warning workflows, and parent communication drafts. The repository describes it as a startup concept with a proposed pilot; no school partnership or pilot approval is implied.",
    tags: [
      "React",
      "Vite",
      "React Router",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "JWT",
    ],
    category: "Full-stack product",
    status: "In development · proposed pilot not confirmed",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: chiedzaImg,
    coverAlt: "Chiedza Smart Assistant sign-in screen with a learner-focused welcome panel",
    previewVideo: "/videos/projects/chiedza-preview.mp4",
    artVariant: "blue",
    liveUrl: "https://chiedza-smart-assistant.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/Chiedza_Smart_Assistant",
    featured: false,
  },
  {
    slug: "school-management-system",
    name: "Rumbidzai ECD School Management System",
    tagline: "School records, classes, teacher assignments, and attendance workflows.",
    description:
      "A full-stack school management application for student, teacher, class, and attendance administration. Its README describes separate administrator and teacher access. The supplied screenshot shows the class and teacher management interface.",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Axios",
    ],
    category: "Full-stack product",
    status: "Deployed · maintenance status unconfirmed",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: schoolMgmtImg,
    coverAlt: "Rumbidzai ECD school class and teacher management screen",
    previewVideo: "/videos/projects/rumbidzai-preview.mp4",
    liveUrl: "https://school-management-omega-three.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/School-Management",
    featured: true,
  },
  {
    slug: "vet-alert-system",
    name: "Vet Alert Zimbabwe",
    tagline: "Livestock health reporting and farmer-to-veterinary workflows.",
    description:
      "The repository contains farmer, veterinary professional, and admin interfaces, with source for animal records, health reports, referrals, reminders, and triage workflows.",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "JWT",
    ],
    category: "Full-stack product",
    status: "Deployed · project documentation and maintenance status need confirmation",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: vetAlertImg,
    coverAlt: "VetAlert Zimbabwe sign-in screen over livestock imagery",
    previewVideo: "/videos/projects/vetalert-preview.mp4",
    artVariant: "mesh",
    liveUrl: "https://vet-alert-system.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/Vet-Alert-System",
    featured: true,
  },
  {
    slug: "oak-partner-registration-platform",
    name: "OAK Partner Convening Platform",
    tagline: "Registration, QR check-in, programme, and partner directory for an OAK event.",
    description:
      "A registration and attendance platform documented to support attendee registration, QR-based daily check-in and headcount, the event programme, and a partner directory. The repository and live page show conflicting event dates; verify them before publishing a fuller case study.",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "PostgreSQL",
      "QR codes",
      "Vercel",
    ],
    category: "Event platform",
    status: "Deployed · event dates need confirmation",
    contribution:
      "Collaborative repository: GitHub lists Shaun (38 contributions) and Charlton-Lenso2 (8); responsibilities are not documented.",
    screenshotAvailable: true,
    cover: oakImg,
    coverAlt: "OAK Partner Convening registration form and event attendance counts",
    artVariant: "chrome",
    liveUrl: "https://oak-foundation-six.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/oak-foundation-project",
    featured: true,
  },
  {
    slug: "geoagrisense",
    name: "GeoAgriSense",
    tagline: "Geospatial crop observations and Gemini-assisted field scouting.",
    description:
      "A collaborative agricultural scouting MVP that maps farm boundaries, production blocks, and georeferenced crop observations. Field scouts can ask agricultural questions or combine a crop photograph with observation details for a Gemini-generated assessment and recommended field checks. It uses demonstration data; its AI output is decision support, not a definitive diagnosis or production farm-monitoring service.",
    tags: [
      "Python",
      "Streamlit",
      "Folium",
      "Streamlit-Folium",
      "GeoPandas",
      "Pandas",
      "Google Gemini API",
    ],
    category: "Geospatial AI prototype",
    status: "Hackathon MVP · no public deployment verified",
    contribution:
      "Collaborative repository. GitHub lists Shaun as a contributor; his commits add the farm-map view with demonstration GeoJSON and observation photos/map popups. Broader responsibilities are not documented.",
    screenshotAvailable: false,
    artVariant: "mesh",
    liveUrl: "",
    githubUrl: "https://github.com/Kinda-Nefarious/GeoAgriSense",
    featured: true,
  },
  {
    slug: "bean-and-brew-food-website",
    name: "Bean & Brew Coffee Shop Website",
    tagline: "A responsive coffee-shop website for exploring the menu and brand.",
    description:
      "A React coffee-shop website with a responsive interface for exploring featured drinks and learning about the brand, as described in its repository README.",
    tags: ["React", "Vite", "JavaScript", "CSS"],
    category: "Frontend application",
    status: "Deployed · public aliases verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: foodWebsiteImg,
    coverAlt: "Bean & Brew coffee-shop website landing page",
    liveUrl: "https://bean-and-brew-website.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/Bean-And-Brew-Website",
    featured: true,
  },
  {
    slug: "pocket-track",
    name: "Pocket Track",
    tagline: "A mobile income and expense tracker with local transaction storage.",
    description:
      "A React Native application for recording income and expenses, reviewing balances and category totals, and displaying amounts in USD or ZWL using a configurable exchange rate. The repository stores transactions and preferences with AsyncStorage.",
    tags: ["Expo", "React Native", "Expo Router", "AsyncStorage"],
    category: "Mobile application",
    status: "GitHub project · no public deployment verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: false,
    artVariant: "foil",
    liveUrl: "",
    githubUrl: "https://github.com/shaunmicheal/Pocket-Track",
    featured: false,
  },
  {
    slug: "ai-study-buddy",
    name: "AI Study Buddy",
    tagline: "A mobile study assistant with AI chat, quizzes, and saved history.",
    description:
      "An Expo and React Native app with study-question conversations, generated multiple-choice quizzes, and locally saved conversation and quiz history. The repository includes dedicated chat, quiz, and history screens.",
    tags: ["Expo", "React Native", "Expo Router", "Gemini API", "AsyncStorage"],
    category: "Mobile application",
    status: "GitHub project · no public deployment verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: false,
    artVariant: "blue",
    liveUrl: "",
    githubUrl: "https://github.com/shaunmicheal/AI-Study-Buddy",
    featured: false,
  },
  {
    slug: "apple-world",
    name: "Apple World",
    tagline: "An informational product showcase, not an online store.",
    description:
      "A React product-showcase website inspired by Apple's product pages. Its README describes product information pages for iPhone, MacBook, AirPods, and iPad and explicitly says the site has no cart or checkout.",
    tags: ["React", "Vite", "Tailwind CSS"],
    category: "Frontend application",
    status: "Deployed · public page verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: appleWorldImg,
    coverAlt: "Apple World product showcase featuring iPhone product imagery",
    artVariant: "chrome",
    liveUrl: "https://apple-world-gilt.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/Apple-World",
    featured: false,
  },
  {
    slug: "pharmacy-symptom-checker",
    name: "Pharmacy Symptom Checker",
    tagline: "A frontend demonstration of symptom search against mock data.",
    description:
      "A React demonstration that searches a local mock REST API for symptom entries and displays the associated sample medication data. It is a learning project, not a clinical or medical advice service.",
    tags: ["React", "Vite", "JavaScript", "json-server"],
    category: "Frontend application",
    status: "Deployed · public page verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: symptomImg,
    coverAlt: "Pharmacy Symptom Checker search screen",
    artVariant: "mesh",
    liveUrl: "https://pharmacy-beta-eight.vercel.app",
    githubUrl: "https://github.com/shaunmicheal/pharmacy",
    featured: false,
  },
  {
    slug: "team-expense-tracker",
    name: "Team Expense Tracker",
    tagline: "A small browser-based expense entry and summary tool.",
    description:
      "The repository README describes entering a person's name, amount, and category, then viewing and deleting recent expenses. The screenshot shows the expense-entry form and totals; the repository does not establish receipt handling, budgets, or team collaboration.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Learning project",
    status: "GitHub project · no public deployment verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: expenseTrackerImg,
    coverAlt: "Team Expense Tracker expense entry and totals",
    liveUrl: "",
    githubUrl: "https://github.com/shaunmicheal/TeamExpenceTracker",
    featured: false,
  },
  {
    slug: "interactive-todo-list-app",
    name: "To-Do App",
    tagline: "A browser-based task list for creating and managing tasks.",
    description:
      "A small HTML, CSS, and JavaScript task-list project. Its README describes creating, updating, completing, and deleting tasks; local-storage persistence is not confirmed by the repository evidence inspected.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Learning project",
    status: "GitHub project · no public deployment verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: true,
    cover: todoImg,
    coverAlt: "To-Do App task list",
    liveUrl: "",
    githubUrl: "https://github.com/shaunmicheal/To-Do-App",
    featured: false,
  },
  {
    slug: "authentication-api",
    name: "Authentication API",
    tagline: "A small Express API for registration, login, and authenticated user access.",
    description:
      "The repository contains Express routes for validated signup and login, bcrypt password hashing, JWT authentication, and a protected user-list endpoint backed by PostgreSQL.",
    tags: ["Node.js", "Express", "PostgreSQL", "JWT", "bcrypt", "Express Validator"],
    category: "Backend API",
    status: "GitHub project · no public deployment verified",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: false,
    artVariant: "dark",
    liveUrl: "",
    githubUrl: "https://github.com/shaunmicheal/Backend-deployment",
    featured: false,
  },
  {
    slug: "bean-and-brew-marketing-campaign",
    name: "Bean & Brew Marketing Campaign",
    tagline: "A promotional campaign graphic and visual brand work.",
    description:
      "A static promotional campaign graphic for Bean & Brew. This is visual-design work, not a software application.",
    tags: ["Visual design"],
    category: "Visual design",
    status: "Design work · no software repository or live demo linked",
    contribution: "Individual or collaborative contribution is not verified.",
    screenshotAvailable: true,
    cover: campaignImg,
    coverAlt: "Bean & Brew coffee campaign graphic",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  },
  {
    slug: "school-management-system-prototype",
    name: "School Management System Prototype",
    tagline: "An earlier, separate school-management repository.",
    description:
      "This separate repository contains an Express/PostgreSQL backend scaffold and a Vite/React starter frontend. The frontend source is still the Vite starter screen, so this repository is retained separately for reference and is not included in the public project archive.",
    tags: ["React starter", "Vite", "Node.js", "Express", "PostgreSQL"],
    category: "Archived prototype",
    status: "Early scaffold · not promoted in the project archive",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: false,
    artVariant: "dark",
    liveUrl: "",
    githubUrl: "https://github.com/shaunmicheal/School-Management-System",
    featured: false,
    inArchive: false,
  },
  {
    slug: "fashion-house",
    name: "Chimaz Fashion House",
    tagline: "A Django e-commerce application for a streetwear catalogue.",
    description:
      "The repository describes a Django shopping application with a product catalogue, account flows, cart, checkout, orders, and a custom admin interface. The repository has no verified deployment and is withheld from the public archive pending cleanup of committed development credentials and production settings.",
    tags: ["Python", "Django", "SQLite"],
    category: "Full-stack application",
    status: "Withheld from public archive pending credential and configuration cleanup",
    contribution:
      "GitHub lists Shaun as the sole contributor; project responsibilities beyond repository history are not documented.",
    screenshotAvailable: false,
    artVariant: "dark",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    inArchive: false,
  },
];

export default projects;
