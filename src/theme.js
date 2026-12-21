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

export const DEFAULT_ACCENTS = {
  creative: "red",
  software: "blue",
};

export const ACCENT_STORAGE_KEYS = {
  creative: "stoicethAccent",
  software: "stoicethAccentSoftware",
};

export function getStoredAccent(path = "creative") {
  const fallback = DEFAULT_ACCENTS[path] ?? DEFAULT_ACCENTS.creative;
  const storageKey = ACCENT_STORAGE_KEYS[path] ?? ACCENT_STORAGE_KEYS.creative;

  try {
    const stored = localStorage.getItem(storageKey);
    return stored && ACCENTS[stored] ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function storeAccent(path, accentKey) {
  const storageKey = ACCENT_STORAGE_KEYS[path] ?? ACCENT_STORAGE_KEYS.creative;

  try {
    localStorage.setItem(storageKey, accentKey);
  } catch {
    // Ignore storage errors (private mode, etc.)
  }
}
