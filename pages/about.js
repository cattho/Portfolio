import About from "../src/components/About/About";
import SEO from "../src/components/SEO";
import { useTranslation } from "../src/i18n/useTranslation";

export default function AboutPage() {
  const { copy } = useTranslation();

  return (
    <>
      <SEO
        title={copy.seo.about.title}
        description={copy.seo.about.description}
      />
      <About />
    </>
  );
}
