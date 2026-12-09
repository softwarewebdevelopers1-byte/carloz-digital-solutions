import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company } from "../../data/company";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">
            Software Engineering · Digital Products
          </span>
          <h1 id="hero-title" className="hero__title">
            Engineering digital products that <em>move businesses</em> forward.
          </h1>
          <p className="hero__lead">
            {company.name} designs, engineers and deploys modern software
            products, SaaS platforms and intelligent business systems — from
            architecture to production.
          </p>
          <div className="btn-row hero__actions">
            <a href="#projects" className="btn btn--primary">
              Explore Our Work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Start a Project <ArrowUpRight size={16} />
            </a>
          </div>
          <dl className="hero__meta">
            <div>
              <dt>Focus</dt>
              <dd>SaaS · Web · AI</dd>
            </div>
            <div>
              <dt>Approach</dt>
              <dd>Architecture-first</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>End-to-end</dd>
            </div>
          </dl>
        </div>

        <svg className="art" viewBox="0 0 400 400" aria-hidden="true">
          {[
            [70, 90, 200, 200],
            [330, 80, 200, 200],
            [60, 320, 200, 200],
            [340, 310, 200, 200],
            [200, 40, 200, 200],
            [200, 360, 200, 200],
          ].map(([x, y, cx, cy], i) => (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={cx}
              y2={cy}
              className="ln"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
          {[
            [70, 90],
            [330, 80],
            [60, 320],
            [340, 310],
            [200, 40],
            [200, 360],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect
                x={x - 18}
                y={y - 12}
                width="36"
                height="24"
                rx="3"
                className="nd"
              />
              <circle cx={x} cy={y} r="3" className="dot" />
            </g>
          ))}
          <rect
            x="140"
            y="140"
            width="120"
            height="120"
            rx="6"
            className="core"
          />
          <text x="200" y="207" textAnchor="middle" className="ct">
            C/
          </text>
        </svg>
      </div>
    </section>
  );
}
