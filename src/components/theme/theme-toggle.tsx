"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

function setTheme(theme: string) {
  document.documentElement.dataset.theme = theme;
}

export function ThemeToggle() {
  // Follow the OS while the visitor has not chosen a theme
  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      setTheme(query.matches ? "light" : "dark");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch colour theme"
      className="border-line text-accent grid size-11 cursor-pointer xl:size-12 place-items-center rounded-full border"
    >
      <Sun aria-hidden className="hidden size-5 dark:block" />
      <Moon aria-hidden className="size-5 dark:hidden" />
    </button>
  );
}
