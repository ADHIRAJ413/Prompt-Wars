import React from 'react';

const METRICS = [
  { before: '47 min', after: '8', unit: 'min', label: 'Entry Time', improvement: '↓ 83% faster', color: 'var(--accent-cyan)' },
  { before: '35 min', after: '4', unit: 'min', label: 'Food Queue', improvement: '↓ 87% faster', color: 'var(--accent-magenta)' },
  { before: '45 min', after: '12', unit: 'min', label: 'Exit Time', improvement: '↓ 73% faster', color: 'var(--accent-orange)' },
  { before: '8 min', after: '45', unit: 'sec', label: 'Emergency Response', improvement: '↓ 91% faster', color: 'var(--accent-green)' },
];

const MetricCard = React.memo(({ metric }) => (
  <article className="metric-card" aria-label={`${metric.label}: improved from ${metric.before} to ${metric.after} ${metric.unit}`}>
    <div className="metric-before" aria-label={`Previous: ${metric.before}`}>{metric.before}</div>
    <div className="metric-after" style={{ color: metric.color }}>{metric.after}</div>
    <div className="metric-unit">{metric.unit}</div>
    <div className="metric-label">{metric.label}</div>
    <div className="metric-improvement" aria-label={`Improvement: ${metric.improvement}`}>{metric.improvement}</div>
  </article>
));

MetricCard.displayName = 'MetricCard';

const Metrics = () => (
  <section className="metrics" id="metrics" aria-labelledby="metrics-heading">
    <div className="container">
      <div className="section-label">
        <span className="line" aria-hidden="true" />
        MEASURABLE IMPACT
      </div>
      <h2 className="section-title" id="metrics-heading">
        Numbers that make<br />executives fly you out.
      </h2>
      <p className="section-subtitle">
        Quantifiable before-and-after improvements based on simulation
        data from a 100,000-seat venue deployment model.
      </p>

      <div className="metrics-grid" role="list" aria-label="Impact metrics">
        {METRICS.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </div>
  </section>
);

export default Metrics;
