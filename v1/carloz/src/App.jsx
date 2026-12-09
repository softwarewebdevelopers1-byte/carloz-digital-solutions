import { useEffect, useMemo, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
  Mail,
  MessageCircle,
  ExternalLink,
  Github,
} from "lucide-react";
import { company } from "./data/company";
import { services } from "./data/services";
import { technologies, process } from "./data/technologies";
import { projects, categories } from "./data/projects";

const useHash = () => {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const f = () => setH(location.hash);
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h;
};
const useReveal = (dep) =>
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting &&
            (e.target.classList.add("in"), io.unobserve(e.target)),
        ),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".rv:not(.in)").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [dep]);

const Img = ({ src, alt, className }) => {
  const [bad, setBad] = useState(false);
  if (!src || bad)
    return (
      <div className={`ph ${className || ""}`} role="img" aria-label={alt}>
        <span>{alt}</span>
      </div>
    );
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setBad(true)}
    />
  );
};
const Logo = () => (
  <a href="#/" className="logo" aria-label="Carloz Digital Solutions home">
    <b>CARLOZ</b>
    <span>DIGITAL SOLUTIONS</span>
  </a>
);
const links = [
  ["Home", "#/"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Products", "#products"],
  ["Process", "#process"],
  ["Contact", "#contact"],
];

function Nav() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("#/");
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  });
  return (
    <header className="nav">
      <Logo />
      <nav className={open ? "menu open" : "menu"} aria-label="Primary">
        {links.map(([l, h]) => (
          <a
            key={h}
            href={h}
            className={active === h ? "on" : ""}
            onClick={() => setOpen(false)}
          >
            {l}
          </a>
        ))}
        <a className="btn sm" href="#contact" onClick={() => setOpen(false)}>
          Start a project
        </a>
      </nav>
      <button
        className="burger"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

const HeroArt = () => (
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
    <rect x="140" y="140" width="120" height="120" rx="6" className="core" />
    <text x="200" y="207" textAnchor="middle" className="ct">
      C/
    </text>
  </svg>
);

function Hero() {
  return (
    <section id="" className="hero">
      <div className="wrap hero-g">
        <div>
          <p className="eyebrow">Software engineering company</p>
          <h1>
            Engineering digital products that <em>move businesses</em> forward.
          </h1>
          <p className="lead">
            Carloz Digital Solutions designs, develops and deploys modern
            software products and intelligent digital systems.
          </p>
          <div className="row">
            <a className="btn" href="#projects">
              Explore Our Work <ArrowUpRight size={18} />
            </a>
            <a className="btn ghost" href="#contact">
              Start a Project
            </a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}

const About = () => (
  <section id="about" className="light">
    <div className="wrap about rv">
      <h2>We build the systems businesses run on.</h2>
      <div>
        <p>
          Carloz Digital Solutions is a software company that designs,
          engineers, deploys and maintains digital products, and develops its
          own independent products.
        </p>
        <p>
          We treat engineering quality as the product: clear architecture,
          maintainable code and interfaces people can use without training.
          Ideas become working software through disciplined, practical steps.
        </p>
      </div>
    </div>
  </section>
);

function Services() {
  const [o, setO] = useState(0);
  return (
    <section id="services">
      <div className="wrap">
        <p className="eyebrow">Services</p>
        <h2 className="rv">What we build</h2>
        <ul className="svc">
          {services.map((s, i) => (
            <li key={s.title} className={`rv ${o === i ? "open" : ""}`}>
              <button
                aria-expanded={o === i}
                onClick={() => setO(i)}
                onMouseEnter={() =>
                  matchMedia("(hover:hover)").matches && setO(i)
                }
              >
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <span className="st">{s.title}</span>
                <ArrowUpRight size={20} />
              </button>
              <div className="sb">
                <p>{s.text}</p>
                <div className="chips">
                  {s.caps.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Card({ p }) {
  return (
    <a className="card rv" href={`#/project/${p.slug}`}>
      <div className="im">
        <Img src={p.thumbnail} alt={`${p.title} cover`} />
        {p.featured && <span className="badge">Featured</span>}
      </div>
      <div className="cb">
        <small>
          {p.category} · {p.year}
        </small>
        <h3>{p.title}</h3>
        <p>{p.shortDescription}</p>
      </div>
    </a>
  );
}

function Projects() {
  const [cat, setCat] = useState("All"),
    [q, setQ] = useState("");
  const list = useMemo(
    () =>
      projects.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          (
            p.title +
            p.subtitle +
            p.shortDescription +
            p.tags.join(" ") +
            p.technologies.join(" ")
          )
            .toLowerCase()
            .includes(q.toLowerCase()),
      ),
    [cat, q],
  );
  useReveal(list);
  const used = [
    "All",
    ...categories.filter((c) => projects.some((p) => p.category === c)),
  ];
  return (
    <section id="projects" className="dark2">
      <div className="wrap">
        <p className="eyebrow">Projects</p>
        <h2>Selected work</h2>
        <div className="tools">
          <div className="chips" role="group" aria-label="Filter by category">
            {used.map((c) => (
              <button
                key={c}
                aria-pressed={cat === c}
                className={cat === c ? "on" : ""}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        {list.length ? (
          <div className="grid">
            {list.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <p className="muted">No projects match your search.</p>
        )}
      </div>
    </section>
  );
}

const Products = () => (
  <section id="products">
    <div className="wrap">
      <p className="eyebrow">Products</p>
      <h2>Built and owned by Carloz</h2>
      <div className="prods">
        {projects
          .filter((p) => p.isProduct)
          .map((p, i) => (
            <article key={p.id} className={`prod rv p${i}`}>
              <h3>{p.title}</h3>
              <p className="sub">{p.subtitle}</p>
              <p>{p.shortDescription}</p>
              <p className="meta">
                <b>For:</b> {p.audience}
                <br />
                <b>Status:</b> {p.status}
              </p>
              <div className="chips">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="row">
                <a className="btn sm" href={`#/project/${p.slug}`}>
                  Explore {p.title}
                </a>
                {p.projectUrl && (
                  <a
                    className="btn ghost sm"
                    href={p.projectUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live site <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
      </div>
    </div>
  </section>
);

const Tech = () => (
  <section id="tech" className="light">
    <div className="wrap">
      <p className="eyebrow">Capabilities</p>
      <h2>Our engineering ecosystem</h2>
      <div className="tech">
        {Object.entries(technologies).map(([k, v]) => (
          <div key={k} className="rv">
            <h3>{k}</h3>
            <p>{v.join(" · ")}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Process = () => (
  <section id="process" className="dark2">
    <div className="wrap">
      <p className="eyebrow">Process</p>
      <h2>From first call to continuous improvement</h2>
      <ol className="steps">
        {process.map(([t, d], i) => (
          <li key={t} className="rv">
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Why = () => (
  <section id="why">
    <div className="wrap">
      <p className="eyebrow">Why Carloz</p>
      <h2>Our engineering philosophy</h2>
      <ul className="why">
        {[
          "Built around real business requirements",
          "Scalable architecture",
          "Maintainable code",
          "Responsive experiences",
          "Security-conscious development",
          "Performance optimisation",
          "Practical problem solving",
          "Long-term technical support",
        ].map((w) => (
          <li key={w} className="rv">
            {w}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

function Contact() {
  const [f, setF] = useState({
      name: "",
      email: "",
      org: "",
      cat: categories[0],
      budget: "",
      msg: "",
    }),
    [err, setErr] = useState({}),
    [ok, setOk] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email))
      er.email = "Enter a valid email address.";
    if (f.msg.trim().length < 10)
      er.msg = "Describe your project (min. 10 characters).";
    setErr(er);
    if (Object.keys(er).length) return;
    if (!company.email) {
      setErr({
        form: "Business email is not configured yet (src/data/company.js).",
      });
      return;
    }
    const body = `Name: ${f.name}\nEmail: ${f.email}\nOrganisation: ${f.org}\nCategory: ${f.cat}\nBudget: ${f.budget}\n\n${f.msg}`;
    location.href = `mailto:${company.email}?subject=${encodeURIComponent("Project enquiry: " + f.cat)}&body=${encodeURIComponent(body)}`;
    setOk(true);
  };
  const fld = (k, label, props = {}) => (
    <label>
      {label}
      <input
        value={f[k]}
        onChange={set(k)}
        aria-invalid={!!err[k]}
        {...props}
      />
      {err[k] && <em role="alert">{err[k]}</em>}
    </label>
  );
  return (
    <section id="contact" className="dark">
      <div className="wrap cg">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let’s build something that lasts.</h2>
          <div className="col">
            {company.email && (
              <a className="btn" href={`mailto:${company.email}`}>
                <Mail size={16} /> {company.email}
              </a>
            )}
            {company.whatsapp && (
              <a
                className="btn ghost"
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            )}
            {company.phone && (
              <a className="btn ghost" href={`tel:${company.phone}`}>
                {company.phone}
              </a>
            )}
            <p className="muted">{company.location}</p>
            {Object.entries(company.socials)
              .filter(([, u]) => u)
              .map(([k, u]) => (
                <a
                  key={k}
                  href={u}
                  target="_blank"
                  rel="noreferrer"
                  className="ul"
                >
                  {k}
                </a>
              ))}
          </div>
        </div>
        <form onSubmit={submit} noValidate>
          {fld("name", "Full name", { autoComplete: "name" })}
          {fld("email", "Email", { type: "email", autoComplete: "email" })}
          {fld("org", "Company / organisation")}
          <label>
            Project category
            <select value={f.cat} onChange={set("cat")}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          {fld("budget", "Estimated budget", {
            placeholder: "e.g. KES 500,000",
          })}
          <label>
            Project description
            <textarea
              rows="5"
              value={f.msg}
              onChange={set("msg")}
              aria-invalid={!!err.msg}
            />
            {err.msg && <em role="alert">{err.msg}</em>}
          </label>
          <button className="btn" type="submit">
            Send enquiry by email
          </button>
          {err.form && <em role="alert">{err.form}</em>}
          {ok && (
            <p role="status" className="okmsg">
              Your email app should open with the enquiry ready to send. Nothing
              is stored on a server.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

const Footer = () => (
  <footer className="foot">
    <div className="wrap">
      <div className="big" aria-hidden="true">
        CARLOZ
      </div>
      <div className="fg">
        <div>
          <Logo />
          <p className="muted">Software engineering and digital products.</p>
        </div>
        <div>
          <h4>Navigate</h4>
          {links.map(([l, h]) => (
            <a key={h} href={h}>
              {l}
            </a>
          ))}
        </div>
        <div>
          <h4>Products</h4>
          {projects
            .filter((p) => p.isProduct)
            .map((p) => (
              <a key={p.id} href={`#/project/${p.slug}`}>
                {p.title}
              </a>
            ))}
        </div>
      </div>
      <div className="fb">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </div>
  </footer>
);

const List = ({ t, a }) =>
  a?.length ? (
    <>
      <h3>{t}</h3>
      <ul className="bl">
        {a.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </>
  ) : null;
function Detail({ slug }) {
  const p = projects.find((x) => x.slug === slug);
  useEffect(() => {
    scrollTo(0, 0);
    document.title =
      (p ? p.title : "Not found") + " — Carloz Digital Solutions";
  }, [slug]);
  if (!p)
    return (
      <main className="wrap nf">
        <h1>404</h1>
        <p>That project doesn’t exist.</p>
        <a className="btn" href="#/">
          Back home
        </a>
      </main>
    );
  const rel = projects
    .filter((x) => x.slug !== slug && x.category === p.category)
    .concat(
      projects.filter((x) => x.slug !== slug && x.category !== p.category),
    )
    .slice(0, 2);
  const shots = [...(p.gallery || []), ...(p.screenshots || [])];
  return (
    <main className="detail">
      <div className="wrap">
        <a href="#projects" className="ul">
          ← All projects
        </a>
        <p className="eyebrow">
          {p.category} · {p.year} · {p.status}
        </p>
        <h1>{p.title}</h1>
        <p className="lead">{p.subtitle}</p>
        <Img src={p.heroImage} alt={`${p.title} hero`} className="hero-im" />
        <div className="dg">
          <div>
            <h3>Overview</h3>
            <p>{p.fullDescription}</p>
            <h3>The problem</h3>
            <p>{p.problem}</p>
            <List t="Objectives" a={p.objectives} />
            <h3>Our approach</h3>
            <p>{p.approach}</p>
            <List t="Capabilities" a={p.features} />
            <List t="Architecture decisions" a={p.architecture} />
            <List t="Challenges" a={p.challenges} />
            <List t="Solutions" a={p.solutions} />
            <List t="Outcomes" a={p.outcomes} />
          </div>
          <aside>
            <h3>Technologies</h3>
            <div className="chips">
              {p.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="col">
              {p.projectUrl && (
                <a
                  className="btn"
                  href={p.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo <ExternalLink size={14} />
                </a>
              )}
              {p.repositoryUrl && (
                <a
                  className="btn ghost"
                  href={p.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={14} /> Repository
                </a>
              )}
            </div>
          </aside>
        </div>
        {shots.length > 0 && (
          <>
            <h3>Gallery</h3>
            <div className="gal">
              {shots.map((s, i) => (
                <Img key={i} src={s} alt={`${p.title} screenshot ${i + 1}`} />
              ))}
            </div>
          </>
        )}
        {rel.length > 0 && (
          <>
            <h3>Related projects</h3>
            <div className="grid">
              {rel.map((r) => (
                <Card key={r.id} p={r} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default function App() {
  const h = useHash(),
    m = h.match(/^#\/project\/(.+)$/);
  useReveal(h);
  const [top, setTop] = useState(false);
  useEffect(() => {
    const f = () => setTop(scrollY > 600);
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (!m && h)
      setTimeout(
        () =>
          document
            .querySelector(h.startsWith("#/") ? "body" : h)
            ?.scrollIntoView(),
        0,
      );
  }, [h]);
  return (
    <>
      <a className="skip" href="#projects">
        Skip to content
      </a>
      <Nav />
      {m ? (
        <Detail slug={m[1]} />
      ) : (
        <main id="top">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Products />
          <Tech />
          <Process />
          <Why />
          <Contact />
        </main>
      )}
      <Footer />
      {top && (
        <button
          className="totop"
          aria-label="Back to top"
          onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </button>
      )}
    </>
  );
}
