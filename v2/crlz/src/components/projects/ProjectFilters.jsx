import { Search } from "lucide-react";

export default function ProjectFilters({
  categories,
  active,
  onChange,
  query,
  onQuery,
}) {
  return (
    <div className="proj-filters">
      <div
        className="proj-filters__tabs"
        role="tablist"
        aria-label="Project categories"
      >
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            type="button"
            aria-selected={active === c}
            className={`chip ${active === c ? "is-active" : ""}`}
            onClick={() => onChange(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <label className="proj-search">
        <Search size={16} aria-hidden="true" />
        <span className="visually-hidden">Search projects</span>
        <input
          type="search"
          placeholder="Search projects…"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
      </label>
    </div>
  );
}
