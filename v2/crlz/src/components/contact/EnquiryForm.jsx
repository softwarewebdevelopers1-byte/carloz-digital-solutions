import { useState } from "react";
import { Send } from "lucide-react";
import { company } from "../../data/company";

const initial = {
  name: "",
  email: "",
  org: "",
  category: "",
  budget: "",
  description: "",
};
const categories = [
  "Custom Software",
  "SaaS Product",
  "Web Application",
  "Mobile Application",
  "AI / Automation",
  "Backend & API",
  "Other",
];
const budgets = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $40k",
  "$40k+",
  "Not sure yet",
];

export default function EnquiryForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Enter a valid email address.";
    if (!values.description.trim() || values.description.trim().length < 20)
      e.description = "Please describe your project (at least 20 characters).";
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    const subject = `Project enquiry — ${values.category || "General"}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Company: ${values.org || "—"}`,
      `Category: ${values.category || "—"}`,
      `Budget: ${values.budget || "—"}`,
      "",
      "Project description:",
      values.description,
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      <div className="enquiry__grid">
        <div className="field" aria-invalid={!!errors.name}>
          <label htmlFor="f-name">Full name *</label>
          <input
            id="f-name"
            value={values.name}
            onChange={set("name")}
            autoComplete="name"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field" aria-invalid={!!errors.email}>
          <label htmlFor="f-email">Email address *</label>
          <input
            id="f-email"
            type="email"
            value={values.email}
            onChange={set("email")}
            autoComplete="email"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="f-org">Company / organization</label>
          <input
            id="f-org"
            value={values.org}
            onChange={set("org")}
            autoComplete="organization"
          />
        </div>
        <div className="field">
          <label htmlFor="f-cat">Project category</label>
          <select id="f-cat" value={values.category} onChange={set("category")}>
            <option value="">Select…</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-budget">Estimated budget</label>
          <select id="f-budget" value={values.budget} onChange={set("budget")}>
            <option value="">Select…</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="field field--full" aria-invalid={!!errors.description}>
          <label htmlFor="f-desc">Project description *</label>
          <textarea
            id="f-desc"
            value={values.description}
            onChange={set("description")}
            placeholder="Describe what you want to build, who it serves and any constraints."
          />
          {errors.description && (
            <span className="error">{errors.description}</span>
          )}
        </div>
      </div>
      <div className="enquiry__actions">
        <button type="submit" className="btn btn--primary">
          Send Enquiry <Send size={15} />
        </button>
        <a href={`mailto:${company.email}`} className="btn btn--ghost">
          {company.email}
        </a>
      </div>
      <p className="enquiry__note" role="status">
        {sent
          ? "Your email application should now be open with the enquiry details. Nothing is stored on a server — this is a frontend-only form."
          : "This form opens your email application with the details prepared. No data is stored on a server."}
      </p>
    </form>
  );
}
