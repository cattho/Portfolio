import Resume from "../src/components/Resume/ResumeNew";
import SEO from "../src/components/SEO";

export default function ResumePage() {
  return (
    <>
      <SEO
        title="Currículum"
        description="Consulta y descarga el currículum de Sebastian Giraldo, desarrollador web especializado en JavaScript, React, Next.js y Node.js."
      />
      <Resume />
    </>
  );
}
