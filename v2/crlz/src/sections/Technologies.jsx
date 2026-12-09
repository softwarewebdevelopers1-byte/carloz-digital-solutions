import { technologyGroups } from "../data/technologies";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";

export default function Technologies() {
  return (
    <section id="technologies" className="section section--light tech">
      <div className="container">
        <SectionHeading
          eyebrow="Technology"
          title="A focused ecosystem, chosen for reliability."
          intro="We use technologies that support long-term maintainability, security and performance."
        />
        <div className="tech__groups">
          {technologyGroups.map((g) => (
            <Reveal key={g.id} className="tech__group">
              <h3 className="tech__label">{g.label}</h3>
              <ul className="tech__items">
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
