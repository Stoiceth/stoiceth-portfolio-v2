import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      onClick={() => {
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
      }}
      className={`fixed bottom-6 right-6 z-[9998] flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent-strong font-black text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-500 hover:-translate-y-1 hover:scale-110 hover:brightness-90 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-5 opacity-0"
      }`}
    >
      ↑
    </button>
  );
}
