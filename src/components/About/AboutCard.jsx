import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <p className="about-biography">
          Hola, soy <span className="orange">Sebastian Giraldo</span>, de{" "}
          <span className="orange">Ibagué, Colombia</span>.
        </p>
        <p className="about-biography">
          Desarrollo aplicaciones de forma autónoma y disfruto convertir
          necesidades concretas en soluciones web útiles. Mi trabajo se centra
          en JavaScript y su ecosistema, especialmente React, Next.js y Node.js.
        </p>
        <p className="about-biography">
          Además de desarrollar, me encanta dedicar tiempo a otras actividades:
        </p>
        <ul className="about-activities">
          <li className="about-activity">
            <ImPointRight aria-hidden="true" /> Aprender continuamente nuevas habilidades
          </li>
          <li className="about-activity">
            <ImPointRight aria-hidden="true" /> Jugar videojuegos
          </li>
          <li className="about-activity">
            <ImPointRight aria-hidden="true" /> Viajar
          </li>
        </ul>

        <blockquote className="about-quote">
          “La disciplina es la clave para transformar sueños en realidades
          tangibles”.
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
