import { Col, Row } from "react-bootstrap";
import {
  DiGit,
  DiJavascript1,
  DiMongodb,
  DiNodejs,
  DiPython,
  DiReact,
} from "react-icons/di";
import { SiFirebase, SiNextdotjs } from "react-icons/si";
import { useTranslation } from "../../i18n/useTranslation";

const technologies = [
  { name: "JavaScript", Icon: DiJavascript1 },
  { name: "Node.js", Icon: DiNodejs },
  { name: "React", Icon: DiReact },
  { name: "MongoDB", Icon: DiMongodb },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Git", Icon: DiGit },
  { name: "Firebase", Icon: SiFirebase },
  { name: "Python", Icon: DiPython },
];

function Techstack() {
  const { copy } = useTranslation();

  return (
    <Row className="stack-list" aria-label={copy.about.techStackAria}>
      {technologies.map(({ name, Icon }) => (
        <Col xs={6} sm={4} md={3} lg={2} key={name} className="tech-icon-col">
          <div className="tech-icons">
            <Icon aria-hidden="true" />
            <span className="tech-label">{name}</span>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
