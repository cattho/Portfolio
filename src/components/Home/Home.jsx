import Image from "next/image";
import Link from "next/link";
import { Col, Container, Row } from "react-bootstrap";
import homeMain from "../../../public/Assets/home-main.svg";
import { useTranslation } from "../../i18n/useTranslation";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  const { copy } = useTranslation();

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <p className="heading" data-testid="greeting">
                {copy.home.greeting}{" "}
                <span
                  className="wave"
                  role="img"
                  aria-label={copy.home.waveLabel}
                >
                  👋🏻
                </span>
              </p>

              <h1 className="heading-name">
                {copy.home.nameIntro}
                <strong className="main-name"> SEBASTIAN GIRALDO</strong>
              </h1>

              <p className="home-intro">{copy.home.intro}</p>

              <div className="home-typewriter">
                <Type />
              </div>

              <div className="hero-actions">
                <Link className="hero-button hero-button-primary" href="/projects">
                  {copy.home.viewProjects}
                </Link>
                <a className="hero-button hero-button-secondary" href="#contacto">
                  {copy.home.contact}
                </a>
              </div>
            </Col>

            <Col md={5} className="home-main-image">
              <Image
                src={homeMain}
                alt={copy.home.heroImageAlt}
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
