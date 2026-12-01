import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Theme = "light" | "dark"

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("tictactoe-theme")
    return savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light"
  })

  useEffect(() => {
    localStorage.setItem("tictactoe-theme", theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = (): void => {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light",
    )
  }

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext>
  )
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error("useTheme має використовуватися всередині ThemeProvider")
  }

  return context
}
