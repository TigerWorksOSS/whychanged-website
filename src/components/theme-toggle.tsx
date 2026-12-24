"use client";

import { useEffect } from "react";

export default function ThemeToggle() {
  useEffect(() => {
    const useLight = window.localStorage.getItem("whychanged-theme") === "light";
    document.documentElement.dataset.theme = useLight ? "light" : "dark";
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = next ? "light" : "dark";
    window.localStorage.setItem("whychanged-theme", next ? "light" : "dark");
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label="Toggle color theme" title="Toggle color theme">
      <span aria-hidden="true">◐</span>
    </button>
  );
}
