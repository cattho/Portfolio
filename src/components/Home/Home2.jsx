import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import avatar from "../../../public/Assets/avatar.svg";
import { useTranslation } from "../../i18n/useTranslation";

function Home2() {
  const { copy } = useTranslation();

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
              {copy.home.aboutTitlePrefix}{" "}
              <span className="orange">{copy.home.aboutTitleHighlight}</span>{" "}
              {copy.home.aboutTitleSuffix}
            </h2>
            <div className="home-about-body">
              <p>{copy.home.aboutParagraph1}</p>
              <p>
                {copy.home.aboutTechPrefix}{" "}
                <strong className="orange">JavaScript</strong>,{" "}
                <strong className="orange">React</strong>,{" "}
                <strong className="orange">Next.js</strong>{" "}
                {copy.home.technologyConjunction}{" "}
                <strong className="orange">Node.js</strong>.{" "}
                {copy.home.aboutTechSuffix}
              </p>
            </div>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <Image
                src={avatar}
                className="img-fluid"
                alt={copy.home.avatarAlt}
              />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
