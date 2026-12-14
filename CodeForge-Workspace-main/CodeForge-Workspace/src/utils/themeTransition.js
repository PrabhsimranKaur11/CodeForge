const PAGE_FADE_STYLE_ID = "sun-moon-theme-fade";
const PAGE_FADE_PROPERTIES = "color, background-color, border-color, outline-color, text-decoration-color, fill, stroke";
const THEME_TRANSITION_DURATION = 1200;

let pageFadeCleanup = 0;

export function applyThemeTransition(theme, duration = THEME_TRANSITION_DURATION) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (duration > 0 && !reducedMotion) {
    const style =
      document.getElementById(PAGE_FADE_STYLE_ID) ??
      document.head.appendChild(Object.assign(document.createElement("style"), { id: PAGE_FADE_STYLE_ID }));
    style.textContent = `*, *::before, *::after { transition-property: ${PAGE_FADE_PROPERTIES} !important; transition-duration: ${duration}ms !important; transition-timing-function: cubic-bezier(0.65, 0, 0.35, 1) !important; transition-delay: 0s !important; }`;
    window.clearTimeout(pageFadeCleanup);
    pageFadeCleanup = window.setTimeout(() => style.remove(), duration + 100);
  }

  document.documentElement.classList.toggle("dark", theme === "dark");
}

export { THEME_TRANSITION_DURATION };
