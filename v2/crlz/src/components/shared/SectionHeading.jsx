import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}) {
  return (
    <header
      className={`sec-head sec-head--${align} ${light ? "sec-head--light" : ""}`}
    >
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal>
        <h2 className="sec-head__title">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal>
          <p className="sec-head__intro">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
