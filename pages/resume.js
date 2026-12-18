import Resume from "../src/components/Resume/ResumeNew";
import SEO from "../src/components/SEO";
import { useTranslation } from "../src/i18n/useTranslation";

export default function ResumePage() {
  const { copy } = useTranslation();

  return (
    <>
      <SEO
        title={copy.seo.resume.title}
        description={copy.seo.resume.description}
      />
      <Resume />
    </>
  );
}
