import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../contexts/ThemeContext";
import { useTranslation } from "../../i18n/useTranslation";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { copy } = useTranslation();
  const isDark = theme === "dark";
  const nextThemeLabel = isDark ? copy.theme.light : copy.theme.dark;

  return (
    <button
      className={`nav-theme-toggle ${theme}`}
      onClick={toggleTheme}
      aria-label={nextThemeLabel}
      aria-pressed={isDark}
      title={nextThemeLabel}
      type="button"
    >
      {isDark ? (
        <FiSun aria-hidden="true" />
      ) : (
        <FiMoon aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
