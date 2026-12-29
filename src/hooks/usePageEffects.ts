import { useLayoutEffect } from "react";

// Per-route page initialisation, ported 1:1 from the reference behaviour:
// mobile nav overlay, scroll-reveal animations (reference IX presets,
// delays, offsets and media queries via data-anim attributes), health
// score count-up, forms, Paddle localized pricing and the Swiper slider.

export function usePageEffects(route: string) {
  useLayoutEffect(() => {
    const app = document.getElementById("app")!;
    const timers: number[] = [];
    const observers: IntersectionObserver[] = [];
    let swiper: any = null;

    // Mobile nav overlay (mirrors Webflow behaviour)
    const nav = app.querySelector(".w-nav");
    if (nav) {
      const menu = nav.querySelector(".w-nav-menu");
      const btn = nav.querySelector(".w-nav-button");
      if (menu && btn && !nav.querySelector(".w-nav-overlay")) {
        const overlay = document.createElement("div");
        // Reference .w-nav-overlay box, expressed as Tailwind utilities.
        overlay.className =
          "w-nav-overlay absolute left-0 right-0 top-full hidden w-full overflow-hidden";
        const menuClone = menu.cloneNode(true) as HTMLElement;
        // Webflow moves the menu into the overlay and marks it
        // data-nav-menu-open (absolute, left/right 0, top 0 in overlay).
        menuClone.setAttribute("data-nav-menu-open", "");
        overlay.appendChild(menuClone);
        nav.appendChild(overlay);
        btn.setAttribute("aria-label", "menu");
        btn.setAttribute("role", "button");
        btn.setAttribute("tabindex", "0");
        btn.setAttribute("aria-expanded", "false");
      }
    }
    app.querySelectorAll(".w-dropdown-toggle").forEach((t) => {
      t.setAttribute("tabindex", "0"); t.setAttribute("role", "button");
      t.setAttribute("aria-haspopup", "true"); t.setAttribute("aria-expanded", "false");
    });
    app.querySelectorAll(".w-tab-link").forEach((t) => {
      t.setAttribute("tabindex", "0"); t.setAttribute("role", "button");
      t.setAttribute("aria-selected", t.classList.contains("w--current") ? "true" : "false");
    });
    // Current page marking
    app.querySelectorAll("a[href]").forEach((a) => {
      if (a.getAttribute("href") === "#" + route) {
        a.classList.add("w--current");
        a.setAttribute("aria-current", "page");
      }
    });
    // FAQ accordions start closed (reference IX initial state)
    app.querySelectorAll<HTMLElement>(".faq.w-dropdown > .faq-content").forEach((list) => {
      list.style.display = "block"; list.style.height = "0px";
      const tab = list.querySelector<HTMLElement>(".faq-tab");
      if (tab) { tab.style.opacity = "0"; tab.style.transform = "translateY(10px)"; }
    });

    // Scroll-into-view animations (reference IX presets/delays/offsets, run once)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let reveals = Array.from(app.querySelectorAll<HTMLElement>("[data-anim],[data-reveal]"));
    reveals = reveals.filter((el) => {
      if (el.hasAttribute("data-reveal") && el.hasAttribute("data-anim")) el.removeAttribute("data-reveal");
      if (reduced) return false;
      if (el.dataset.animMedia === "main" && window.innerWidth < 992) return false;
      return true;
    });
    reveals.forEach((el) => {
      el.classList.add("anim-init");
      const delay = parseInt(el.dataset.animDelay || "0", 10);
      if (delay) el.style.animationDelay = delay + "ms";
    });
    const revealEl = (el: HTMLElement) => { el.classList.remove("anim-init"); el.classList.add("in"); };
    if ("IntersectionObserver" in window && reveals.length) {
      const byOffset: Record<string, IntersectionObserver> = {};
      reveals.forEach((el) => {
        const off = el.dataset.animOffset === "10" ? "10" : "0";
        if (!byOffset[off]) {
          byOffset[off] = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) { revealEl(en.target as HTMLElement); byOffset[off].unobserve(en.target); }
            });
          }, { rootMargin: off === "10" ? "0px 0px -10% 0px" : "0px", threshold: 0 });
          observers.push(byOffset[off]);
        }
        byOffset[off].observe(el);
      });
    } else {
      reveals.forEach(revealEl);
    }
    // Reference site ships a stuck-element reveal fallback (in-view elements
    // at 1.2s/2.5s and after scroll); mirror it so nothing in view can stay
    // hidden if a trigger is missed.
    const revealInView = () => {
      const vh = window.innerHeight;
      reveals.forEach((el) => {
        if (!el.classList.contains("anim-init")) return;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.bottom <= vh || (r.top < vh + 200 && r.bottom > -200))) revealEl(el);
      });
    };
    timers.push(window.setTimeout(revealInView, 1200));
    timers.push(window.setTimeout(revealInView, 2500));
    let scrollTimer: number | undefined;
    const onScroll = () => {
      clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(revealInView, 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Health-score count-up (Finsweet config: 1000ms, 25% threshold)
    app.querySelectorAll<HTMLElement>("[fs-cnumbercount-element]").forEach((el) => {
      const target = parseFloat(el.textContent || "") || 0;
      if (!target || !("IntersectionObserver" in window)) return;
      let done = false;
      const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !done) {
          done = true; obs.disconnect();
          let start: number | null = null;
          const step = (ts: number) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / 1000, 1);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      }, { threshold: 0.25 });
      obs.observe(el);
      observers.push(obs);
    });

    // Forms: compose an email to the team and show the reference success state
    app.querySelectorAll<HTMLFormElement>(".w-form form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const lines: string[] = [];
        new FormData(form).forEach((v, k) => { if (v) lines.push(k + ": " + v); });
        const subject = encodeURIComponent(form.getAttribute("data-name") || "Website enquiry");
        const body = encodeURIComponent(lines.join("\n"));
        window.location.href = "mailto:support@chatstat.com?subject=" + subject + "&body=" + body;
        const wrap = form.closest(".w-form")!;
        form.style.display = "none";
        const done = wrap.querySelector<HTMLElement>(".w-form-done");
        if (done) done.style.display = "block";
      });
    });

    // Parent pricing: localized prices via Paddle, exactly as the reference
    // (static prices remain if the request fails)
    if (route === "/pricing/parents") {
      const MAP: Record<string, string> = { "815584": "essential:month", "815588": "essential:year", "815586": "complete:month", "815589": "complete:year" };
      const els = app.querySelectorAll("[data-paddle]");
      if (els.length) {
        const PFX: Record<string, string> = { AUD: "A$", USD: "US$", NZD: "NZ$", CAD: "CA$", SGD: "S$", HKD: "HK$", GBP: "£", EUR: "€", JPY: "¥", CNY: "CN¥", SEK: "SEK ", NOK: "NOK ", DKK: "DKK ", CHF: "CHF ", INR: "₹" };
        const fmt = (cur: string, amt: number) => {
          const n = Math.round(amt * 100) / 100;
          const s = n % 1 === 0 ? n.toFixed(0) : n.toFixed(2);
          return PFX[cur] ? PFX[cur] + s : cur + " " + s;
        };
        fetch("https://checkout.paddle.com/api/2.0/prices?quantity=1&product_ids=815584,815588,815586,815589")
          .then((r) => r.json())
          .then((d) => {
            if (!d || !d.success || !d.response || !d.response.products) return;
            const prices: Record<string, { cur: string; amt: number }> = {};
            d.response.products.forEach((p: any) => {
              const key = MAP[String(p.product_id)];
              if (!key) return;
              const pr = p.subscription && p.subscription.price ? p.subscription.price : p.price;
              prices[key] = { cur: p.currency, amt: pr.gross };
            });
            els.forEach((el) => {
              const v = prices[el.getAttribute("data-paddle") || ""];
              if (v) el.textContent = fmt(v.cur, v.amt) + (el.getAttribute("data-paddle-suffix") || "");
            });
          })
          .catch(() => {});
      }
    }

    // Testimonial / step slider (same config as the reference)
    const sliderEl = app.querySelector(".swiper-container");
    if (sliderEl && window.Swiper) {
      swiper = new window.Swiper(sliderEl, {
        loop: true,
        speed: 800,
        spaceBetween: 24,
        autoplay: { delay: 5000 },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
          480: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 1, spaceBetween: 20 },
          991: { slidesPerView: route === "/" ? 1.3 : 1, spaceBetween: route === "/" ? 18 : 20 },
        },
      });
    }

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
      observers.forEach((o) => o.disconnect());
      if (swiper) swiper.destroy(true, true);
    };
  }, [route]);
}
