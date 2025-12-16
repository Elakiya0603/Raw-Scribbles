"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;
    setDark(newDark);

    if (newDark) document.body.classList.add("dark");
    else document.body.classList.remove("dark");

    localStorage.setItem("theme", newDark ? "dark" : "light");
  };

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
