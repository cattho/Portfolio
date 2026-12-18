import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "../../i18n/useTranslation";
import ProjectCard from "./ProjectCards";

const projects = [
  {
    id: "codePlayground",
    technologies: ["React", "Vite", "Tailwind CSS", "Monaco Editor"],
    imgPath: "/Assets/Projects/project-code-playground.svg",
    imgWidth: 800,
    imgHeight: 619,
    ghLink: "https://github.com/cattho/playgroundCode",
    demoLink: "https://playground-code.vercel.app",
  },
  {
    id: "catalogoYa",
    technologies: ["React Router 7", "TypeScript", "Supabase"],
    imgPath: "/Assets/Projects/project-digital-store.svg",
    imgWidth: 960,
    imgHeight: 556,
    ghLink: "https://github.com/cattho/digital-catalog",
    demoLink: "https://digital-catalog.cattho.workers.dev",
  },
];

function Projects() {
  const { copy } = useTranslation();

  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          {copy.projects.titlePrefix}{" "}
          <strong className="orange">{copy.projects.titleHighlight}</strong>
        </h1>
        <p className="projects-intro">{copy.projects.intro}</p>
        <Row className="projects-grid">
          {projects.map((project) => (
            <Col md={6} lg={5} key={project.id} className="project-card d-flex">
              <ProjectCard
                {...project}
                {...copy.projects.items[project.id]}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
