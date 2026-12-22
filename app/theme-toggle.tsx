"use client";

const storageKey = "xpander_color_scheme";

// The icon follows html[data-theme] through CSS, so no React state is needed.
export default function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { window.localStorage.setItem(storageKey, next); } catch { /* The choice lasts only this visit. */ }
  }

  return (
    <button aria-label="Cambiar entre modo claro y oscuro" className={`inline-flex size-11 items-center justify-center ${className}`}
      onClick={toggle} title="Modo claro / oscuro" type="button">
      <svg aria-hidden="true" className="xp-theme-moon size-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
      <svg aria-hidden="true" className="xp-theme-sun size-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
