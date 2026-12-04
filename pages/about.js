import About from "../src/components/About/About";
import SEO from "../src/components/SEO";

export default function AboutPage() {
  return (
    <>
      <SEO
        title="Sobre mí"
        description="Conoce a Sebastian Giraldo, desarrollador web de Ibagué, Colombia, sus habilidades técnicas y las herramientas que utiliza."
      />
      <About />
    </>
  );
}
