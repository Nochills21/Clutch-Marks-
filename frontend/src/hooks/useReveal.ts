// Scroll reveal, one per section.
//
// The important property is the failure mode: `reveal-armed` (opacity 0) is only
// added after an observer is known to exist, on the client. Without JS, in an old
// browser, or before hydration, the element has no class and is simply visible.
// A reveal that can hide content permanently is worse than no reveal at all.
import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const element = ref.current;
    if (!element) return;

    // Respect the preference before hiding anything: for a reduced-motion
    // reader the content should never have been transparent.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, className: armed ? "reveal-armed" : undefined };
}
