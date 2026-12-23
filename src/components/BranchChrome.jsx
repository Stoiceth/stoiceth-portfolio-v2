import ScrollProgress from "./ScrollProgress";
import ScrollToTop from "./ScrollToTop";
import Atmosphere from "./Atmosphere";
import SectionEnvironment from "./SectionEnvironment";
import AccentPicker from "./AccentPicker";
import Navbar from "./Navbar";

export default function BranchChrome({
  branchKey,
  accentColor,
  onAccentChange,
  activeSection,
  onNavigate,
  onSwitchPath,
  branchLabel,
  isMorphing = false,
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
      <SectionEnvironment branchKey={branchKey} section={activeSection} />
      {!isMorphing && (
        <AccentPicker accentColor={accentColor} onChange={onAccentChange} />
      )}
      <Navbar
        activeSection={activeSection}
        onNavigate={onNavigate}
        onSwitchPath={onSwitchPath}
        branchLabel={branchLabel}
      />

      <main>{children}</main>

      {!isMorphing && <ScrollToTop />}
    </>
  );
}
