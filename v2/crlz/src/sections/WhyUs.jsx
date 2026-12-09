import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";
import {
  ShieldCheck,
  Gauge,
  Layers,
  Wrench,
  Palette,
  LifeBuoy,
} from "lucide-react";

const items = [
  {
    icon: Wrench,
    t: "Built around real requirements",
    d: "Solutions shaped by actual business needs, not templates.",
  },
  {
    icon: Layers,
    t: "Scalable architecture",
    d: "Systems designed to grow without fragile rewrites.",
  },
  {
    icon: Palette,
    t: "Responsive experiences",
    d: "Interfaces that work well on every screen and input.",
  },
  {
    icon: ShieldCheck,
    t: "Security-conscious development",
    d: "Access boundaries and data handling treated seriously.",
  },
  {
    icon: Gauge,
    t: "Performance optimisation",
    d: "Fast, efficient software users do not have to wait for.",
  },
  {
    icon: LifeBuoy,
    t: "Long-term support",
    d: "Maintenance and improvement after launch.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="section section--dark why">
      <div className="container">
        <SectionHeading
          eyebrow="Why work with us"
          title="Engineering principles, not slogans."
          intro="What our work is grounded in, every time."
        />
        <div className="why__grid">
          {items.map(({ icon: Icon, t, d }, i) => (
            <Reveal
              key={t}
              className="why__item"
              style={{ transitionDelay: `${i * 0.04}s` }}
            >
              <Icon size={20} className="why__icon" />
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
