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
  role: "Software developer",
  // Empty bookingUrl falls back to an email-based CTA (no invented calendar links).
  bookingUrl: "",
  email: "shaunjeranyama@gmail.com",
  socials: {
    github: "https://github.com/shaunmicheal",
    linkedin: "https://linkedin.com/in/shaun-jeranyama-1b07042a6",
  },
};

export const hero = {
  // Developer positioning statement shown beneath the wordmark.
  position:
    "Full-stack software developer — React, JavaScript/TypeScript, Node.js, APIs, databases, and AI-integrated applications.",
  bookCallLabel: "Get in touch",
};

export const statement = {
  // Chapter 02 — manifesto editorial copy.
  label: "( 02 / Introduction )",
  lines: [
    "I build useful software.",
    "Combining engineering with thoughtful problem-solving.",
  ],
};

export const worksIntro = {
  statement: ["Good projects work.", "Great projects surprise."],
  viewAllLabel: "View all works",
};

// Chapter 03 featured-work selection (subset of the full archive).
export const featured = {
  label: "( 03 / Featured work )",
  heading: "Selected projects",
};

export const showreel = {
  // Large showreel visual. "" renders a dark gallery-room placeholder.
  // Drop a file into public/media/ and set the path here, e.g. "/media/showreel.mp4".
  video: "",
  videoPoster: "",
};

export const about = {
  label: "( 06 / About me )",
  paragraph:
    "I started with a paradox: an empty editor, open enough to become anything. An application, a system, an API, a product. Every line is a decision about what something should do, how it should feel, and who it should serve.",
  approach:
    "I work with React and JavaScript/TypeScript on the front end, Node.js and Express for APIs, PostgreSQL for databases, and I integrate AI and automation where they genuinely improve how a product works. My focus is practical software — reliable, maintainable, and built around real user needs.",
  // CV link — existing PDF, served from public/documents/.
  cv: "/documents/Shaun Jeranyama CV.pdf",
  cvLabel: "Download CV",
};

export const skills = {
  label: "( 07 / Skills & capabilities )",
  heading: "Nothing without tools :",
  groups: [
    {
      title: "Frontend engineering",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      title: "Backend and APIs",
      items: ["Node.js", "Express", "REST APIs", "API integration"],
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "Prisma", "Supabase"],
    },
    {
      title: "AI integration and automation",
      items: ["Gemini API", "AI-powered tools", "Automation"],
    },
    {
      title: "Tools and workflow",
      items: ["Git and GitHub", "VS Code", "Vercel", "Streamlit", "Python"],
    },
  ],
};

export const footer = {
  headline: ["Let's start", "from nothin'."],
  emailLabel: "Email me @",
  bottomLine: "(c) 2026 Shaun Takunda Jeranyama",
};

export const motion = {
  // Global motion preferences. Honours the OS reduced-motion setting first.
  smoothScroll: true,
};
