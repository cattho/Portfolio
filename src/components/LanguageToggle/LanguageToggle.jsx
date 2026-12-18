import { useRouter } from "next/router";
import { useTranslation } from "../../i18n/useTranslation";

const languages = ["es", "en"];

function LanguageToggle({ onLanguageChange }) {
  const router = useRouter();
  const { locale, copy } = useTranslation();

  const changeLanguage = (nextLocale) => {
    onLanguageChange?.();

    if (nextLocale === locale) return;

    router.push(
      { pathname: router.pathname, query: router.query },
      router.asPath,
      { locale: nextLocale, scroll: false }
    );
  };

  return (
    <div
      className="language-toggle"
      role="group"
      aria-label={copy.language.label}
    >
      {languages.map((language) => (
        <button
          key={language}
          type="button"
          className={locale === language ? "active" : ""}
          aria-label={copy.language[language]}
          aria-pressed={locale === language}
          onClick={() => changeLanguage(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LanguageToggle;
