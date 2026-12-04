import { Container } from "react-bootstrap";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";

const email = "jusegiraldo76@gmail.com";
const phone = "+573204453950";
const whatsappMessage = encodeURIComponent(
  "Hola Sebastian, vi tu portafolio y me gustaría hablar contigo."
);

function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <Container>
        <section className="contact-cta" aria-labelledby="contact-title">
          <p className="contact-eyebrow">Contacto</p>
          <h2 id="contact-title">¿Tienes un proyecto en mente?</h2>
          <p className="contact-description">
            Si quieres crear una solución web o simplemente conversar sobre una
            idea, escríbeme. Me encantará conocerla.
          </p>

          <div className="contact-actions">
            <a className="contact-button contact-button-primary" href={`mailto:${email}`}>
              <FiMail aria-hidden="true" />
              Enviar un correo
            </a>
            <a
              className="contact-button contact-button-secondary"
              href={`https://wa.me/573204453950?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar con Sebastian por WhatsApp"
            >
              <FaWhatsapp aria-hidden="true" />
              Hablemos por WhatsApp
            </a>
          </div>

          <div className="contact-direct" aria-label="Datos de contacto directo">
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
            <p>Desarrollo web con React, Next.js y Node.js.</p>
          </div>

          <ul className="footer-social-links" aria-label="Redes sociales">
            <li>
              <a
                href="https://github.com/cattho"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar el GitHub de Sebastian"
              >
                <AiFillGithub aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/juan-sebastian-giraldo-varon-cattho/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar el LinkedIn de Sebastian"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/jgato76/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar el Instagram de Sebastian"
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
