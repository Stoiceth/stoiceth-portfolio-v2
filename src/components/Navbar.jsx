import { useEffect, useState } from "react";
import { FaThLarge } from "react-icons/fa";
import { NAV_LINKS } from "../data/portfolio";

export default function Navbar({
  activeSection,
  onNavigate,
  onSwitchPath,
  branchLabel,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [shineStyle, setShineStyle] = useState({
    left: "-20%",
    duration: 2,
    key: 0,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timeoutId;
    let cancelled = false;

    const scheduleShine = () => {
      const delay = Math.random() * 7000 + 4000; // 4s - 11s
      timeoutId = setTimeout(() => {
        if (cancelled) return;
        setShineStyle((previous) => ({
          left: `${Math.floor(Math.random() * 60) - 20}%`,
          duration: Math.random() * 1.5 + 1.5,
          key: previous.key + 1,
        }));
        scheduleShine();
      }, delay);
    };

    scheduleShine();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const handleNavigate = (sectionId, event) => {
    const rect = event?.currentTarget?.getBoundingClientRect();
    setIsMenuOpen(false);
    onNavigate(sectionId, {
      source: "nav",
      rect: rect
        ? {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          }
        : undefined,
    });
  };

  const handleSwitchPath = () => {
    setIsMenuOpen(false);
    onSwitchPath();
  };

  const navLinkClass = (section) =>
    `relative transition-all duration-300 hover:-translate-y-1 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${
      activeSection === section
        ? "accent-text-glow text-accent after:w-full"
        : "text-gray-300 after:w-0 hover:text-accent"
    }`;

  return (
    <nav className="fixed left-0 top-5 z-50 w-full animate-[navDrop_0.8s_ease-out] px-4 md:px-8">
      <div className="group relative mx-auto flex h-20 max-w-7xl items-center justify-between overflow-hidden rounded-full border border-white/15 bg-black/35 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_35px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-300 hover:border-accent/40 md:px-6">
        <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/15 to-transparent translate-x-[-120%] transition-transform duration-1000 group-hover:translate-x-[120%]"></span>

        <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/10 via-transparent to-transparent"></span>

        <span
          key={shineStyle.key}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-32 animate-[glassMove_var(--duration)_ease-in-out] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-md"
          style={{
            left: shineStyle.left,
            "--duration": `${shineStyle.duration}s`,
          }}
        ></span>

        <button
          type="button"
          onClick={(event) => handleNavigate("home", event)}
          aria-label="Stoiceth — back to top"
          className="relative z-10 flex shrink-0 items-center gap-3 md:gap-4"
        >
          <img
            src="/images/logo.webp"
            alt=""
            width="48"
            height="48"
            className="h-11 w-11 rounded-full border border-accent/30 object-cover shadow-[0_0_20px] shadow-accent/50 transition-all duration-300 hover:scale-105 md:h-12 md:w-12"
          />

          <span className="flex items-center gap-2.5">
            <span className="text-base font-black tracking-[3px] sm:text-lg md:text-xl md:tracking-[4px] xl:tracking-[6px]">
              STOI
              <span className="accent-text-glow text-accent">C</span>
              ETH
            </span>

            {branchLabel && (
              <span className="hidden rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[2px] text-accent xl:inline-block">
                {branchLabel}
              </span>
            )}
          </span>
        </button>

        <div className="relative z-10 hidden gap-5 text-sm uppercase tracking-wider lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={(event) => handleNavigate(link.id, event)}
              className={navLinkClass(link.id)}
              aria-current={activeSection === link.id ? "true" : undefined}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="relative z-10 hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={handleSwitchPath}
            aria-label="Switch path — back to path selector"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-bold uppercase tracking-[2px] text-gray-200 transition-all duration-300 hover:border-accent/50 hover:bg-accent/10 hover:text-white"
          >
            <FaThLarge aria-hidden="true" className="text-[11px]" />
            Switch Path
          </button>

          <button
            type="button"
            onClick={(event) => handleNavigate("contact", event)}
            aria-current={activeSection === "contact" ? "true" : undefined}
            className="relative z-10 rounded-full bg-accent-strong px-6 py-3 font-semibold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90"
          >
            Contact
          </button>
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl transition-all hover:border-accent hover:text-accent lg:hidden"
        >
          {isMenuOpen ? "×" : "☰"}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="mx-auto mt-3 max-w-5xl rounded-3xl border border-white/10 bg-black/95 px-5 py-6 shadow-[0_0_35px_rgba(0,0,0,0.7)] backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-4 text-sm uppercase tracking-widest">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={(event) => handleNavigate(link.id, event)}
                className={`text-left transition-all ${
                  activeSection === link.id
                    ? "font-bold text-accent"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}

            <button
              type="button"
              onClick={(event) => handleNavigate("contact", event)}
              aria-current={activeSection === "contact" ? "true" : undefined}
              className="mt-3 rounded-full bg-accent-strong px-5 py-3 text-center font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all hover:brightness-90"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={handleSwitchPath}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-center text-xs font-bold uppercase tracking-[2px] text-gray-200 transition-all hover:border-accent/50 hover:text-white"
            >
              <FaThLarge aria-hidden="true" className="text-[11px]" />
              Switch Path
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
