import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function Atmosphere() {
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPointer({ x: event.clientX, y: event.clientY, visible: true });
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Floating animated background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-[-180px] top-[15%] h-[420px] w-[420px] animate-[floatingOrbOne_24s_ease-in-out_infinite] rounded-full bg-accent/10 blur-[130px]"></div>
        <div className="absolute right-[-220px] top-[45%] h-[500px] w-[500px] animate-[floatingOrbTwo_28s_ease-in-out_infinite] rounded-full bg-accent/10 blur-[150px]"></div>
        <div className="absolute bottom-[-220px] left-[35%] h-[520px] w-[520px] animate-[floatingOrbThree_32s_ease-in-out_infinite] rounded-full bg-accent/10 blur-[160px]"></div>
      </div>

      {!prefersReducedMotion && pointer.visible && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-0 h-[500px] w-[500px] rounded-full blur-[120px]"
            style={{
              left: `${pointer.x}px`,
              top: `${pointer.y}px`,
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.10) 0%, rgb(var(--accent-rgb) / 0.10) 45%, transparent 75%)",
            }}
          ></div>

          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[10000] hidden h-5 w-5 rounded-full border border-accent shadow-[0_0_18px] shadow-accent/70 md:block"
            style={{
              left: `${pointer.x}px`,
              top: `${pointer.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          ></div>
        </>
      )}
    </>
  );
}
