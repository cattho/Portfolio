import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import aboutImage from "../../../public/Assets/about.png";
import Aboutcard from "./AboutCard";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";

function About() {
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
              Conoce <strong className="orange">quién soy</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col md={5} className="about-img">
            <Image
              src={aboutImage}
              alt="Ilustración de Sebastian trabajando en su espacio de desarrollo"
              className="img-fluid"
            />
          </Col>
        </Row>
        <h2 className="project-heading">
          Habilidades <strong className="orange">profesionales</strong>
        </h2>

        <Techstack />

        <h2 className="project-heading">
          <strong className="orange">Herramientas</strong> que uso
        </h2>
        <Toolstack />
      </Container>
    </Container>
  );
}

export default About;
