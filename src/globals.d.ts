// Swiper and Lenis ship as classic-script bundles in assets/ (same builds
// the reference site loads), exposed as browser globals.
declare global {
  interface Window {
    Swiper: any;
    Lenis: any;
  }
}
export {};
