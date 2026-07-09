import { Moon, Sun, Monitor } from "lucide-react";
import { useState, useEffect } from "react";

type Theme = "dark" | "light" | "system";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme;
    if (saved) return saved;
    return "system";
  });

  useEffect(() => {
    const applyTheme = (selectedTheme: Theme) => {
      const isDark =
        selectedTheme === "dark" ||
        (selectedTheme === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);

      document.documentElement.setAttribute(
        "data-theme",
        isDark ? "dark" : "light",
      );
      localStorage.setItem("theme", selectedTheme);
    };

    applyTheme(theme);

    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => applyTheme("system");
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, [theme]);

  const toggleTheme = () => {
    const themes: Theme[] = ["dark", "light", "system"];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const getIcon = () => {
    switch (theme) {
      case "dark":
        return <Moon size={20} />;
      case "light":
        return <Sun size={20} />;
      case "system":
        return <Monitor size={20} />;
    }
  };

  const getLabel = () => {
    switch (theme) {
      case "dark":
        return "Escuro";
      case "light":
        return "Claro";
      case "system":
        return "Sistema";
    }
  };

  return (
    <button
      className="themeToggle"
      onClick={toggleTheme}
      title={`Tema: ${getLabel()}`}
    >
      {getIcon()}
    </button>
  );
}
