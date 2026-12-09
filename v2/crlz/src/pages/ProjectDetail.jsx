import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "../data/projects";
import SmartImage from "../components/shared/SmartImage";
import Reveal from "../components/shared/Reveal";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) document.title = `${project.title} — Carloz Digital Solutions`;
    return () => {
      document.title =
        "Carloz Digital Solutions — Software Engineering & Digital Products";
    };
  }, [project]);

  if (!project) {
    return (
      <div className="container page-pad">
        <h1>Project not found</h1>
        <p>This case study does not exist.</p>
        <Link to="/" className="btn btn--ghost">
          Return home
        </Link>
      </div>
    );
  }

  const related = projects.filter((p) => p.slug !== slug).slice(0, 2);
  const sections = [
    ["Overview", project.fullDescription],
    ["The problem", project.challenges],
    ["Objectives", project.objectives],
    ["Our approach", project.approach],
    ["System capabilities", project.features],
    ["Architectural decisions", project.architectureNotes],
    ["Challenges", project.challenges],
    ["Solutions", project.solutions],
    ["Outcomes", project.outcomes],
  ];

  return (
    <article className="case-study">
      <div className="container case-study__top">
        <Link to="/#projects" className="back-link">
          <ArrowLeft size={16} /> All projects
        </Link>
        <span className="proj-card__cat">
          {project.category} · {project.year}
        </span>
        <h1>{project.title}</h1>
        <p className="case-study__sub">{project.subtitle}</p>
        <div className="case-study__meta">
          {project.status && <span className="pill">{project.status}</span>}
          {project.technologies.map((t) => (
            <span className="pill" key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="case-study__links">
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live project <ExternalLink size={15} />
            </a>
          )}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              className="btn btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Repository <Github size={15} />
            </a>
          )}
        </div>
      </div>

      <div className="container case-study__hero">
        <SmartImage
          src={project.heroImage}
          alt={`${project.title} hero image`}
          loading="eager"
        />
      </div>

      <div className="container case-study__body">
        {sections.map(([label, content]) =>
          content ? (
            <Reveal key={label} className="case-study__block">
              <h2>{label}</h2>
              {Array.isArray(content) ? (
                <ul>
                  {content.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              ) : (
                <p>{content}</p>
              )}
            </Reveal>
          ) : null,
        )}

        {project.gallery?.length > 0 && (
          <Reveal className="case-study__gallery">
            <h2>Gallery</h2>
            <div className="case-study__shots">
              {project.gallery.map((img) => (
                <figure key={img.url}>
                  <SmartImage src={img.url} alt={img.alt} />
                  <figcaption>{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {related.length > 0 && (
        <section className="case-study__related section section--dark">
          <div className="container">
            <h2>Related projects</h2>
            <div className="projects__grid">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/projects/${p.slug}`}
                  className="related-card"
                >
                  <SmartImage src={p.thumbnail} alt={p.title} />
                  <span>{p.category}</span>
                  <h3>{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
