import { ArrowUpRight, ExternalLink } from "lucide-react";
import SmartImage from "../shared/SmartImage";

export default function ProductCard({ product, index }) {
  const reverse = index % 2 === 1;
  return (
    <article
      className={`product product--${product.accent} ${reverse ? "product--reverse" : ""}`}
    >
      <div className="product__media">
        <SmartImage
          src={product.image}
          alt={product.imageAlt}
          className="product__img"
        />
        <span className="product__status">{product.status}</span>
      </div>
      <div className="product__body">
        <span className="product__kind">{product.kind}</span>
        <h3 className="product__name">{product.name}</h3>
        <p className="product__summary">{product.summary}</p>
        <p className="product__audience">
          <strong>Built for:</strong> {product.audience}
        </p>
        <ul className="product__caps">
          {product.capabilities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <ul className="product__tech">
          {product.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="btn-row">
          {product.url ? (
            <a
              href={product.url}
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {product.name} <ExternalLink size={15} />
            </a>
          ) : (
            <span className="btn btn--ghost" aria-disabled="true">
              Live link coming soon
            </span>
          )}
          <a href="#contact" className="btn btn--ghost">
            Discuss this product <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}
