import { useTheme } from "../../contexts/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const nextTheme = isDark ? "claro" : "oscuro";

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleTheme();
  };

  return (
    <div className="theme-toggle-container">
      <button
        className={`theme-toggle ${theme}`}
        onClick={handleClick}
        onMouseDown={(event) => event.preventDefault()}
        aria-label={`Modo ${isDark ? "oscuro" : "claro"} activado. Cambiar a modo ${nextTheme}`}
        aria-pressed={isDark}
        title={`Cambiar a modo ${nextTheme}`}
        type="button"
      >
        <div className="toggle-track">
          <div className="toggle-thumb">
            <span className="toggle-icon" aria-hidden="true">
              {isDark ? "☀️" : "🌙"}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
};

export default ThemeToggle;
