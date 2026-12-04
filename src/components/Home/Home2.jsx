import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import avatar from "../../../public/Assets/avatar.svg";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col
            md={8}
            className="home-about-description"
            data-testid="home-about-section"
          >
            <h2 className="home-about-title">
              DÉJAME CONTARTE <span className="orange">UN POCO</span> SOBRE MÍ
            </h2>
            <div className="home-about-body">
              <p>
                Soy desarrollador web y me gusta transformar ideas en
                aplicaciones funcionales, cuidando tanto la experiencia de uso
                como la calidad del código. 🚀
              </p>
              <p>
                Trabajo principalmente con <strong className="orange">JavaScript</strong>,{" "}
                <strong className="orange">React</strong>,{" "}
                <strong className="orange">Next.js</strong> y{" "}
                <strong className="orange">Node.js</strong>. Disfruto aprender,
                resolver problemas y construir soluciones que respondan a
                necesidades reales.
              </p>
            </div>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <Image
                src={avatar}
                className="img-fluid"
                alt="Avatar ilustrado de Sebastian Giraldo"
              />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
