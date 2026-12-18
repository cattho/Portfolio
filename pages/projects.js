import Projects from "../src/components/Projects/Projects";
import SEO from "../src/components/SEO";

export default function ProjectsPage() {
  return (
    <>
      <SEO
        title="Proyectos"
        description="Explora los proyectos web de Sebastian Giraldo: CatalogoYa, un MVP de catálogos y pedidos por WhatsApp con 15 usuarios actuales, y un playground de código con React."
      />
      <Projects />
    </>
  );
}
