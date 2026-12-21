import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { ACCENTS, DEFAULT_ACCENTS, getStoredAccent, storeAccent } from "./theme";
import { NAV_SECTIONS } from "./data/portfolio";
import { SOFTWARE_CONTACT_DETAILS } from "./data/software";
import Intro from "./components/Intro";
import Gate from "./components/Gate";
import BranchChrome from "./components/BranchChrome";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Works from "./components/Works";
import Contact, { SOFTWARE_SOCIALS } from "./components/Contact";
import SoftwareHero from "./components/SoftwareHero";
import SoftwareAbout from "./components/SoftwareAbout";
import SoftwareServices from "./components/SoftwareServices";
import SoftwareProjects from "./components/SoftwareProjects";

const INTRO_SESSION_KEY = "stoicethIntroSeenV2";
const SITE_URL = "https://stoiceth-portfolio-v2.vercel.app";

const ROUTE_META = {
  gate: {
    path: "/",
    title: "Stoiceth | Software Developer & Creative",
    description:
      "Portfolio of Zeth Laurence Manalo (Stoiceth) — choose your path: software development, or creative works in video editing, motion graphics, and pubmats.",
  },
  creative: {
    path: "/creative",
    title: "Creative Works | Stoiceth — Video Editor & Visual Storyteller",
    description:
      "Explore Stoiceth's creative portfolio: cinematic video editing, motion graphics, and publication materials that tell stories that stick.",
  },
  software: {
    path: "/software",
    title: "Software Development | Stoiceth",
    description:
      "Explore Stoiceth's software portfolio: modern web applications, 2D games, desktop and console apps, and practical tools built with React, Python, Java, C#, C++, and Supabase.",
  },
};

function routeFromPathname(pathname) {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  if (path === "/software") return "software";
  if (path === "/creative") return "creative";
  return "gate";
}

function pathForRoute(route) {
  return route === "gate" ? "/" : `/${route}`;
}

function shouldShowIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

function updateMeta(routeKey) {
  const meta = ROUTE_META[routeKey] ?? ROUTE_META.gate;
  const fullUrl = `${SITE_URL}${meta.path}`;

  document.title = meta.title;

  const setMetaContent = (selector, content) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("content", content);
  };

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", fullUrl);

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:url"]', fullUrl);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
}

