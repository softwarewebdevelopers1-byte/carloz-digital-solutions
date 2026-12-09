import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { company } from "../../data/company";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { useActiveSection } from "../../hooks/useActiveSection";

const SECTION_IDS = [
  "home",
  "about",
  "services",
  "projects",
  "products",
  "process",
  "contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const active = useActiveSection(SECTION_IDS);
  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isHome = pathname === "/";
  const linkTo = (item) => (isHome ? `#${item.id}` : `/#${item.id}`);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      >
        <div className="container nav__inner">
          <Link to="/" className="brand" aria-label={`${company.name} home`}>
            <span className="brand__mark" aria-hidden="true">
              C
            </span>
            <span className="brand__text">
              <span className="brand__name">CARLOZ</span>
              <span className="brand__sub">DIGITAL SOLUTIONS</span>
            </span>
          </Link>

          <nav className="nav__desktop" aria-label="Primary">
            <ul>
              {company.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={linkTo(item)}
                    className={isHome && active === item.id ? "is-active" : ""}
                    aria-current={
                      isHome && active === item.id ? "true" : undefined
                    }
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={linkTo({ id: "contact" })}
            className="btn btn--primary nav__cta"
          >
            Start a Project
          </a>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul>
            {company.nav.map((item, i) => (
              <li
                key={item.id}
                style={{ transitionDelay: `${0.05 + i * 0.04}s` }}
              >
                <a href={linkTo(item)} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={linkTo({ id: "contact" })}
            className="btn btn--primary"
            onClick={() => setOpen(false)}
          >
            Start a Project
          </a>
        </nav>
      </div>
    </>
  );
}
