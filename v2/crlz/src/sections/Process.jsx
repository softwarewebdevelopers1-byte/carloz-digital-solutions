import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";

const steps = [
  {
    n: "01",
    t: "Discovery",
    d: "Understand the business, users, requirements and challenges.",
  },
  {
    n: "02",
    t: "Strategy & Architecture",
    d: "Define the solution, system architecture, technology stack and implementation plan.",
  },
  {
    n: "03",
    t: "Design & Prototyping",
    d: "Develop user experiences, interfaces and system workflows.",
  },
  {
    n: "04",
    t: "Engineering",
    d: "Implement frontend, backend, integrations and business logic.",
  },
  {
    n: "05",
    t: "Testing & QA",
    d: "Validate security, performance, functionality and usability.",
  },
  {
    n: "06",
    t: "Deployment",
    d: "Deploy the solution and configure the production environment.",
  },
  {
    n: "07",
    t: "Continuous Improvement",
    d: "Maintenance, optimisation, updates and future enhancements.",
  },
];

export default function Process() {
  return (
    <section id="process" className="section section--paper process">
      <div className="container">
        <SectionHeading
          eyebrow="How we work"
          title="A deliberate process from problem to production."
          intro="Every stage has a clear purpose and a tangible output."
        />
        <ol className="process__list">
          {steps.map((s) => (
            <Reveal as="li" key={s.n} className="process__step">
              <span className="process__num">{s.n}</span>
              <h3 className="process__title">{s.t}</h3>
              <p className="process__desc">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
