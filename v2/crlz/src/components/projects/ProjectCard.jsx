import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "../shared/SmartImage";

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`proj-card ${featured ? "proj-card--featured" : ""}`}>
      <Link
        to={`/projects/${project.slug}`}
        className="proj-card__link"
        aria-label={`View ${project.title} case study`}
      >
        <div className="proj-card__media">
          <SmartImage
            src={project.thumbnail}
            alt={`${project.title} — ${project.subtitle}`}
            className="proj-card__img"
          />
          {project.featured && (
            <span className="proj-card__badge">Featured</span>
          )}
          <span className="proj-card__arrow">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="proj-card__body">
          <span className="proj-card__cat">
            {project.category} · {project.year}
          </span>
          <h3 className="proj-card__title">{project.title}</h3>
          <p className="proj-card__desc">{project.shortDescription}</p>
          <ul className="proj-card__tags">
            {project.technologies.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
