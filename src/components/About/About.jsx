import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import aboutImage from "../../../public/Assets/about.png";
import { useTranslation } from "../../i18n/useTranslation";
import Aboutcard from "./AboutCard";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";

function About() {
  const { copy } = useTranslation();

  return (
    <Container fluid className="about-section">
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 className="about-heading">
              {copy.about.titlePrefix}{" "}
              <strong className="orange">{copy.about.titleHighlight}</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col md={5} className="about-img">
            <Image
              src={aboutImage}
              alt={copy.about.imageAlt}
              className="img-fluid"
            />
          </Col>
        </Row>
        <h2 className="project-heading">
          {copy.about.skillsTitlePrefix}{" "}
          <strong className="orange">{copy.about.skillsTitleHighlight}</strong>
        </h2>

        <Techstack />

        <h2 className="project-heading">
          <strong className="orange">{copy.about.toolsTitleHighlight}</strong>{" "}
          {copy.about.toolsTitleSuffix}
        </h2>
        <Toolstack />
      </Container>
    </Container>
  );
}

export default About;
