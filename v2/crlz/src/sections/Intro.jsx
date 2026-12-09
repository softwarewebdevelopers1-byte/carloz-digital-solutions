import Reveal from "../components/shared/Reveal";
import { company } from "../data/company";

export default function Intro() {
  return (
    <section id="about" className="section section--light intro">
      <div className="container intro__grid">
        <div className="intro__left">
          <Reveal>
            <span className="eyebrow">Who we are</span>
          </Reveal>
          <Reveal>
            <h2 className="intro__title">
              A software engineering company built around{" "}
              <em>real business systems.</em>
            </h2>
          </Reveal>
        </div>
        <div className="intro__right">
          <Reveal>
            <p className="intro__lead">
              {company.description} We work from requirements and architecture
              through to production deployment and ongoing maintenance.
            </p>
          </Reveal>
          <Reveal>
            <p>
              We build what businesses actually need: dependable systems with
              clear data models, secure access boundaries and interfaces people
              can use confidently. Engineering quality is not decoration — it is
              what keeps a product reliable years after launch.
            </p>
          </Reveal>
          <div className="intro__stats">
            <div>
              <strong>Own products</strong>
              <span>Lernesis · Hostelix</span>
            </div>
            <div>
              <strong>End-to-end</strong>
              <span>Discovery to deployment</span>
            </div>
            <div>
              <strong>Architecture-first</strong>
              <span>Designed to scale</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
