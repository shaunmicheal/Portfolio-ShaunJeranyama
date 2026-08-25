import schoolMgmtImg from "../assets/projectPics/SchoolManagement.PNG";
import blogCampaignImg from "../assets/projectPics/Blog Campaign.png";
import expenseTrackerImg from "../assets/projectPics/TeamExpenseTracker.png";
import foodWebsiteImg from "../assets/projectPics/BeanandBrew.png";
import todoImg from "../assets/projectPics/ToDo.png";

const projects = [
  {
    id: 1,
    name: "Rumbidzai ECD School Management System",
    description:
      "A full stack admin portal for managing classes, assigning teachers, tracking learner directories, and generating attendance reports.",
    image: schoolMgmtImg,
    languages: ["React", "Node.js", "Express", "Prisma", "Tailwind CSS"],
    github: "https://github.com/shaunmicheal",
    demo: "",
    featured: false,
  },
  {
    id: 2,
    name: "Bean & Brew Food Website",
    description:
      "A sleek landing page and digital experience built for a modern coffee shop and breakfast brand.",
    image: foodWebsiteImg,
    languages: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/shaunmicheal",
    demo: "",
    featured: false,
  },
  {
    id: 3,
    name: "Team Expense Tracker",
    description:
      "A dashboard application designed to manage team expenditures, log receipts, and calculate budget allocation.",
    image: expenseTrackerImg,
    languages: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/shaunmicheal",
    demo: "",
    featured: false,
  },
  {
    id: 4,
    name: "Bean & Brew Marketing Campaign",
    description:
      "Digital promotional campaign slides and visual branding assets crafted for social media distribution.",
    image: blogCampaignImg,
    languages: ["Canva", "Figma"],
    github: "https://github.com/shaunmicheal",
    demo: "",
    featured: false,
  },
  {
    id: 5,
    name: "Interactive To-Do List App",
    description:
      "A lightweight task management app featuring persistent local storage and dynamic state updates.",
    image: todoImg,
    languages: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/shaunmicheal",
    demo: "",
    featured: false,
  },
];

export default projects;
