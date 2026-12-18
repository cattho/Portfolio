import { useRouter } from "next/router";
import en from "../locales/en.json";
import es from "../locales/es.json";

const translations = { es, en };

export function getTranslations(locale) {
  return translations[locale] || translations.es;
}

export function useTranslation() {
  const { locale } = useRouter();
  const currentLocale = locale === "en" ? "en" : "es";

  return {
    locale: currentLocale,
    copy: getTranslations(currentLocale),
  };
}
