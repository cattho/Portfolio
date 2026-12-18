import { Container } from "react-bootstrap";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { useTranslation } from "../i18n/useTranslation";

const email = "jusegiraldo76@gmail.com";
const phone = "+573204453950";

function Footer() {
  const { copy } = useTranslation();
  const whatsappMessage = encodeURIComponent(copy.footer.whatsappMessage);

  return (
    <footer className="site-footer" id="contacto">
      <Container>
        <section className="contact-cta" aria-labelledby="contact-title">
          <p className="contact-eyebrow">{copy.footer.eyebrow}</p>
          <h2 id="contact-title">{copy.footer.title}</h2>
          <p className="contact-description">{copy.footer.description}</p>

          <div className="contact-actions">
            <a className="contact-button contact-button-primary" href={`mailto:${email}`}>
              <FiMail aria-hidden="true" />
              {copy.footer.email}
            </a>
            <a
              className="contact-button contact-button-secondary"
              href={`https://wa.me/573204453950?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.footer.whatsappAria}
            >
              <FaWhatsapp aria-hidden="true" />
              {copy.footer.whatsapp}
            </a>
          </div>

          <div className="contact-direct" aria-label={copy.footer.directContactAria}>
            <a href={`mailto:${email}`}>
              <FiMail aria-hidden="true" /> {email}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`tel:${phone}`}>
              <FiPhone aria-hidden="true" /> +57 320 445 3950
            </a>
          </div>
        </section>

        <div className="footer-bottom">
          <div className="footer-identity">
            <strong>Sebastian Giraldo</strong>
            <p>{copy.footer.identity}</p>
          </div>

          <ul className="footer-social-links" aria-label={copy.footer.socialAria}>
            <li>
              <a
                href="https://github.com/cattho"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.footer.githubAria}
              >
                <AiFillGithub aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/juan-sebastian-giraldo-varon-cattho/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.footer.linkedinAria}
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/jgato76/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.footer.instagramAria}
              >
                <AiFillInstagram aria-hidden="true" />
              </a>
            </li>
          </ul>

          <p className="footer-copyright">
            © {new Date().getFullYear()} Sebastian Giraldo
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
