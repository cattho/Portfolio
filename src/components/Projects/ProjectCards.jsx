import Image from "next/image";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { useTranslation } from "../../i18n/useTranslation";

function ProjectCards({
  title,
  status,
  traction,
  description,
  highlights,
  technologies,
  imgPath,
  imgWidth,
  imgHeight,
  imgAlt,
  ghLink,
  demoLink,
}) {
  const { copy } = useTranslation();

  return (
    <Card className="project-card-view">
      <Image
        src={imgPath}
        width={imgWidth}
        height={imgHeight}
        alt={imgAlt}
        className="card-img-top"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{title}</Card.Title>
        {(status || traction) && (
          <div className="project-product-meta">
            {status && <span className="project-status">{status}</span>}
            {traction && <span className="project-traction">{traction}</span>}
          </div>
        )}
        <Card.Text>{description}</Card.Text>

        <ul className="project-highlights">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <ul
          className="project-technologies"
          aria-label={`${copy.projects.technologiesLabel} ${title}`}
        >
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <div className="project-actions mt-auto">
          <Button
            variant="primary"
            href={ghLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.projects.codeAria} ${title}`}
          >
            <BsGithub aria-hidden="true" /> {copy.projects.viewCode}
          </Button>
          {demoLink && (
            <Button
              variant="primary"
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.projects.demoAria} ${title}`}
            >
              <CgWebsite aria-hidden="true" /> {copy.projects.viewDemo}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
