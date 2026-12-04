import Head from "next/head";

const defaultDescription =
  "Portafolio de Sebastian Giraldo, desarrollador web especializado en JavaScript, React, Next.js y Node.js. Conoce sus proyectos y medios de contacto.";

function SEO({ title, description = defaultDescription }) {
  const pageTitle = title
    ? `${title} | Sebastian Giraldo`
    : "Sebastian Giraldo | Desarrollador Web";

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Sebastian Giraldo" />
      <meta name="robots" content="index, follow" />
      <meta property="og:locale" content="es_CO" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sebastian Giraldo" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
    </Head>
  );
}

export default SEO;
