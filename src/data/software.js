import { FaJava } from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiSharp,
  SiDotnet,
  SiTailwindcss,
  SiVite,
  SiSupabase,
  SiSqlite,
  SiGithub,
} from "react-icons/si";

export const SOFTWARE_STATS = [
  ["BSCpE", "Computer Engineering"],
  ["5", "Projects Built"],
  ["C#", "OOP & WinForms"],
  ["C++", "OOP & Console Apps"],
  ["Java", "Data Structures"],
  ["Python", "Data Structures & Games"],
  ["React", "Web Applications"],
  ["SQLite", "Persistent Data"],
];

export const SOFTWARE_SERVICES = [
  {
    number: "01",
    title: "Web Applications",
    desc: "Modern, responsive interfaces backed by real data — built with React, Vite, Tailwind CSS, and Supabase.",
    points: [
      "Single-page apps & PWAs",
      "Cloud sync & authentication",
      "Component-driven interfaces",
    ],
  },
  {
    number: "02",
    title: "Games & Interactive",
    desc: "Playable 2D experiences and simulations where logic, physics, and algorithms come together.",
    points: [
      "Python & pygame-ce",
      "Pathfinding & game AI",
      "Level editors & custom tools",
    ],
  },
  {
    number: "03",
    title: "Tools & Automation",
    desc: "Practical desktop apps, console programs, scripts, data structures, and database-backed utilities that solve real problems cleanly.",
    points: [
      "C# & Windows Forms desktop apps",
      "C++ console applications",
      "OOP in C# & C++ · DSA in Java & Python",
      "Data structures from scratch",
      "SQLite data modeling",
    ],
  },
];

export const SOFTWARE_STACK = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", icon: SiPython, color: "#4B8BBE" },
  { name: "Java", icon: FaJava, color: "#F89820" },
  { name: "C++", icon: SiCplusplus, color: "#659AD2" },
  { name: "C#", icon: SiSharp, color: "#A179DC" },
  { name: ".NET", icon: SiDotnet, color: "#8B93FF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Vite", icon: SiVite, color: "#A78BFA" },
  { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
  { name: "SQLite", icon: SiSqlite, color: "#8FB8D8" },
  { name: "GitHub", icon: SiGithub, color: "#E4E4E7" },
];

