export const MORPH_TIMING = {
  depart: 320,
  arrive: 700,
  total: 1020,
};

const EASE_OUT = "cubic-bezier(0.19, 1, 0.22, 1)";
const EASE_IN = "cubic-bezier(0.4, 0, 0.2, 1)";
const HEADING_TAGS = new Set(["H1", "H2", "H3", "H4"]);

const FULL_CLIP = "inset(-10% -2% -14% -2%)";
const HIDDEN_CLIP = "inset(-10% -2% 110% -2%)";

function isVisible(element) {
  if (!element || element.closest("[role='dialog']")) return false;
  if (element.closest("[aria-hidden='true']")) return false;

  const style = window.getComputedStyle(element);
  if (style.display === "none" || style.visibility === "hidden") return false;

  const rect = element.getBoundingClientRect();
  return rect.width > 2 && rect.height > 2;
}

function itemKind(element, override) {
  if (override) return override;
  if (HEADING_TAGS.has(element.tagName)) return "heading";
  if (element.tagName === "P" || element.tagName === "SPAN") return "text";
  if (element.tagName === "BUTTON" || element.tagName === "A") return "action";
  return "surface";
}

/**
 * Collect the visible content blocks that take part in a section morph.
 * Components mark their main text, actions, and cards with data-morph-item.
 * Headings built from block-level line spans are split per line.
 */
export function collectMorphTargets(section) {
  if (!section) return [];

  const entries = [];
  const seen = new Set();

  const push = (element, kind) => {
    if (!element || seen.has(element)) return;
    seen.add(element);
    entries.push({ el: element, kind });
  };

  const marked = Array.from(
    section.querySelectorAll("[data-morph-item]")
  ).filter(isVisible);

  marked.forEach((item) => {
    if (entries.some(({ el }) => el.contains(item))) return;

    const override = item.getAttribute("data-morph-kind");
    const kind = itemKind(item, override);

    if (kind === "heading") {
      const lines = Array.from(item.children).filter(
        (child) =>
          /^(SPAN|DIV)$/.test(child.tagName) &&
          window.getComputedStyle(child).display !== "inline" &&
          !child.hasAttribute("aria-hidden") &&
          child.textContent.trim().length > 0 &&
          isVisible(child)
      );

      if (lines.length >= 2) {
        lines.forEach((line) => push(line, "heading"));
        return;
      }
    }

    push(item, kind);
  });

  // Defensive fallback for any section that has not been annotated yet.
  if (entries.length === 0) {
    const root =
      Array.from(section.children).find((child) =>
        child.querySelector("h1, h2, h3, p")
      ) || section;

    Array.from(root.children).forEach((child) => {
      if (isVisible(child)) push(child, "surface");
    });

    if (entries.length === 0 && isVisible(root)) push(root, "surface");
  }

  return entries;
}

const TARGET_SPECS = {
  heading: {
    exitDuration: 200,
    enterDuration: 450,
    exitY: 24,
    enterY: 30,
    exitScale: 1,
    enterScale: 1,
    exitOpacity: 0,
    enterOpacity: 0,
    clip: true,
  },
  text: {
    exitDuration: 190,
    enterDuration: 400,
    exitY: 16,
    enterY: 18,
    exitScale: 1,
    enterScale: 1,
    exitOpacity: 0,
    enterOpacity: 0,
    clip: true,
  },
  action: {
    exitDuration: 190,
    enterDuration: 380,
    exitY: 14,
    enterY: 16,
    exitScale: 0.98,
    enterScale: 0.98,
    exitOpacity: 0,
    enterOpacity: 0,
    clip: false,
  },
  surface: {
    exitDuration: 210,
    enterDuration: 440,
    exitY: 24,
    enterY: 30,
    exitScale: 0.96,
    enterScale: 0.965,
    exitOpacity: 0.1,
    enterOpacity: 0,
    clip: false,
  },
};

function targetKeyframes(kind, direction, entering) {
  const spec = TARGET_SPECS[kind] ?? TARGET_SPECS.surface;
  const sign = direction === "down" ? 1 : -1;
  const distance = entering ? spec.enterY : -spec.exitY;
  const scale = entering ? spec.enterScale : spec.exitScale;
  const opacity = entering ? spec.enterOpacity : spec.exitOpacity;

  const hidden = {
    opacity,
    transform: `translate3d(0, ${sign * distance}px, 0) scale(${scale})`,
    ...(spec.clip ? { clipPath: HIDDEN_CLIP } : {}),
  };

  const shown = {
    opacity: 1,
    transform: "translate3d(0, 0, 0) scale(1)",
    ...(spec.clip ? { clipPath: FULL_CLIP } : {}),
  };

  return entering ? [hidden, shown] : [shown, hidden];
}

/**
 * Whole-section departure: the section frame contracts and rounds off while
 * its text masks and surfaces stagger out in the direction of travel.
 */
export function animateSectionExit(section, targets, direction) {
  if (!section) return [];

  const animations = [];
  const sign = direction === "down" ? 1 : -1;

  animations.push(
    section.animate(
      [
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
          clipPath: "inset(0px 0px 0px 0px round 0px)",
        },
        {
          opacity: 0.5,
          transform: `translate3d(0, ${-sign * 34}px, 0) scale(0.964)`,
          clipPath: "inset(16px 18px 16px 18px round 30px)",
        },
      ],
      {
        duration: MORPH_TIMING.depart,
        easing: EASE_IN,
        fill: "forwards",
      }
    )
  );

  const count = targets.length;
  const spread = count > 1 ? 70 / (count - 1) : 0;
  targets.forEach(({ el, kind }, index) => {
    const spec = TARGET_SPECS[kind] ?? TARGET_SPECS.surface;
    const delay = index * spread;

    animations.push(
      el.animate(targetKeyframes(kind, direction, false), {
        duration: spec.exitDuration,
        delay,
        easing: EASE_IN,
        fill: "forwards",
      })
    );
  });

  return animations;
}

/**
 * Whole-section arrival: the destination frame unfolds from a rounded plane
 * while its text masks rise line by line and cards settle into place.
 */
export function animateSectionEnter(section, targets, direction) {
  if (!section) return [];

  const animations = [];
  const sign = direction === "down" ? 1 : -1;

  animations.push(
    section.animate(
      [
        {
          opacity: 0.72,
          transform: `translate3d(0, ${sign * 34}px, 0) scale(1.024)`,
          clipPath: "inset(16px 18px 16px 18px round 30px)",
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
          clipPath: "inset(0px 0px 0px 0px round 0px)",
        },
      ],
      {
        duration: 500,
        easing: EASE_OUT,
        fill: "both",
      }
    )
  );

  const count = targets.length;
  const stagger = count > 1 ? Math.min(30, 220 / (count - 1)) : 0;

  targets.forEach(({ el, kind }, index) => {
    const spec = TARGET_SPECS[kind] ?? TARGET_SPECS.surface;
    const delay = 10 + index * stagger;

    animations.push(
      el.animate(targetKeyframes(kind, direction, true), {
        duration: spec.enterDuration,
        delay,
        easing: EASE_OUT,
        fill: "both",
      })
    );
  });

  return animations;
}
