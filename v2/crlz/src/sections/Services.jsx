import {
  Code2,
  Boxes,
  Globe2,
  Smartphone,
  Server,
  Sparkles,
  Database,
  CloudCog,
  Workflow,
  Compass,
} from "lucide-react";
import { services } from "../data/services";
import SectionHeading from "../components/shared/SectionHeading";

const icons = {
  Code2,
  Boxes,
  Globe2,
  Smartphone,
  Server,
  Sparkles,
  Database,
  CloudCog,
  Workflow,
  Compass,
};

export default function Services() {
  return (
    <section id="services" className="section section--dark services">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Engineering services, from architecture to production."
          intro="A complete set of software capabilities delivered as focused engagements or as a single end-to-end build."
        />
        <div className="services__grid">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article
                key={s.id}
                className={`svc ${s.span === "wide" ? "svc--wide" : ""}`}
              >
                <span className="svc__icon">
                  <Icon size={22} />
                </span>
                <h3 className="svc__title">{s.title}</h3>
                <p className="svc__desc">{s.description}</p>
                <ul className="svc__caps">
                  {s.capabilities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
