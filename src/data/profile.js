/**
 * Portfolio Profile Data
 * ----------------------
 * All personal portfolio content lives here.
 */
const DEFAULT_PROFILE = {
  seo: {
    title: "Alejandro Cardona Monsalve — Portfolio",
    description:
      "Interactive developer portfolio of Alejandro Cardona Monsalve — Web Developer & Software Engineering student based in Medellín, Colombia.",
  },
  menuTag: {
    line1: "Alejandro's",
    line2: "portfolio",
  },
  about: {
    level: "20",
    name: "ALEJANDRO CARDONA MONSALVE",
    title: "SOFTWARE ENGINEERING STUDENT • WEB DEVELOPER",
    degree: "SOFTWARE ENGINEERING — PASCUAL BRAVO → GRANCOLOMBIANO",
    statusPill: "AVAILABLE FOR PROJECTS",
    instituteLabel: "UNIVERSITY",
    institute: "IU PASCUAL BRAVO → POLITÉCNICO GRANCOLOMBIANO",
    focus: "REACT • MODERN WEB • UI",
    experience: "2024 – PRESENT",
    bio: "Software Engineering student who creates dynamic, accessible, and optimized interfaces — specialized in the React ecosystem and modern web technologies.",
    equippedSkills: [
      {
        name: "HTML",
        tag: "HTML",
        color: "#ff5c39",
        desc: "Semantics, accessibility, and structure.",
      },
      {
        name: "CSS",
        tag: "CSS",
        color: "#3ce2ff",
        desc: "Modern layouts, animations, responsive design.",
      },
      {
        name: "JavaScript",
        tag: "JS",
        color: "#ffbe55",
        desc: "ES6+, DOM, async/await.",
      },
      {
        name: "TypeScript",
        tag: "TS",
        color: "#3b82f6",
        desc: "Type-safe JavaScript.",
      },
      {
        name: "React",
        tag: "RCT",
        color: "#61dafb",
        desc: "Hooks, components, state management.",
      },
      {
        name: "Next.js",
        tag: "NXT",
        color: "#e5e7eb",
        desc: "SSR, SSG, routing, API routes.",
      },
      {
        name: "Tailwind CSS",
        tag: "TW",
        color: "#38d9a9",
        desc: "Utility-first, responsive, dark mode.",
      },
      {
        name: "PostgreSQL",
        tag: "SQL",
        color: "#8c9eff",
        desc: "Queries, relations, modeling.",
      },
      {
        name: "Astro",
        tag: "AST",
        color: "#ff85a8",
        desc: "Build fast websites with components.",
      },
      {
        name: "Supabase",
        tag: "SB",
        color: "#4de1c1",
        desc: "PostgreSQL, Authentication, Storage.",
      },
      {
        name: "n8n",
        tag: "N8N",
        color: "#ea4b71",
        desc: "Workflow automation and API integrations.",
      },
      { name: "C#", tag: "C#", color: "#a855f7", desc: "Basic OOP knowledge." },
      {
        name: "Git & GitHub",
        tag: "GIT",
        color: "#ff9f43",
        desc: "Version control and collaborative workflow.",
      },
    ],
    specializations: [
      {
        index: "01",
        title: "FRONTEND DEVELOPMENT",
        tag: "PRIMARY",
        summary:
          "Building responsive, accessible, and optimized interfaces with modern component-driven frameworks and utility-first styling.",
        stack: "React • Next.js • Astro • TypeScript • Tailwind CSS",
      },
      {
        index: "02",
        title: "FULL-STACK & DATA",
        tag: "BACKEND",
        summary:
          "Connecting modern frontends to relational databases, authentication, and storage — with C# OOP fundamentals and version control workflows.",
        stack: "PostgreSQL • Supabase • C# • Git & GitHub",
      },
    ],
  },
  github: {
    username: "Alej0510",
    displayName: "ALEJANDRO CARDONA MONSALVE",
    year: "2026",
    bio: "Software Engineering student & web developer building accessible, optimized interfaces with React, Astro, TypeScript, and modern web tools.",
    skills: [
      { tag: "UI", name: "React" },
      { tag: "AST", name: "Astro" },
      { tag: "TS", name: "TypeScript" },
      { tag: "TW", name: "Tailwind CSS" },
      { tag: "SQL", name: "PostgreSQL" },
      { tag: "GIT", name: "Git & GitHub" },
    ],
    repos: [
      {
        id: "to-do-app",
        year: "2026",
        title: "TO-DO APP",
        repoPath: "Alej0510/To-Do",
        summary:
          "A simple To-Do application for managing daily tasks with a dark mode toggle.",
        tags: [
          { tag: "RCT", name: "React" },
          { tag: "TS", name: "TypeScript" },
        ],
        url: "https://github.com/Alej0510/To-Do",
        cta: "VIEW REPOSITORY →",
      },
    ],
  },
  resume: {
    educationStory:
      "Studied Software Engineering at Institución Universitaria Pascual Bravo in Medellín, Colombia (2024 – 2026). Since 2026, studying Software Engineering at Politécnico Grancolombiano.",
    educationEntries: [
      {
        label: "Software Engineering",
        meta: "2024 – 2026",
        headline: "Institución Universitaria Pascual Bravo",
        detail:
          "Software Engineering studies in Medellín, Colombia — focused on modern web development, accessible interfaces, and clean, maintainable code.",
      },
      {
        label: "Software Engineering",
        meta: "2026 – PRESENT",
        headline: "Politécnico Grancolombiano",
        detail:
          "Software Engineering studies since 2026 — deepening systems fundamentals, software architecture, and full-stack development.",
      },
    ],
    skillsStory:
      "Frontend-focused web developer working with React, Next.js, Astro, TypeScript, and Tailwind CSS, with backend experience in PostgreSQL, Supabase, and C#, plus n8n workflow automation.",
    skillsEntries: [
      {
        label: "Frontend & UI",
        meta: "FRONTEND",
        headline: "HTML • CSS • JavaScript • TypeScript",
        detail:
          "Responsive, accessible interfaces with React, Next.js, Astro, and Tailwind CSS.",
      },
      {
        label: "Backend & Data",
        meta: "BACKEND",
        headline: "PostgreSQL • Supabase • C#",
        detail:
          "Relational data modeling, authentication, storage, and basic object-oriented programming.",
      },
      {
        label: "Workflow & Tools",
        meta: "TOOLS",
        headline: "Git & GitHub • n8n",
        detail:
          "Version control, collaborative development workflows, and n8n automation pipelines.",
      },
    ],
    projectsStory:
      "Built websites for local businesses and personal web applications — from café and consulting sites to a task management app.",
    projectEntries: [
      {
        label: "Raíces",
        meta: "2026 • IN PROGRESS",
        headline: "Café Website — Marinilla, Antioquia",
        detail:
          "Website for a café located in Marinilla, Antioquia, Colombia. Built with Astro, Tailwind CSS, and TypeScript.",
      },
      {
        label: "To-Do App",
        meta: "2026 • COMPLETED",
        headline: "Task Management App",
        detail:
          "A simple To-Do application for managing daily tasks with a dark mode toggle. Built with React and TypeScript.",
      },
      {
        label: "5 Direcciones",
        meta: "2026 • COMPLETED",
        headline: "Business Consulting Website — Medellín",
        detail:
          "Website for a business consulting firm located in Medellín, Colombia. Built with Astro, Tailwind CSS, and TypeScript.",
      },
      {
        label: "Estilo Gráfico",
        meta: "2026 • COMPLETED",
        headline: "Graphic Design Company Website — Medellín",
        detail:
          "A website for a graphic design company located in Medellín, Colombia. Built with Astro, Tailwind CSS, and TypeScript.",
      },
    ],
    languagesStory:
      "Native Spanish speaker with upper-intermediate English (B2) for technical reading, writing, and communication.",
    languagesEntries: [
      {
        label: "Spanish",
        meta: "NATIVE",
        headline: "Native Proficiency",
        detail: "Native language for everyday and professional communication.",
      },
      {
        label: "English",
        meta: "B2",
        headline: "Upper-Intermediate (B2)",
        detail:
          "Able to read technical documentation, write clear messages, and communicate in professional settings.",
      },
    ],
  },
  projects: [
    {
      id: "raices",
      code: "01",
      title: "Raíces",
      category: "client",
      year: "2026",
      status: "IN PROGRESS",
      summary: "Website for a café located in Marinilla, Antioquia, Colombia.",
      role: "DESIGN & FRONT-END",
      tags: ["Astro", "Tailwind CSS", "TypeScript"],
      liveUrl: "https://raices-cafe.vercel.app/",
    },
    {
      id: "to-do-app",
      code: "02",
      title: "To-Do App",
      category: "personal",
      year: "2026",
      status: "COMPLETED",
      summary:
        "A simple To-Do application for managing daily tasks with a dark mode toggle.",
      role: "DESIGN & FRONT-END",
      tags: ["React", "TypeScript"],
      liveUrl: "https://to-do-two-wheat.vercel.app/",
      repoUrl: "https://github.com/Alej0510/To-Do",
    },
    {
      id: "5-direcciones",
      code: "03",
      title: "5 Direcciones",
      category: "client",
      year: "2026",
      status: "COMPLETED",
      summary:
        "Website for a business consulting firm located in Medellín, Colombia.",
      role: "DESIGN & FRONT-END",
      tags: ["Astro", "Tailwind CSS", "TypeScript"],
      liveUrl: "https://www.5direcciones.com.co/",
    },
    {
      id: "estilo-grafico",
      code: "04",
      title: "Estilo Gráfico",
      category: "client",
      year: "2026",
      status: "COMPLETED",
      summary:
        "A website for a graphic design company located in Medellín, Colombia.",
      role: "DESIGN & FRONT-END",
      tags: ["Astro", "Tailwind CSS", "TypeScript"],
      liveUrl: "https://www.estilografico.co/",
    },
    {
      id: "palletcol",
      code: "05",
      title: "PALLETCOL",
      category: "client",
      year: "2026",
      status: "COMPLETED",
      summary:
        "Multi-page website for a Colombian pallet and cable reel manufacturer.",
      role: "DESIGN & FRONT-END",
      tags: ["Astro", "Tailwind CSS"],
      liveUrl: "https://palletcol.com/",
    },
    {
      id: "voxty-labs",
      code: "06",
      title: "Voxty Labs",
      category: "client",
      year: "2026",
      status: "COMPLETED",
      summary: "Bilingual marketing site for a software development studio.",
      role: "DESIGN & FRONT-END",
      tags: ["Astro", "Tailwind CSS", "Resend"],
      liveUrl: "https://voxtylabs.com/",
    },
  ],
  socials: {
    email: "alejandrocm1406@gmail.com",
    githubHandle: "@Alej0510",
    githubUrl: "https://github.com/Alej0510",
    githubShortUrl: "github.com/Alej0510",
    linkedinHandle: "in/alejandro-cardona-248292393",
    linkedinUrl: "https://www.linkedin.com/in/alejandro-cardona-248292393",
    linkedinShortUrl: "in/alejandro-cardona",
    phoneDisplay: "+57 320 7710042",
    phoneTel: "+573207710042",
    phoneShortUrl: "+57 320 7710042",
  },
};

// Astro only exposes PUBLIC_-prefixed env vars (old Vite build used VITE_USE_DUMMY)
const useDummy = import.meta.env.PUBLIC_USE_DUMMY === "true";
const localModules = useDummy
  ? {}
  : import.meta.glob("./profile.local.js", { eager: true });
const localOverrides = localModules["./profile.local.js"]?.default || {};

function deepMerge(base, override) {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return override !== undefined ? override : base;
  }
  const out = { ...base };
  for (const key of Object.keys(override)) {
    if (
      override[key] &&
      typeof override[key] === "object" &&
      !Array.isArray(override[key]) &&
      base[key] &&
      typeof base[key] === "object" &&
      !Array.isArray(base[key])
    ) {
      out[key] = deepMerge(base[key], override[key]);
    } else if (override[key] !== undefined) {
      out[key] = override[key];
    }
  }
  return out;
}

export default deepMerge(DEFAULT_PROFILE, localOverrides);
