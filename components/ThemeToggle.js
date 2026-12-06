"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

function applyThemeToDocument(storedPreference) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved =
    storedPreference === "dark" || storedPreference === "light"
      ? storedPreference
      : systemDark
        ? "dark"
        : "light";

  document.documentElement.setAttribute("data-theme", resolved);

  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute(
      "content",
      storedPreference === "dark" || storedPreference === "light"
        ? storedPreference
        : "light dark"
    );
  }
}

export default function ThemeToggle() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemChange = () => {
      try {
        const stored = localStorage.getItem("color-scheme");
        if (!stored) {
          applyThemeToDocument(null);
        }
      } catch {
        applyThemeToDocument(null);
      }
    };

    const handleStorage = (event) => {
      if (event.key === "color-scheme") {
        applyThemeToDocument(event.newValue);
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleToggle = () => {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const target = current === "dark" ? "light" : "dark";
    const systemScheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";

    let nextStored = null;
    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
        nextStored = null;
      } else {
        localStorage.setItem("color-scheme", target);
        nextStored = target;
      }
    } catch {
      nextStored = target;
    }

    if (nextStored === null) {
      document.documentElement.setAttribute("data-theme", target);
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute("content", "light dark");
    } else {
      applyThemeToDocument(nextStored);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle light and dark theme"
      className="btn btn-ghost btn-sm btn-circle border border-base-300 bg-base-100 text-base-content hover:border-emerald-600 dark:hover:border-emerald-400"
    >
      <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-4 w-4 text-amber-400 dark:inline" aria-hidden="true" />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Switch to light mode</span>
    </button>
  );
}
