import Button from "react-bootstrap/Button";
import { Col, Container, Row } from "react-bootstrap";
import {
  FiAward,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { useTranslation } from "../../i18n/useTranslation";

const GITHUB_URL = "https://github.com/cattho";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/juan-sebastian-giraldo-varon-cattho/";

const projectLinks = {
  catalogo: [
    { type: "code", href: "https://github.com/cattho/digital-catalog" },
    { type: "demo", href: "https://digital-catalog.cattho.workers.dev" },
  ],
  playground: [
    { type: "code", href: "https://github.com/cattho/playgroundCode" },
    { type: "demo", href: "https://playground-code.vercel.app" },
  ],
};

function ResumeNew() {
  const { copy } = useTranslation();
  const resume = copy.resume;
  const cvPath = resume.filePath;
  const email = resume.contacts.email;
  const phoneHref = `tel:${resume.contacts.phone.replace(/[^+\d]/g, "")}`;

  return (
    <Container fluid className="resume-section">
      <Row className="justify-content-center">
        <Col xs={12} lg={10} xl={9} className="resume-header">
          <h1>{resume.title}</h1>
          <p className="resume-intro">{resume.description}</p>
          <div className="resume-actions">
            <Button
              variant="primary"
              href={cvPath}
              download={resume.downloadName}
            >
              <FiDownload aria-hidden="true" /> {resume.download}
            </Button>
            <Button
              variant="outline-primary"
              href={cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-open-button"
            >
              <FiExternalLink aria-hidden="true" /> {resume.open}
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="resume justify-content-center">
        <Col xs={12}>
          <article className="resume-sheet" aria-labelledby="resume-name">
            <header className="resume-top">
              <div className="resume-identity">
                <h2 id="resume-name">{resume.name}</h2>
                <p className="resume-role">{resume.role}</p>
              </div>

              <div className="resume-top-aside">
                <ul className="resume-contact" aria-label={resume.contacts.aria}>
                  <li>
                    <FiMapPin aria-hidden="true" />
                    <span>{resume.contacts.location}</span>
                  </li>
                  <li>
                    <FiMail aria-hidden="true" />
                    <a href={`mailto:${email}`}>{email}</a>
                  </li>
                  <li>
                    <FiPhone aria-hidden="true" />
                    <a href={phoneHref}>{resume.contacts.phone}</a>
                  </li>
                </ul>

                <ul
                  className="resume-profile-links"
                  aria-label={resume.contacts.profilesAria}
                >
                  <li>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub aria-hidden="true" /> GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiLinkedin aria-hidden="true" /> LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </header>

            <section className="resume-summary">
              <h3 className="resume-block-title">
                <span className="resume-block-icon">
                  <FiUser aria-hidden="true" />
                </span>
                {resume.summary.title}
              </h3>
              <p>{resume.summary.text}</p>
            </section>

            <div className="resume-grid">
              <div className="resume-column resume-column-main">
                <section className="resume-block">
                  <h3 className="resume-block-title">
                    <span className="resume-block-icon">
                      <FiBriefcase aria-hidden="true" />
                    </span>
                    {resume.experience.title}
                  </h3>

                  <div className="resume-timeline">
                    {resume.experience.items.map((job) => (
                      <article
                        key={`${job.role}-${job.period}`}
                        className="resume-entry"
                      >
                        <div className="resume-entry-head">
                          <div>
                            <h4>{job.role}</h4>
                            {job.company && (
                              <p className="resume-entry-org">{job.company}</p>
                            )}
                          </div>
                          <p className="resume-entry-meta">
                            <span>{job.period}</span>
                            <span>{job.location}</span>
                          </p>
                        </div>
                        <ul className="resume-bullets">
                          {job.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="resume-block">
                  <h3 className="resume-block-title">
                    <span className="resume-block-icon">
                      <FiCode aria-hidden="true" />
                    </span>
                    {resume.projects.title}
                  </h3>

                  <div className="resume-projects">
                    {resume.projects.items.map((project) => {
                      const links = projectLinks[project.id] || [];

                      return (
                        <article key={project.id} className="resume-project">
                          <div className="resume-project-head">
                            <h4>{project.name}</h4>
                            <ul
                              className="resume-tech"
                              aria-label={`${resume.projects.technologiesAria} ${project.name}`}
                            >
                              {project.technologies.map((technology) => (
                                <li key={technology}>{technology}</li>
                              ))}
                            </ul>
                          </div>

                          <ul className="resume-bullets">
                            {project.highlights.map((highlight) => (
                              <li key={highlight}>{highlight}</li>
                            ))}
                          </ul>

                          {links.length > 0 && (
                            <div className="resume-project-links">
                              {links.map(({ type, href }) => {
                                const Icon =
                                  type === "code" ? FiGithub : FiExternalLink;
                                const label = resume.links[type];

                                return (
                                  <a
                                    key={type}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${label}: ${project.name}`}
                                  >
                                    <Icon aria-hidden="true" /> {label}
                                  </a>
                                );
                              })}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              </div>

              <aside className="resume-column resume-column-side">
                <section className="resume-block">
                  <h3 className="resume-block-title">
                    <span className="resume-block-icon">
                      <FiLayers aria-hidden="true" />
                    </span>
                    {resume.skills.title}
                  </h3>

                  <div className="resume-skills">
                    {resume.skills.groups.map((group) => (
                      <div key={group.label} className="resume-skill-group">
                        <h4>{group.label}</h4>
                        <ul>
                          {group.items.map((skill) => (
                            <li key={skill}>{skill}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="resume-block">
                  <h3 className="resume-block-title">
                    <span className="resume-block-icon">
                      <FiAward aria-hidden="true" />
                    </span>
                    {resume.education.title}
                  </h3>

                  <ul className="resume-education">
                    {resume.education.items.map((item) => (
                      <li key={item.title}>
                        <span
                          className="resume-education-dot"
                          aria-hidden="true"
                        />
                        <div>
                          <h4>{item.title}</h4>
                          <p>
                            {[item.issuer, item.period]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </aside>
            </div>
          </article>
        </Col>
      </Row>
    </Container>
  );
}

export default ResumeNew;
