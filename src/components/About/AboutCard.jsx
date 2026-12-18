import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import { useTranslation } from "../../i18n/useTranslation";

function AboutCard() {
  const { copy } = useTranslation();

  return (
    <Card className="quote-card-view">
      <Card.Body>
        <p className="about-biography">
          {copy.about.greeting}{" "}
          <span className="orange">Sebastian Giraldo</span>,{" "}
          {copy.about.locationPrefix}{" "}
          <span className="orange">{copy.about.location}</span>.
        </p>
        <p className="about-biography">{copy.about.biography}</p>
        <p className="about-biography">{copy.about.activitiesIntro}</p>
        <ul className="about-activities">
          {copy.about.activities.map((activity) => (
            <li className="about-activity" key={activity}>
              <ImPointRight aria-hidden="true" /> {activity}
            </li>
          ))}
        </ul>

        <blockquote className="about-quote">{copy.about.quote}</blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
