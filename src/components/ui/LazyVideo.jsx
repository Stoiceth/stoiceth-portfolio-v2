import { useEffect, useRef, useState } from "react";

/**
 * Video that only starts downloading when it is close to the viewport.
 * Keeps the initial page load light (no megabytes of video fetched up front).
 */
export default function LazyVideo({
  src,
  className = "",
  rootMargin = "300px",
  preload = "metadata",
  autoPlay = false,
  ...videoProps
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || !autoPlay) return;

    const tryPlay = () => {
      const attempt = el.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    };

    if (el.readyState >= 2) {
      tryPlay();
      return;
    }

    el.addEventListener("loadeddata", tryPlay, { once: true });
    return () => el.removeEventListener("loadeddata", tryPlay);
  }, [inView, autoPlay]);

  return (
    <video
      ref={ref}
      src={inView ? src : undefined}
      preload={inView ? preload : "none"}
      autoPlay={autoPlay}
      className={className}
      {...videoProps}
    />
  );
}
