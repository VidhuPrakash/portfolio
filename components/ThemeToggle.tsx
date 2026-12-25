"use client";

import { useTheme } from "next-themes";

/** Light and dark as an eclipse: a full disc by day, a crescent by night. */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "light" ? "dark" : "light";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      setTheme(next);
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--cx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--cy", `${r.top + r.height / 2}px`);
    document.startViewTransition(apply);
  };

  return (
    <button type="button" className="eclipse" aria-label="Switch between light and dark" onClick={toggle}>
      <i aria-hidden="true" />
    </button>
  );
}
