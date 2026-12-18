import { Col, Container, Row } from "react-bootstrap";
import ProjectCard from "./ProjectCards";

const projects = [
  {
    title: "Code Playground",
    description:
      "Playground interactivo para experimentar con HTML, CSS y JavaScript desde el navegador, sin necesidad de configurar un entorno local.",
    highlights: [
      "Edición y vista previa de código en tiempo real.",
      "Editor Monaco, con una experiencia similar a Visual Studio Code.",
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Monaco Editor"],
    imgPath: "/Assets/Projects/project-code-playground.svg",
    imgWidth: 800,
    imgHeight: 619,
    imgAlt: "Ilustración del proyecto Code Playground",
    ghLink: "https://github.com/cattho/playgroundCode",
    demoLink: "https://playground-code.vercel.app",
  },
  {
    title: "CatalogoYa — Catálogo digital",
    status: "MVP en producción",
    traction: "15 usuarios actuales",
    description:
      "Producto web para que pequeños negocios creen su catálogo, administren productos y reciban pedidos organizados a través de WhatsApp.",
    highlights: [
      "Autenticación y administración de productos.",
      "Panel administrativo y gestión de datos con Supabase.",
      "Pedidos preparados para enviarse por WhatsApp.",
    ],
    technologies: ["React Router 7", "TypeScript", "Supabase"],
    imgPath: "/Assets/Projects/project-digital-store.svg",
    imgWidth: 960,
    imgHeight: 556,
    imgAlt: "Ilustración del proyecto CatalogoYa",
    ghLink: "https://github.com/cattho/digital-catalog",
    demoLink: "https://digital-catalog.cattho.workers.dev",
  },
];

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          Proyectos <strong className="orange">seleccionados</strong>
        </h1>
        <p className="projects-intro">
          Una selección de aplicaciones en las que he trabajado, con sus
          funcionalidades principales, tecnologías y enlaces para explorarlas.
        </p>
        <Row className="projects-grid">
          {projects.map((project) => (
            <Col md={6} lg={5} key={project.title} className="project-card d-flex">
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