export const SOFTWARE_PROJECTS = [
  {
    id: "my-peace",
    number: "01",
    title: "My Peace",
    label: "Productivity PWA",
    cardDesc:
      "A calm personal workspace for tasks, notes, focus, and study — with a pixel companion named Stoiz keeping watch.",
    image: "/software/my-peace.jpg",
    tags: ["React 19", "Supabase", "PWA"],
    stack: ["React 19", "Vite", "Tailwind CSS v4", "Supabase", "PWA"],
    overview:
      "My Peace is a personal productivity progressive web app that brings tasks, notes, motivation, focus sessions, study tools, alarms, and insights into one calm workspace. It is designed to feel less like a rigid to-do list and more like a quiet daily companion.",
    features: [
      "Task management with calendar, week timeline, reminders, and trash recovery",
      "Notes board, daily notes, journal, and a study hub with flashcards and study plans",
      "Focus timer, alarm clock, and analytics for focus sessions and habits",
      "AI agenda assistant and cloud sync powered by Supabase",
      "Installable PWA shell with local persistence, sound settings, and profile controls",
    ],
    highlights: [
      ["8", "Workspace views"],
      ["Cloud", "Supabase sync"],
      ["PWA", "Installable app"],
      ["Stoiz", "Pixel companion"],
    ],
    note: "Open source · Live on Vercel",
    link: {
      label: "View on GitHub",
      url: "https://github.com/Stoiceth/my-peace",
    },
  },
  {
    id: "devils-door",
    number: "02",
    title: "Devil's Door",
    label: "2D Rage Platformer",
    cardDesc:
      "A trap-filled 2D platformer powered by hand-written data structures, BFS pathfinding, and a persistent SQLite backend.",
    image: "/software/devils-door.jpg",
    tags: ["Python", "pygame-ce", "SQLite"],
    stack: ["Python", "pygame-ce", "SQLite", "unittest"],
    overview:
      "Devil's Door is a 2D rage-platformer built with Python and pygame-ce. The player crosses trap-filled stages to reach the exit door while a physics-aware demon hunts them — with ten story levels, custom level building, leaderboards, and a death heatmap.",
    features: [
      "Ten story levels with unlock progression and three difficulties of traps",
      "In-game level editor that proves a level is beatable with BFS before saving",
      "Hand-written Stack, Linked Queue, Hash Table, Merge Sort, and BFS — no library shortcuts",
      "SQLite persistence for players, levels, traps, runs, and every death position",
      "45 automated tests covering the DSA modules, database layer, solver, traps, and demon",
    ],
    highlights: [
      ["10", "Story levels"],
      ["5", "Hand-written structures"],
      ["45", "Automated tests"],
      ["O(V+E)", "BFS pathfinding"],
    ],
    note: "Open source · CPE 201 — Data Structures & Algorithms",
    link: {
      label: "View on GitHub",
      url: "https://github.com/Stoiceth/devils-door",
    },
  },
  {
    id: "jz-coffee-co",
    number: "03",
    title: "JZ Coffee Co",
    label: "Café Ordering App",
    cardDesc:
      "A pink-themed coffee shop ordering app built with C# and Windows Forms — browse the menu, manage a cart, and check out via cash or GCash.",
    image: "/software/jz-coffee-co.jpg",
    tags: ["C#", "WinForms", ".NET"],
    stack: ["C#", "Windows Forms", ".NET Framework 4.7.2", "GDI+", "Desktop UI"],
    overview:
      "JZ Coffee Co is a desktop café ordering app built with C# and Windows Forms on .NET Framework 4.7.2. Customers browse a categorized menu of drinks and pastries, build an order in a live cart, pay via Cash or GCash, and get an itemized receipt — all inside a custom pink storefront interface.",
    features: [
      "Three menu categories — Coffee, Non-Coffee, and Pastries — with 17 items rendered as dynamic product cards",
      "Cart with quantity controls, item removal, and live totals in Philippine pesos",
      "Checkout flow with Cash or GCash payment, on-screen QR display, and delivery location validation",
      "Itemized receipt summary generated on order confirmation, then the cart resets for the next customer",
      "Custom pink WinForms theme with GDI+ rounded buttons, hover states, featured items, and multi-form navigation",
    ],
    highlights: [
      ["17", "Menu items"],
      ["3", "Categories"],
      ["2", "Payment options"],
      ["6", "WinForms screens"],
    ],
    note: "Open source · C# WinForms desktop app",
    link: {
      label: "View on GitHub",
      url: "https://github.com/Stoiceth/coffee-ordering-system",
    },
  },
  {
    id: "concrete-estimator",
    number: "04",
    title: "Concrete Estimator",
    label: "C++ Console App",
    cardDesc:
      "A C++ console program for CPE 102C that estimates concrete volume and total cost for slabs and cylindrical columns, then prints a formatted report.",
    image: "/software/concrete-estimator.jpg",
    tags: ["C++", "Console", "CPE 102C"],
    stack: ["C++", "iostream", "iomanip", "cmath", "Procedural Programming", "Arrays"],
    overview:
      "Concrete Estimator is a C++ console application built for CPE 102C – Programming Logic and Design. For a named construction project, the user sets the concrete cost per cubic meter and enters up to 100 structures — rectangular slabs or cylindrical columns. The program computes each volume, stores it in an array, sums the material, and prints an itemized final report with total volume and total cost in pesos.",
    features: [
      "Accepts a custom project name (defaults to “Untitled Project”) and concrete cost per cubic meter in pesos",
      "Calculates rectangular slabs as Length × Width × Height and cylindrical columns as πr²h",
      "Stores each structure's volume in a fixed-size array, capped at 100 entries per run",
      "Handles invalid structure types by setting that volume to 0 m³ with a notice instead of crashing",
      "Prints an itemized final report with each structure's volume, total volume, and total cost — formatted to two decimals with setw alignment",
    ],
    highlights: [
      ["100", "Structures per run"],
      ["2", "Shape types"],
      ["2", "Decimal places"],
      ["0", "External libraries"],
    ],
    note: "CPE 102C — Programming Logic & Design · Course project",
    link: null,
    downloads: [
      {
        label: "Download Docs",
        file: "/software/concrete-estimator-proposal.docx",
        filename: "Concrete-Estimator-Proposal.docx",
        extension: ".docx",
      },
      {
        label: "Download Source",
        file: "/software/concrete-estimator.cpp",
        filename: "concrete-estimator.cpp",
        extension: ".cpp",
      },
    ],
  },
  {
    id: "portfolio-v2",
    number: "05",
    title: "Stoiceth Portfolio V2",
    label: "Dual-path Portfolio",
    cardDesc:
      "This very site — a split-path portfolio for software and creative work with cinematic transitions and themeable accents.",
    image: "/software/portfolio-v2.jpg",
    tags: ["React 19", "Framer Motion", "Vercel"],
    stack: ["React 19", "Vite", "Tailwind CSS v4", "Framer Motion", "Vercel"],
    overview:
      "A dual-discipline portfolio that opens with a split-screen path selector, then transitions into a dedicated Software Dev or Creative experience. Every piece — from routing to motion — was designed and built from scratch with performance and accessibility in mind.",
    features: [
      "Split-screen path chooser with animated expanding-panel transitions",
      "Separate Software Dev and Creative experiences sharing one contact hub",
      "Runtime accent palettes driven by CSS variables",
      "Lazy-loaded, compressed video previews and optimized WebP images",
      "Reduced-motion support, focus management, semantic dialogs, and SEO metadata",
    ],
    highlights: [
      ["2", "Portfolio paths"],
      ["100", "Lighthouse SEO & a11y"],
      ["10 MB", "Compressed media"],
      ["CSS vars", "Runtime accent theming"],
    ],
    note: "Open source · Live on Vercel",
    link: {
      label: "View on GitHub",
      url: "https://github.com/Stoiceth/stoiceth-portfolio-v2",
    },
  },
];

export const SOFTWARE_PROFILE_ROWS = [
  ["Role", "Software Developer"],
  ["Education", "BS Computer Engineering"],
  ["Focus", "Web Apps · Games · Tools"],
  ["Based in", "Philippines"],
];

export const SOFTWARE_CONTACT_DETAILS = [
  ["Email", "zethlaurencemanalo@gmail.com"],
  ["Availability", "Open for Software Projects"],
  ["Response", "Usually Within 24 Hours"],
  ["Focus", "Web Apps · Games · Tools"],
];
