import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { company } from "../../data/company";
import { products } from "../../data/products";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand__mark" aria-hidden="true">
            C
          </span>
          <div>
            <p className="footer__name">CARLOZ DIGITAL SOLUTIONS</p>
            <p className="footer__desc">{company.tagline}</p>
          </div>
        </div>

        <div className="footer__cols">
          <div>
            <h4>Navigate</h4>
            <ul>
              {company.nav.map((n) => (
                <li key={n.id}>
                  <a href={`/#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              {products.map((p) => (
                <li key={p.id}>
                  <Link to={`/#products`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={company.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={company.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <button
            type="button"
            className="footer__top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
