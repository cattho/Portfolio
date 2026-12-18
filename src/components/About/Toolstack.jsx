import { Col, Row } from "react-bootstrap";
import { DiVisualstudio } from "react-icons/di";
import { FaSlack, FaWindows } from "react-icons/fa";
import { SiPostman, SiVercel } from "react-icons/si";
import { useTranslation } from "../../i18n/useTranslation";

const tools = [
  { name: "Windows", Icon: FaWindows },
  { name: "Visual Studio", Icon: DiVisualstudio },
  { name: "Postman", Icon: SiPostman },
  { name: "Slack", Icon: FaSlack },
  { name: "Vercel", Icon: SiVercel },
];

function Toolstack() {
  const { copy } = useTranslation();

  return (
    <Row className="stack-list" aria-label={copy.about.toolStackAria}>
      {tools.map(({ name, Icon }) => (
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

export default Toolstack;
