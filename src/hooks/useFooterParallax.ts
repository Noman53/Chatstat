import { useEffect } from "react";

// Footer scroll parallax: reference IX continuous action (translateY 200px
// -> 0 over keyframes 0-35% of scrolling-in-view progress, smoothing 70).
export function useFooterParallax() {
  useEffect(() => {
    let footerY: number | null = null;
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const footer = document.querySelector<HTMLElement>(".footer");
      if (!footer) { footerY = null; return; }
      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
      const target = 200 * (1 - Math.min(p / 0.35, 1));
      if (footerY === null) footerY = target;
      footerY += (target - footerY) * 0.3;
      if (Math.abs(target - footerY) < 0.1) footerY = target;
      footer.style.transform = footerY > 0.5 ? `translateY(${footerY}px)` : "";
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);
}
