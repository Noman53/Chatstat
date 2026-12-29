import { useEffect } from "react";

// Global interaction handlers: nav dropdowns (hover on desktop, click on
// touch), FAQ accordions, tabs (with the pricing tab fade), mobile menu.
// Timings/easing match the reference Webflow IX action lists.

function setDropdown(d: Element, open: boolean) {
  if (open) closeDropdowns(d);
  const list = d.querySelector(":scope > .w-dropdown-list") as HTMLElement | null;
  if (d.classList.contains("faq") && list) {
    // Reference FAQ open/close: height + fade/slide + icon rotate, 400ms outQuad
    const tab = list.querySelector(".faq-tab") as HTMLElement | null;
    const icon = d.querySelector(".icon-x-small") as HTMLElement | null;
    list.classList.add("w--open");
    list.style.display = "block";
    if (icon) icon.style.transform = open ? "rotate(0deg)" : "rotate(180deg)";
    if (tab) {
      tab.style.opacity = open ? "1" : "0";
      tab.style.transform = open ? "none" : "translateY(10px)";
    }
    const from = list.getBoundingClientRect().height;
    const to = open ? list.scrollHeight : 0;
    list.style.height = from + "px";
    list.style.transition = "height .4s cubic-bezier(.25,.46,.45,.94)";
    requestAnimationFrame(() => { list.style.height = to + "px"; });
    const timer = (list as any)._faqTimer;
    clearTimeout(timer);
    (list as any)._faqTimer = setTimeout(() => {
      list.style.transition = "";
      if (open) list.style.height = "auto";
      else { list.style.height = "0px"; list.classList.remove("w--open"); }
    }, 420);
    const tg = d.querySelector(":scope > .w-dropdown-toggle");
    if (tg) tg.setAttribute("aria-expanded", open ? "true" : "false");
    return;
  }
  d.querySelectorAll(":scope > .w-dropdown-toggle, :scope > .w-dropdown-list")
    .forEach((e) => e.classList.toggle("w--open", open));
  const t = d.querySelector(":scope > .w-dropdown-toggle");
  if (t) t.setAttribute("aria-expanded", open ? "true" : "false");
}

function closeDropdowns(except: Element | null) {
  document.querySelectorAll(".w-dropdown").forEach((d) => {
    if (d === except) return;
    const list = d.querySelector(":scope > .w-dropdown-list");
    if (d.classList.contains("faq") && list && list.classList.contains("w--open")) {
      setDropdown(d, false);
      return;
    }
    d.querySelectorAll(".w-dropdown-toggle,.w-dropdown-list")
      .forEach((e) => e.classList.remove("w--open"));
    const t = d.querySelector(".w-dropdown-toggle");
    if (t) t.setAttribute("aria-expanded", "false");
  });
}

export function useInteractions() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const cookie = target.closest(".cky-banner-element");
      if (cookie) { e.preventDefault(); location.hash = "#/cookie-policy"; return; }
      const toggle = target.closest(".w-dropdown-toggle");
      if (toggle) {
        const d = toggle.closest(".w-dropdown") as HTMLElement;
        const list = d.querySelector(":scope > .w-dropdown-list");
        if (d.dataset.hover === "true" && window.innerWidth > 991) setDropdown(d, true);
        else setDropdown(d, !(list && list.classList.contains("w--open")));
        return;
      }
      const navBtn = target.closest(".w-nav-button");
      if (navBtn) {
        const nav = navBtn.closest(".w-nav")!;
        const overlay = nav.querySelector(".w-nav-overlay");
        if (overlay) {
          const open = overlay.classList.toggle("open");
          overlay.classList.toggle("hidden", !open);
          overlay.classList.toggle("block", open);
          // Webflow sizes the overlay to the rest of the page height and
          // shows the menu instantly (data-animation="default").
          (overlay as HTMLElement).style.height = open
            ? document.documentElement.scrollHeight - nav.getBoundingClientRect().height + "px"
            : "";
          navBtn.classList.toggle("w--open", open);
          navBtn.setAttribute("aria-expanded", open ? "true" : "false");
        }
        return;
      }
      const tab = target.closest(".w-tab-link") as HTMLElement | null;
      if (tab) {
        e.preventDefault();
        const tabs = tab.closest(".w-tabs");
        if (tabs) {
          tabs.querySelectorAll(".w-tab-link").forEach((x) => {
            x.classList.toggle("w--current", x === tab);
            x.setAttribute("aria-selected", x === tab ? "true" : "false");
          });
          const durIn = parseInt(tabs.getAttribute("data-duration-in") || "0", 10);
          const durOut = parseInt(tabs.getAttribute("data-duration-out") || "0", 10);
          const panes = tabs.querySelectorAll<HTMLElement>(".w-tab-pane");
          let next: HTMLElement | null = null, prev: HTMLElement | null = null;
          panes.forEach((p) => {
            if (p.getAttribute("data-w-tab") === tab.getAttribute("data-w-tab")) next = p;
            else if (p.classList.contains("w--tab-active")) prev = p;
          });
          if (durIn > 0 && next && prev && next !== prev) {
            const n: HTMLElement = next, p: HTMLElement = prev;
            p.style.transition = `opacity ${durOut}ms ease`;
            p.style.opacity = "0";
            setTimeout(() => {
              p.classList.remove("w--tab-active"); p.style.opacity = ""; p.style.transition = "";
              n.classList.add("w--tab-active");
              n.style.opacity = "0"; n.style.transition = `opacity ${durIn}ms ease`;
              requestAnimationFrame(() => requestAnimationFrame(() => { n.style.opacity = "1"; }));
              setTimeout(() => { n.style.opacity = ""; n.style.transition = ""; }, durIn + 50);
            }, durOut);
          } else {
            panes.forEach((p) => p.classList.toggle("w--tab-active", p === next));
          }
        }
        return;
      }
      if (!target.closest(".w-dropdown")) closeDropdowns(null);
    };
    const onOver = (e: MouseEvent) => {
      const d = (e.target as Element).closest('.w-dropdown[data-hover="true"]');
      if (d && window.innerWidth > 991) setDropdown(d, true);
    };
    const onOut = (e: MouseEvent) => {
      const d = (e.target as Element).closest('.w-dropdown[data-hover="true"]');
      if (d && window.innerWidth > 991 && !d.contains(e.relatedTarget as Node)) setDropdown(d, false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDropdowns(null);
      const t = e.target as Element;
      if ((e.key === "Enter" || e.key === " ") && t.classList &&
          (t.classList.contains("w-dropdown-toggle") || t.classList.contains("w-tab-link"))) {
        e.preventDefault();
        (t as HTMLElement).click();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
}
