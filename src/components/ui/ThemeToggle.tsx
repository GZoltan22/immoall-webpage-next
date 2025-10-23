"use client";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="btn btn-secondary"
    >
      {theme === "light" ? "🌙 Sötét mód" : "☀️ Világos mód"}
    </button>
  );
}
