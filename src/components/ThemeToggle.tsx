import { useTheme } from "../context/ThemeContext"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Перемкнути на ${theme === "light" ? "темну" : "світлу"} тему`}
    >
      {theme === "light" ? "🌙 Темна тема" : "☀️ Світла тема"}
    </button>
  )
}
