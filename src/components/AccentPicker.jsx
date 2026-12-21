import { useState } from "react";
import { ACCENTS } from "../theme";

export default function AccentPicker({ accentColor, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-6 z-[9997] flex flex-col items-center gap-3">
      <div
        className={`mb-2 flex flex-col-reverse gap-3 transition-all duration-300 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {Object.entries(ACCENTS).map(([key, value]) => (
          <button
            key={key}
            type="button"
            aria-label={`Use ${value.label} accent color`}
            aria-pressed={accentColor === key}
            onClick={() => {
              onChange(key);
              setOpen(false);
            }}
            className={`h-8 w-8 rounded-full transition-all duration-300 hover:scale-125 ${value.swatch} ${value.swatchGlow} ${
              accentColor === key
                ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-black"
                : "opacity-80 hover:opacity-100"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label={open ? "Close accent color picker" : "Open accent color picker"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="h-12 w-12 rounded-full border border-white/10 bg-accent shadow-[0_0_25px] shadow-accent/70 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:brightness-110"
      >
        <span className="mx-auto block h-4 w-4 rounded-full bg-white/90"></span>
      </button>
    </div>
  );
}
