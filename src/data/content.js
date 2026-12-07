// ─────────────────────────────────────────────────────────────
// Central content configuration — Shaun Jeranyama portfolio.
// Everything editable lives here: identity, links, copy, media
// paths, skills, and motion preferences.
//
// MEDIA: every path below is optional. Leave a path as "" and the
// site renders an intentional abstract CSS/SVG placeholder instead.
// To use real media, drop the file in `public/media/` and set the
// matching path here, e.g. "/media/statement.mp4".
// ─────────────────────────────────────────────────────────────

export const site = {
  fullName: "Shaun Takunda Jeranyama",
  wordmark: "SHAUN",
  headerMark: "S'",
  role: "Software Engineer",
  // Empty bookingUrl falls back to an email-based CTA (no invented calendar links).
  bookingUrl: "",
  email: "shaunjeranyama@gmail.com",
  socials: {
    github: "https://github.com/shaunmicheal",
    linkedin: "https://linkedin.com/in/shaun-jeranyama-1b07042a6",
  },
};

export const hero = {
  position:
    "I build practical web applications and APIs, with a focus on clear workflows and useful outcomes.",
  workLabel: "Explore my work",
  contactLabel: "Contact me",
};

export const statement = {
  label: "APPROACH",
  lines: [
    "Understand the work.",
    "Build what is useful.",
  ],
  paragraph:
    "I like understanding how work actually gets done before choosing the tools. Then I shape a clear, reliable workflow around the need and keep the solution maintainable.",
};

export const worksIntro = {
  statement: ["Built with care.", "Made to be useful."],
  viewAllLabel: "View all works",
};

// Chapter 03 featured-work selection (subset of the full archive).
export const featured = {
  label: "SELECTED WORK",
  heading: "Selected projects",
};

export const showreel = {
  label: "A WORKING PRINCIPLE",
  video: "",
  videoPoster: "",
};

export const about = {
  label: "ABOUT",
  heading: "Software engineering, grounded in real-world support.",
  paragraph:
    "I’m Shaun Takunda Jeranyama, a software engineer based in Zimbabwe. I build practical digital products that solve real problems through clear workflows and thoughtful engineering.",
  approach:
    "My work spans frontend and backend development, APIs, databases, and AI-assisted prototypes. I try to understand the workflow first, choose tools that fit, and build with the people using the software in mind.",
  experience: {
    role: "IT Assistant",
    organization: "REA",
    period: "2025–2026",
    description:
      "Supported technical infrastructure, hardware systems, IT operations, network troubleshooting, and software maintenance across regional electrification initiatives in Masvingo.",
  },
  roleLabel: "Software Engineer",
  // CV link — existing PDF, served from public/documents/.
  cv: "/documents/Shaun Jeranyama CV.pdf",
  cvLabel: "Download CV",
};

export const skills = {
  label: "CAPABILITIES",
  heading: "A practical toolkit.",
  groups: [
    {
      title: "Languages & frontend",
      items: ["JavaScript", "TypeScript", "Python", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      title: "Backend & APIs",
      items: ["Node.js", "Express", "REST APIs", "API integration"],
    },
    {
      title: "Data & persistence",
      items: ["PostgreSQL", "Prisma", "Supabase", "GeoPandas", "Pandas"],
    },
    {
      title: "AI, mobile & geospatial",
      items: ["Gemini API", "React Native", "Expo", "Streamlit", "Folium"],
    },
    {
      title: "Tools & workflow",
      items: ["Git", "GitHub", "VS Code", "Vercel"],
    },
  ],
};

export const footer = {
  headline: ["Have a project", "in mind?"],
  emailLabel: "Email Shaun",
  bottomLine: "(c) 2026 Shaun Takunda Jeranyama",
};

export const motion = {
  // Global motion preferences. Honours the OS reduced-motion setting first.
  smoothScroll: true,
};
