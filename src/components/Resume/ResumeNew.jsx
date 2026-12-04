import Button from "react-bootstrap/Button";
import { Col, Container, Row } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import { BiLinkExternal } from "react-icons/bi";

function ResumeNew() {
  const cvPath = "/Assets/Cv-Juan-Sebastian-Giraldo-Varon-frontendjr.pdf";

  return (
    <Container fluid className="resume-section">
      <Row className="justify-content-center">
        <Col xs={12} className="resume-header">
          <h1>Currículum</h1>
          <p>Consulta mi experiencia o descarga el documento en formato PDF.</p>
          <div className="resume-actions">
            <Button
              variant="primary"
              href={cvPath}
              download="CV-Sebastian-Giraldo.pdf"
            >
              <AiOutlineDownload aria-hidden="true" /> Descargar CV
            </Button>
            <Button
              variant="outline-primary"
              href={cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-open-button"
            >
              <BiLinkExternal aria-hidden="true" /> Abrir en otra pestaña
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="resume d-flex justify-content-center">
        <object
          data={cvPath}
          type="application/pdf"
          width="100%"
          height="800px"
          className="resume-viewer"
          aria-label="Currículum de Sebastian Giraldo en formato PDF"
        >
          <p>
            Tu navegador no puede mostrar el PDF directamente. Puedes{" "}
            <a href={cvPath} download="CV-Sebastian-Giraldo.pdf">
              descargar el currículum aquí
            </a>
            .
          </p>
        </object>
      </Row>
    </Container>
  );
}

export default ResumeNew;
