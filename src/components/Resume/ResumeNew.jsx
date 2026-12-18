import Button from "react-bootstrap/Button";
import { Col, Container, Row } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import { BiLinkExternal } from "react-icons/bi";
import { useTranslation } from "../../i18n/useTranslation";

function ResumeNew() {
  const { copy } = useTranslation();
  const cvPath = copy.resume.filePath;

  return (
    <Container fluid className="resume-section">
      <Row className="justify-content-center">
        <Col xs={12} className="resume-header">
          <h1>{copy.resume.title}</h1>
          <p>{copy.resume.description}</p>
          <div className="resume-actions">
            <Button
              variant="primary"
              href={cvPath}
              download={copy.resume.downloadName}
            >
              <AiOutlineDownload aria-hidden="true" /> {copy.resume.download}
            </Button>
            <Button
              variant="outline-primary"
              href={cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-open-button"
            >
              <BiLinkExternal aria-hidden="true" /> {copy.resume.open}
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
          aria-label={copy.resume.pdfAria}
        >
          <p>
            {copy.resume.fallbackPrefix}{" "}
            <a href={cvPath} download={copy.resume.downloadName}>
              {copy.resume.fallbackLink}
            </a>
            {copy.resume.fallbackSuffix}
          </p>
        </object>
      </Row>
    </Container>
  );
}

export default ResumeNew;
