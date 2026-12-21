import ScrollProgress from "./ScrollProgress";
import ScrollToTop from "./ScrollToTop";
import Atmosphere from "./Atmosphere";
import AccentPicker from "./AccentPicker";
import Navbar from "./Navbar";

export default function BranchChrome({
  accentColor,
  onAccentChange,
  activeSection,
  onNavigate,
  onSwitchPath,
  branchLabel,
  children,
}) {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-full focus:bg-accent-strong focus:px-5 focus:py-3 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Atmosphere />
      <AccentPicker accentColor={accentColor} onChange={onAccentChange} />
      <Navbar
        activeSection={activeSection}
        onNavigate={onNavigate}
        onSwitchPath={onSwitchPath}
        branchLabel={branchLabel}
      />

      <main>{children}</main>

      <ScrollToTop />
    </>
  );
}
