import { useMemo, useState } from "react";
import { projects, projectCategories } from "../data/projects";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilters from "../components/projects/ProjectFilters";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";

export default function FeaturedProjects() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCat = active === "All" || p.category === active;
      const inQuery =
        !q ||
        [
          p.title,
          p.subtitle,
          p.shortDescription,
          ...(p.tags || []),
          ...(p.technologies || []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return inCat && inQuery;
    });
  }, [active, query]);

  return (
    <section id="projects" className="section section--paper projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Products and systems we designed and built."
          intro="Explore case studies from our own products and engineering work. Filter by category or search by technology."
        />
        <ProjectFilters
          categories={projectCategories}
          active={active}
          onChange={setActive}
          query={query}
          onQuery={setQuery}
        />
        {filtered.length === 0 ? (
          <p className="projects__empty">
            No projects match your search. Try another category or keyword.
          </p>
        ) : (
          <div className="projects__grid">
            {filtered.map((p) => (
              <Reveal key={p.id}>
                <ProjectCard project={p} featured={p.featured} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
