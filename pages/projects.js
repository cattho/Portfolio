import Projects from "../src/components/Projects/Projects";
import SEO from "../src/components/SEO";
import { useTranslation } from "../src/i18n/useTranslation";

export default function ProjectsPage() {
  const { copy } = useTranslation();

  return (
    <>
      <SEO
        title={copy.seo.projects.title}
        description={copy.seo.projects.description}
      />
      <Projects />
    </>
  );
}
