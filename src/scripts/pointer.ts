// The light on the project panels follows the pointer (mouse only).
const calm = matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType !== "mouse" || calm.matches) return;
    const el = (e.target as HTMLElement).closest?.<HTMLElement>("[data-spot]");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
  { passive: true },
);

export {};
