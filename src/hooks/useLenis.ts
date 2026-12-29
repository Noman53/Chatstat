import { useEffect, useRef } from "react";

// Smooth scrolling: same Lenis config as the reference, on the same pages
// (the reference does not load Lenis on the legal pages or parent pricing).
const NO_LENIS: Record<string, boolean> = {
  "/acceptable-use": true, "/ai-disclaimer": true, "/legal-notice": true,
  "/pricing/parents": true, "/security": true, "/sub-processors": true,
  "/terms-of-service": true, "/404": true,
};

export function useLenis(route: string) {
  const lenisRef = useRef<any>(null);
  const rafRef = useRef(0);

  // The raf loop lives and dies with the Lenis instance, never with a
  // single effect run: Lenis preventDefaults wheel events and only moves
  // the page from lenis.raf(), so cancelling the loop while the instance
  // stays alive (route change, StrictMode remount) freezes wheel scroll.
  const stop = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    if (lenisRef.current) {
      lenisRef.current.destroy();
      lenisRef.current = null;
    }
  };

  useEffect(() => {
    const want = window.Lenis && !NO_LENIS[route] &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (want && !lenisRef.current) {
      const lenis = new window.Lenis({
        duration: 2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        smooth: true,
        mouseMultiplier: 0.7,
        smoothTouch: false,
        touchMultiplier: 1,
        infinite: false,
      });
      lenisRef.current = lenis;
      const raf = (time: number) => {
        lenis.raf(time);
        rafRef.current = requestAnimationFrame(raf);
      };
      rafRef.current = requestAnimationFrame(raf);
    } else if (!want && lenisRef.current) {
      stop();
    }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [route]);

  // Destroy only on real unmount; the route effect above recreates the
  // instance (and its raf loop) if StrictMode remounts the tree.
  useEffect(() => stop, []);
}
