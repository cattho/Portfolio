import Home from "../src/components/Home/Home";
import SEO from "../src/components/SEO";
import { useTranslation } from "../src/i18n/useTranslation";

export default function HomePage() {
  const { copy } = useTranslation();

  return (
    <>
      <SEO description={copy.seo.home.description} />
      <Home />
    </>
  );
}
