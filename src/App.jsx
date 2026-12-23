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
import MorphTransition, {
  MORPH_TIMING,
} from "./components/MorphTransition";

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
  const [morph, setMorph] = useState(null);
  const [accents, setAccents] = useState(() => ({
    creative: getStoredAccent("creative"),
    software: getStoredAccent("software"),
  }));

  const expandHistoryModeRef = useRef("push");

  // Always-fresh values for timers and history listeners.
  const routeRef = useRef(route);
  const gatePhaseRef = useRef(gatePhase);
  const targetRef = useRef(transitionTarget);
  const activeSectionRef = useRef(activeSection);
  const morphRef = useRef(false);
  const morphDataRef = useRef(null);
  const morphAnimationsRef = useRef([]);
  routeRef.current = route;
  gatePhaseRef.current = gatePhase;
  targetRef.current = transitionTarget;
  activeSectionRef.current = activeSection;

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
      if (morphRef.current) return;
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

  // ---- Section morph transition (navbar clicks only) -------------------

  const cancelMorphAnimations = useCallback(() => {
    morphAnimationsRef.current.forEach(({ animation }) => {
      try {
        animation.cancel();
      } catch {
        // Animation already removed.
      }
    });
    morphAnimationsRef.current = [];
  }, []);

  const cancelMorph = useCallback(() => {
    cancelMorphAnimations();
    morphRef.current = false;
    morphDataRef.current = null;
    setMorph(null);
  }, [cancelMorphAnimations]);

  const runSectionExit = useCallback((element, direction) => {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const transformOrigin = `${window.innerWidth / 2 - rect.left}px ${
      window.innerHeight / 2 - rect.top
    }px`;
    const lift = direction === "down" ? "-34px" : "34px";
    const tilt = direction === "down" ? "-3deg" : "3deg";

    const animation = element.animate(
      [
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
          filter: "blur(0px)",
          transformOrigin,
        },
        {
          opacity: 0.15,
          transform: `translate3d(0, ${lift}, 0) scale(0.93) rotate(${tilt})`,
          filter: "blur(7px)",
          transformOrigin,
        },
      ],
      {
        duration: MORPH_TIMING.gather,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      }
    );

    morphAnimationsRef.current.push({ animation });
  }, []);

  const runSectionEnter = useCallback((element, direction) => {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const transformOrigin = `${window.innerWidth / 2 - rect.left}px ${
      window.innerHeight / 2 - rect.top
    }px`;
    const startY = direction === "down" ? "42px" : "-42px";

    const animation = element.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(0, ${startY}, 0) scale(1.035)`,
          filter: "blur(6px)",
          clipPath: "inset(5% 4% 5% 4% round 44px)",
          transformOrigin,
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
          filter: "blur(0px)",
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          transformOrigin,
        },
      ],
      {
        duration: 700,
        delay: 60,
        easing: "cubic-bezier(0.19, 1, 0.22, 1)",
        fill: "both",
      }
    );

    morphAnimationsRef.current.push({ animation });
  }, []);

  const handleMorphSwap = useCallback(() => {
    const data = morphDataRef.current;
    if (!data) return;

    const target = document.getElementById(data.to);
    if (target) {
      // Use the position captured before the exit animation so clicking the
      // section you are already scrolled inside still lands on its exact top.
      window.scrollTo({ top: data.targetTop, left: 0, behavior: "instant" });
    }

    // The old section is now out of view, so drop its recede animation
    // before the target takes over.
    cancelMorphAnimations();

    setActiveSection(data.to);
    window.history.replaceState(
      window.history.state,
      "",
      `${data.basePath}#${data.to}`
    );

    if (target) runSectionEnter(target, data.direction);
  }, [cancelMorphAnimations, runSectionEnter]);

  const handleMorphDone = useCallback(() => {
    cancelMorphAnimations();
    morphRef.current = false;
    morphDataRef.current = null;
    setMorph(null);
  }, [cancelMorphAnimations]);

  useEffect(() => {
    if (!morph) return undefined;

    const scrollKeys = new Set([
      " ",
      "PageDown",
      "PageUp",
      "ArrowDown",
      "ArrowUp",
      "Home",
      "End",
    ]);
    const preventWheel = (event) => event.preventDefault();
    const preventTouch = (event) => event.preventDefault();
    const preventKeys = (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (scrollKeys.has(event.key)) event.preventDefault();
    };

    window.addEventListener("wheel", preventWheel, { passive: false });
    window.addEventListener("touchmove", preventTouch, { passive: false });
    window.addEventListener("keydown", preventKeys);

    return () => {
      window.removeEventListener("wheel", preventWheel);
      window.removeEventListener("touchmove", preventTouch);
      window.removeEventListener("keydown", preventKeys);
    };
  }, [morph]);

  const navigate = useCallback(
    (sectionId, options = {}) => {
      const section = document.getElementById(sectionId);
      if (!section) return;
      if (morphRef.current) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const basePath = pathForRoute(routeRef.current);

      if (
        options?.source === "nav" &&
        !reduceMotion &&
        routeRef.current !== "gate"
      ) {
        const from = activeSectionRef.current;
        const fromElement = document.getElementById(from);
        const currentTop = window.scrollY;
        const fromTop = fromElement
          ? fromElement.getBoundingClientRect().top + currentTop
          : currentTop;
        const targetTop = section.getBoundingClientRect().top + currentTop;
        const rect = options.rect;

        const data = {
          token: `${Date.now()}-${Math.random()}`,
          from,
          to: sectionId,
          direction: targetTop >= fromTop ? "down" : "up",
          targetTop,
          branch: routeRef.current,
          basePath,
          origin:
            rect && rect.width > 0
              ? rect
              : {
                  left: window.innerWidth / 2 - 60,
                  top: 24,
                  width: 120,
                  height: 40,
                },
        };

        cancelMorphAnimations();
        morphRef.current = true;
        morphDataRef.current = data;
        runSectionExit(fromElement, data.direction);
        setMorph(data);
        return;
      }

      setActiveSection(sectionId);
      section.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(
        window.history.state,
        "",
        `${basePath}#${sectionId}`
      );
    },
    [cancelMorphAnimations, runSectionExit]
  );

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

    cancelMorph();
    window.history.pushState({ stoicethRoute: "gate" }, "", "/");
    setTransitionTarget(null);
    setGatePhase("entering");
  }, [cancelMorph]);

  // Browser back / forward support.
  useEffect(() => {
    const onPopState = () => {
      if (morphRef.current) cancelMorph();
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
  }, [applyRoute, cancelMorph]);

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
            branchKey="creative"
            accentColor={accents.creative}
            onAccentChange={handleAccentChange}
            activeSection={activeSection}
            onNavigate={navigate}
            onSwitchPath={handleSwitchPath}
            branchLabel="Creative"
            isMorphing={Boolean(morph)}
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
            branchKey="software"
            accentColor={accents.software}
            onAccentChange={handleAccentChange}
            activeSection={activeSection}
            onNavigate={navigate}
            onSwitchPath={handleSwitchPath}
            branchLabel="Software"
            isMorphing={Boolean(morph)}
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

        {morph && (
          <MorphTransition
            key={morph.token}
            morph={morph}
            branchLabel={
              morph.branch === "creative" ? "Creative Works" : "Software Dev"
            }
            onSwap={handleMorphSwap}
            onDone={handleMorphDone}
          />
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
