"use client";

const SELECT_FIELDS = [
  { key: "endYear", label: "End Year" },
  { key: "startYear", label: "Start Year" },
  { key: "publishedYear", label: "Published Year" },
  { key: "addedYear", label: "Added Year" },
  { key: "topic", label: "Topic" },
  { key: "sector", label: "Sector" },
  { key: "region", label: "Region" },
  { key: "country", label: "Country" },
  { key: "pestle", label: "PESTLE" },
  { key: "source", label: "Source" },
  { key: "impact", label: "Impact" },
];

export default function FilterBar({ options, filters, onChange, onReset, activeCount }) {
  return (
    <div className="filter-bar">
      <div className="filter-grid">
        {SELECT_FIELDS.map(({ key, label }) => (
          <label key={key} className="filter-field">
            <span>{label}</span>
            <select
              value={filters[key] || ""}
              onChange={(e) => onChange(key, e.target.value)}
            >
              <option value="">All</option>
              {(options[key] || []).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {activeCount > 0 && (
        <button className="reset-btn" onClick={onReset}>
          Clear filters ({activeCount})
        </button>
      )}
    </div>
  );
}