export default function App() {
  const [initialRoute] = useState(() =>
    routeFromPathname(window.location.pathname)
  );
  const [route, setRoute] = useState(initialRoute);
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const [introDone, setIntroDone] = useState(() => !showIntro);
  const [gatePhase, setGatePhase] = useState(() =>
    initialRoute === "gate" && !showIntro ? "entering" : "hidden"
  );
  const [transitionTarget, setTransitionTarget] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [accents, setAccents] = useState(() => ({
    creative: getStoredAccent("creative"),
    software: getStoredAccent("software"),
  }));

  const expandHistoryModeRef = useRef("push");

  // Always-fresh values for timers and history listeners.
  const routeRef = useRef(route);
  const gatePhaseRef = useRef(gatePhase);
  const targetRef = useRef(transitionTarget);
  routeRef.current = route;
  gatePhaseRef.current = gatePhase;
  targetRef.current = transitionTarget;

  const applyRoute = useCallback((nextRoute, historyMode = "none") => {
    if (historyMode === "push") {
      window.history.pushState(
        { stoicethRoute: nextRoute },
        "",
        pathForRoute(nextRoute)
      );
    } else if (historyMode === "replace") {
      window.history.replaceState(
        { stoicethRoute: nextRoute },
        "",
        pathForRoute(nextRoute)
      );
    }

    setRoute(nextRoute);
    setActiveSection("home");
    window.scrollTo(0, 0);
  }, []);

  // Keep document metadata in sync with the active path.
  useEffect(() => {
    updateMeta(route);
  }, [route]);

  // Reveal the gate once the intro is done (or immediately when there is no intro).
  useEffect(() => {
    if (introDone && route === "gate" && gatePhase === "hidden") {
      setGatePhase("entering");
    }
  }, [introDone, route, gatePhase]);

  // Scrollspy for the active branch.
  useEffect(() => {
    if (route === "gate") return undefined;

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
  }, [route]);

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
    const basePath = pathForRoute(routeRef.current);
    window.history.replaceState(
      window.history.state,
      "",
      `${basePath}#${sectionId}`
    );
  }, []);

  const handleAccentChange = useCallback(
    (accentKey) => {
      const activeRoute = routeRef.current;
      if (activeRoute === "gate") return;

      setAccents((previous) => ({ ...previous, [activeRoute]: accentKey }));
      storeAccent(activeRoute, accentKey);
    },
    []
  );

  // ---- Gate <-> branch transitions -------------------------------------

  const handleSelectPath = useCallback((key) => {
    expandHistoryModeRef.current = "push";
    setTransitionTarget(key);
    setGatePhase("expanding");
  }, []);

  const handleGateEnterComplete = useCallback(() => {
    // If the gate slid in over a branch, keep the branch visible underneath
    // until the panels have fully covered the screen.
    if (routeRef.current !== "gate") {
      applyRoute("gate", "none");
    }
    setGatePhase("open");
  }, [applyRoute]);

  const handleExpandComplete = useCallback(() => {
    const target = targetRef.current;
    if (!target) {
      setGatePhase("open");
      return;
    }

    applyRoute(target, expandHistoryModeRef.current);
    setGatePhase("fading");
  }, [applyRoute]);

  const handleFadeComplete = useCallback(() => {
    setTransitionTarget(null);
    setGatePhase("hidden");
  }, []);

  const handleSwitchPath = useCallback(() => {
    const phase = gatePhaseRef.current;
    if (phase === "expanding" || phase === "fading") return;

    window.history.pushState({ stoicethRoute: "gate" }, "", "/");
    setTransitionTarget(null);
    setGatePhase("entering");
  }, []);

  // Browser back / forward support.
  useEffect(() => {
    const onPopState = () => {
      const nextRoute = routeFromPathname(window.location.pathname);
      const currentRoute = routeRef.current;
      const phase = gatePhaseRef.current;

      if (phase === "expanding") return;

      if (phase === "fading") {
        setGatePhase("hidden");
        setTransitionTarget(null);
        if (nextRoute === currentRoute) return;
        if (nextRoute === "gate") {
          setGatePhase("entering");
          return;
        }
        applyRoute(nextRoute, "none");
        return;
      }

      // A return-to-gate slide-in was already playing over a branch.
      if (phase === "entering" && currentRoute !== "gate") {
        if (nextRoute === "gate") return;
        setGatePhase("hidden");
        setTransitionTarget(null);
        if (nextRoute !== currentRoute) applyRoute(nextRoute, "none");
        return;
      }

      if (nextRoute === currentRoute) return;

      if (nextRoute === "gate") {
        setTransitionTarget(null);
        setGatePhase("entering");
        return;
      }

      if (currentRoute === "gate") {
        expandHistoryModeRef.current = "none";
        setTransitionTarget(nextRoute);
        setGatePhase("expanding");
        return;
      }

      applyRoute(nextRoute, "none");
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [applyRoute]);

  const accentPath =
    route === "gate" ? transitionTarget ?? "creative" : route;
  const accentKey =
    accents[accentPath] ?? DEFAULT_ACCENTS[accentPath] ?? "red";
  const accent = ACCENTS[accentKey] ?? ACCENTS.red;
  const gateMounted = gatePhase !== "hidden";

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          "--accent-rgb": accent.rgb,
          "--accent-strong-rgb": accent.strongRgb,
        }}
        className="relative min-h-screen overflow-x-hidden scroll-smooth bg-black text-white transition-colors duration-500"
      >
        <AnimatePresence>
          {showIntro && <Intro key="intro" onFinish={finishIntro} />}
        </AnimatePresence>

        {route === "creative" && (
          <BranchChrome
            accentColor={accents.creative}
            onAccentChange={handleAccentChange}
            activeSection={activeSection}
            onNavigate={navigate}
            onSwitchPath={handleSwitchPath}
            branchLabel="Creative"
          >
            <Hero ready={introDone} onNavigate={navigate} />
            <About onNavigate={navigate} />
            <Services />
            <Works />
            <Contact />
          </BranchChrome>
        )}

        {route === "software" && (
          <BranchChrome
            accentColor={accents.software}
            onAccentChange={handleAccentChange}
            activeSection={activeSection}
            onNavigate={navigate}
            onSwitchPath={handleSwitchPath}
            branchLabel="Software"
          >
            <SoftwareHero ready={introDone} onNavigate={navigate} />
            <SoftwareAbout onNavigate={navigate} />
            <SoftwareServices />
            <SoftwareProjects />
            <Contact
              heading={
                <>
                  Let&apos;s Build <br />
                  Something Useful.
                </>
              }
              description="Have an app idea, a game concept, or a workflow that needs automating? Tell me what you're building and I'll help you figure out the right way to make it work."
              accentLine="Clean code. Clear interfaces. Real results."
              note="Open for software projects, collaborations, and development opportunities."
              tagline="Web Applications • Games • Tools"
              details={SOFTWARE_CONTACT_DETAILS}
              socials={SOFTWARE_SOCIALS}
              subjectPrefix="[Software] Project Inquiry"
              pathLabel="software"
              messagePlaceholder="Tell me about your project, stack, or idea..."
            />
          </BranchChrome>
        )}

        {gateMounted && (
          <Gate
            phase={gatePhase}
            target={transitionTarget}
            onSelect={handleSelectPath}
            onEnterComplete={handleGateEnterComplete}
            onExpandComplete={handleExpandComplete}
            onFadeComplete={handleFadeComplete}
          />
        )}
      </div>
    </MotionConfig>
  );
}
