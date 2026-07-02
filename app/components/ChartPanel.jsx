"use client";

export default function ChartPanel({ title, subtitle, span, children, isEmpty }) {
  return (
    <section className={`chart-panel${span === 2 ? " chart-panel--wide" : ""}`}>
      <header className="chart-panel-header">
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </header>
      <div className="chart-panel-body">
        {isEmpty ? (
          <div className="chart-empty">
            <span className="chart-empty-dot" />
            No records match the current filters
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
