// Reading progress through a note, as a thin bar under the app header.
//
// The app header is `sticky top-0 h-14 z-30` (AppLayout), so the bar sticks at
// `top-14` and stays visible for the whole read without covering the header.
// Progress is measured from the document, which is what the reader scrolls; a
// page too short to scroll renders no bar at all rather than a permanent 0%.
import { useEffect, useState } from "react";
import { readingProgress } from "@/lib/readingProgress";

export function NoteProgressBar() {
  const [percent, setPercent] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      // `document.scrollingElement` is the element the reader actually scrolls
      // (the root in a standards-mode page); using it keeps scrollTop, the track
      // and the viewport height from three different sources disagreeing.
      const scroller = document.scrollingElement ?? document.documentElement;
      setPercent(readingProgress(scroller.scrollTop, scroller.scrollHeight, scroller.clientHeight));
      setScrollable(scroller.scrollHeight > scroller.clientHeight + 1);
    };

    // Scroll fires far more often than paint; measure once per frame.
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (!scrollable) return null;

  return (
    <div
      className="sticky top-14 z-20 h-1 w-full overflow-hidden rounded-full bg-border/50"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-150 ease-out motion-reduce:transition-none"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export default NoteProgressBar;
