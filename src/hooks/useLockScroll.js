import { useEffect } from "react";

/** Freeze page scroll (and Lenis) while an overlay is open. */
export default function useLockScroll(active) {
  useEffect(() => {
    if (!active) return;
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [active]);
}
