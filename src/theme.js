export const ACCENTS = {
  red: {
    label: "Red",
    rgb: "239 68 68",
    strongRgb: "220 38 38",
    swatch: "bg-red-500",
    swatchGlow: "shadow-[0_0_18px_rgba(239,68,68,0.7)]",
  },
  blue: {
    label: "Blue",
    rgb: "59 130 246",
    strongRgb: "37 99 235",
    swatch: "bg-blue-500",
    swatchGlow: "shadow-[0_0_18px_rgba(59,130,246,0.7)]",
  },
  purple: {
    label: "Purple",
    rgb: "168 85 247",
    strongRgb: "147 51 234",
    swatch: "bg-purple-500",
    swatchGlow: "shadow-[0_0_18px_rgba(168,85,247,0.7)]",
  },
  emerald: {
    label: "Emerald",
    rgb: "16 185 129",
    strongRgb: "4 120 87",
    swatch: "bg-emerald-500",
    swatchGlow: "shadow-[0_0_18px_rgba(16,185,129,0.7)]",
  },
};

export const ACCENT_STORAGE_KEY = "stoicethAccent";
export const DEFAULT_ACCENT = "red";

export function getStoredAccent() {
  try {
    const stored = localStorage.getItem(ACCENT_STORAGE_KEY);
    return stored && ACCENTS[stored] ? stored : DEFAULT_ACCENT;
  } catch {
    return DEFAULT_ACCENT;
  }
}
