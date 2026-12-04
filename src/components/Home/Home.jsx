import Image from "next/image";
import Link from "next/link";
import { Col, Container, Row } from "react-bootstrap";
import homeMain from "../../../public/Assets/home-main.svg";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <p className="heading" data-testid="greeting">
                ¡Hola a todos!{" "}
                <span className="wave" role="img" aria-label="Mano saludando">
                  👋🏻
                </span>
              </p>

              <h1 className="heading-name">
                Soy
                <strong className="main-name"> SEBASTIAN GIRALDO</strong>
              </h1>

              <p className="home-intro">
                Desarrollo aplicaciones web funcionales y experiencias claras
                con JavaScript, React, Next.js y Node.js.
              </p>

              <div className="home-typewriter">
                <Type />
              </div>

              <div className="hero-actions">
                <Link className="hero-button hero-button-primary" href="/projects">
                  Ver mis proyectos
                </Link>
                <a className="hero-button hero-button-secondary" href="#contacto">
                  Contactarme
                </a>
              </div>
            </Col>

            <Col md={5} className="home-main-image">
              <Image
                src={homeMain}
                alt="Ilustración de un desarrollador trabajando en una aplicación web"
                className="home-illustration"
                priority
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
