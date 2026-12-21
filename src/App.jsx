import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { ACCENTS, ACCENT_STORAGE_KEY, DEFAULT_ACCENT, getStoredAccent } from "./theme";
import { NAV_SECTIONS } from "./data/portfolio";
import Intro from "./components/Intro";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import Atmosphere from "./components/Atmosphere";
import AccentPicker from "./components/AccentPicker";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Works from "./components/Works";
import Contact from "./components/Contact";

const INTRO_SESSION_KEY = "stoicethIntroSeenV2";

function shouldShowIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function App() {
  const [accentColor, setAccentColor] = useState(getStoredAccent);
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const [introDone, setIntroDone] = useState(() => !shouldShowIntro());
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, accentColor);
    } catch {
      // Ignore storage errors (private mode, etc.)
    }
  }, [accentColor]);

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "home";
      const scrollPosition = window.scrollY + 220;

      NAV_SECTIONS.forEach((section) => {
        const element = document.getElementById(section);
        if (!element) return;

        const offsetTop = element.offsetTop;
        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + element.offsetHeight
        ) {
          currentSection = section;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
    };
  }, []);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
    setIntroDone(true);
  }, []);

  const navigate = useCallback((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    setActiveSection(sectionId);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${sectionId}`);
  }, []);

  const accent = ACCENTS[accentColor] ?? ACCENTS[DEFAULT_ACCENT];

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          "--accent-rgb": accent.rgb,
          "--accent-strong-rgb": accent.strongRgb,
        }}
        className="relative min-h-screen overflow-x-hidden scroll-smooth bg-black text-white transition-colors duration-500"
      >
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-full focus:bg-accent-strong focus:px-5 focus:py-3 focus:font-bold focus:text-white"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Atmosphere />

        <AnimatePresence>
          {showIntro && <Intro key="intro" onFinish={finishIntro} />}
        </AnimatePresence>

        <AccentPicker accentColor={accentColor} onChange={setAccentColor} />
        <Navbar activeSection={activeSection} onNavigate={navigate} />

        <main>
          <Hero ready={introDone} onNavigate={navigate} />
          <About onNavigate={navigate} />
          <Services />
          <Works />
          <Contact />
        </main>

        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
