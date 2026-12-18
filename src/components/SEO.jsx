import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslation } from "../i18n/useTranslation";

function getLocalizedPath(pathname, locale) {
  const pathnameWithoutTrailingSlash =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  if (locale === "es") return pathnameWithoutTrailingSlash;

  return `/en${pathnameWithoutTrailingSlash === "/" ? "" : pathnameWithoutTrailingSlash}`;
}

function SEO({ title, description }) {
  const router = useRouter();
  const { locale, copy } = useTranslation();
  const pageTitle = title
    ? `${title} | Sebastian Giraldo`
    : copy.seo.defaultTitle;
  const metaDescription = description || copy.seo.defaultDescription;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const localizedPath = getLocalizedPath(router.pathname, locale);
  const spanishPath = getLocalizedPath(router.pathname, "es");
  const englishPath = getLocalizedPath(router.pathname, "en");
  const canonicalUrl = siteUrl ? `${siteUrl}${localizedPath}` : undefined;
  const manifestPath =
    locale === "en"
      ? "/Assets/favicon/site-en.webmanifest"
      : "/Assets/favicon/site.webmanifest";

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="author" content="Sebastian Giraldo" />
      <meta name="robots" content="index, follow" />
      <meta
        property="og:locale"
        content={locale === "en" ? "en_US" : "es_CO"}
      />
      <meta
        property="og:locale:alternate"
        content={locale === "en" ? "es_CO" : "en_US"}
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sebastian Giraldo" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <link rel="manifest" href={manifestPath} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {siteUrl && (
        <>
          <link rel="alternate" hrefLang="es" href={`${siteUrl}${spanishPath}`} />
          <link rel="alternate" hrefLang="en" href={`${siteUrl}${englishPath}`} />
          <link
            rel="alternate"
            hrefLang="x-default"
            href={`${siteUrl}${spanishPath}`}
          />
        </>
      )}
    </Head>
  );
}

export default SEO;
