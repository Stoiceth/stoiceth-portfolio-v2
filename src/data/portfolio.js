export const NAV_SECTIONS = ["home", "about", "services", "works", "contact"];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "works", label: "Works" },
];

export const STATS = [
  ["2020", "Started Editing"],
  ["6+", "Years Experience"],
  ["BSCpE", "Computer Engineering"],
  ["CETSO", "Creative Committee"],
  ["PAGLAHUTAY", "Director & Editor"],
  ["PH", "Freelance Based"],
];

export const SERVICES = [
  {
    number: "01",
    title: "Storytelling",
    desc: "Turning raw footage into emotional visual experiences through structure, rhythm, and intentional pacing.",
    points: ["Narrative structure", "Emotional pacing", "Cinematic rhythm"],
  },
  {
    number: "02",
    title: "Video Editing",
    desc: "From cinematic films to social media content, I craft clean, engaging, and story-driven edits that keep viewers watching and deliver your message with impact.",
    points: [
      "Long-form & short-form editing",
      "Cinematic pacing & transitions",
      "Color grading & audio refinement",
    ],
  },
  {
    number: "03",
    title: "Motion Graphics",
    desc: "Subtle animated elements that add clarity, movement, and visual identity to every video.",
    points: ["Animated titles", "Typography", "Transitions"],
  },
];

export const TOOLS = [
  ["DaVinci Resolve", "/logos/davinci resolve.jpg"],
  ["CapCut", "/logos/capcut.webp"],
  ["After Effects", "/logos/after effect.jpg"],
  ["Alight Motion", "/logos/alight motion.jpg"],
];

export const FEATURED_WORKS = [
  {
    type: "collection",
    title: "Films, Stories & Long-form Edits",
    label: "Long-form Collection",
    desc: "Cinematic projects including films, documentaries, events, and story-driven edits built to last.",
    image: "/works/W1.jpg",
    link: "https://drive.google.com/drive/folders/1QILnebgXc3eU4qGKyZbBK7QOr_oGSzYz?usp=drive_link",
    tags: ["Storytelling", "Long-form", "Cinematic"],
  },
  {
    type: "modal",
    id: "short-form",
    title: "Short-form Editing",
    label: "Short-form Focus",
    desc: "Reels, TikTok edits, YouTube Shorts, promos, and vertical assets tuned for ultra-fast engagement.",
    image: "/works/W3.jpg",
    tags: ["Reels", "TikTok", "Shorts"],
  },
  {
    type: "modal",
    id: "motion",
    title: "Motion Graphics",
    label: "Motion Graphics",
    desc: "Animated titles, typography, transitions, and spatial visual assets that command raw visual retention.",
    image: "/works/W2.jpg",
    tags: ["Typography", "Animation", "Transitions"],
  },
];

// Single source of truth for both the quick-link previews and the project modal.
// Every entry inside a category uses a unique preview clip.
export const WORK_CATEGORIES = {
  "short-form": {
    label: "Short-form Projects",
    heading: "Short-form Editing.",
    items: [
      {
        number: "01",
        title: "Product Promo Edit",
        type: "TikTok / Reels",
        video: "/previews/V1.mp4",
      },
      {
        number: "02",
        title: "Lifestyle Reel",
        type: "Instagram Reel",
        video: "/previews/V2.mp4",
      },
      {
        number: "03",
        title: "Event Highlights",
        type: "Short-form Edit",
        video: "/previews/V3.mp4",
      },
      {
        number: "04",
        title: "Creator Promo",
        type: "Social Media Edit",
        video: "/previews/V4.mp4",
      },
    ],
  },
  motion: {
    label: "Motion Graphics Projects",
    heading: "Motion Graphics.",
    items: [
      {
        number: "01",
        title: "Kinetic Typography",
        type: "Text Animation",
        video: "/previews/V4.mp4",
      },
      {
        number: "02",
        title: "Logo Reveal",
        type: "Motion Intro",
        video: "/previews/V1.mp4",
      },
      {
        number: "03",
        title: "Title Sequence",
        type: "Film Title Animation",
        video: "/previews/video-projects.mp4",
      },
    ],
  },
};

export const QUICK_LINK_GROUPS = [
  { id: "short-form", title: "Short-form Editing Overview" },
  { id: "motion", title: "Motion Graphics Showcase" },
];

export const CONTACT_DETAILS = [
  ["Email", "zethlaurencemanalo@gmail.com"],
  ["Availability", "Open for Freelance Projects"],
  ["Response", "Usually Within 24 Hours"],
  ["Turnaround", "2–5 Business Days"],
];
