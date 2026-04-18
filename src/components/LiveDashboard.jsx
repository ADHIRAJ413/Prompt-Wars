import React, { useState, useEffect, useRef, useCallback } from 'react';

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
const jitter = (prev, range, min, max) => {
  const delta = (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * range);
  return clamp(prev + delta, min, max);
};

const STATUS_THRESHOLDS = {
  crowd: { good: 60, warn: 80, goodLabel: 'OPTIMAL', warnLabel: 'MODERATE', critLabel: 'HIGH' },
  food: { good: 5, warn: 8, goodLabel: 'FAST', warnLabel: 'BUSY', critLabel: 'OVERFLOW' },
  exit: { good: 80, warn: 60, goodLabel: 'SMOOTH', warnLabel: 'MODERATE', critLabel: 'CONGESTED', invert: true },
  alerts: { good: 1, warn: 3, goodLabel: 'CLEAR', warnLabel: 'MONITORING', critLabel: 'ACTION' },
};

const getStatus = (val, key) => {
  const t = STATUS_THRESHOLDS[key];
  if (t.invert) {
    if (val >= t.good) return { cls: 'good', label: t.goodLabel };
    if (val >= t.warn) return { cls: 'warn', label: t.warnLabel };
    return { cls: 'critical', label: t.critLabel };
  }
  if (val <= t.good) return { cls: 'good', label: t.goodLabel };
  if (val <= t.warn) return { cls: 'warn', label: t.warnLabel };
  return { cls: 'critical', label: t.critLabel };
};

const COLOR_MAP = {
  good: 'var(--accent-green)',
  warn: 'var(--accent-orange)',
  critical: 'var(--accent-magenta)',
};

const LiveDashboard = () => {
  const [data, setData] = useState({ crowd: 72, food: 4, exit: 89, alerts: 2 });
  const [activeTab, setActiveTab] = useState('heatmap');
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setData((prev) => ({
        crowd: jitter(prev.crowd, 5, 40, 100),
        food: jitter(prev.food, 1, 1, 12),
        exit: jitter(prev.exit, 2, 50, 100),
        alerts: jitter(prev.alerts, 1, 0, 5),
      }));
    }, 2500);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleTabClick = useCallback((tab) => setActiveTab(tab), []);

  const crowdStatus = getStatus(data.crowd, 'crowd');
  const foodStatus = getStatus(data.food, 'food');
  const exitStatus = getStatus(data.exit, 'exit');
  const alertStatus = getStatus(data.alerts, 'alerts');

  return (
    <section className="live-dashboard" id="dashboard" aria-labelledby="dashboard-heading">
      <div className="container">
        <div className="section-label">
          <span className="line" aria-hidden="true" />
          OPERATIONS CENTER
        </div>
        <h2 className="section-title" id="dashboard-heading">
          The stadium&apos;s<br />nervous system.
        </h2>
        <p className="section-subtitle">
          A real-time command center that gives operations staff full visibility
          into crowd density, food logistics, medical alerts, and exit flow.
        </p>

        <div className="dashboard-wrapper" role="region" aria-label="Live operations dashboard">
          <div className="dashboard-header">
            <div className="dashboard-title-group">
              <div className="live-dot" aria-hidden="true" />
              <h3>Live Operations — Narendra Modi Stadium</h3>
            </div>
            <div className="dashboard-tabs" role="tablist" aria-label="Dashboard views">
              {['heatmap', 'flow', 'alerts'].map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`dashboard-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="dashboard-body">
            <div className="dashboard-visual">
              <img
                src="./dashboard-heatmap.png"
                alt="Live stadium crowd density heatmap visualization showing high and low traffic zones"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="dashboard-sidebar" role="list" aria-label="Live metrics">
              <div className="sidebar-card" role="listitem" aria-label={`Crowd density: ${data.crowd} percent`}>
                <div className="card-header">
                  <span className="card-label">Crowd Density</span>
                  <span className={`card-status ${crowdStatus.cls}`}>{crowdStatus.label}</span>
                </div>
                <div className="card-value">{data.crowd}%</div>
                <div className="card-unit">of maximum capacity</div>
                <div className="mini-bar" role="progressbar" aria-valuenow={data.crowd} aria-valuemin={0} aria-valuemax={100}>
                  <div className="mini-bar-fill" style={{ width: `${data.crowd}%`, background: COLOR_MAP[crowdStatus.cls] }} />
                </div>
              </div>

              <div className="sidebar-card" role="listitem" aria-label={`Average food queue: ${data.food} minutes`}>
                <div className="card-header">
                  <span className="card-label">Avg Food Queue</span>
                  <span className={`card-status ${foodStatus.cls}`}>{foodStatus.label}</span>
                </div>
                <div className="card-value">{data.food} <span className="card-unit">min wait</span></div>
                <div className="mini-bar" role="progressbar" aria-valuenow={data.food} aria-valuemin={0} aria-valuemax={12}>
                  <div className="mini-bar-fill" style={{ width: `${clamp(data.food * 8.3, 0, 100)}%`, background: COLOR_MAP[foodStatus.cls] }} />
                </div>
              </div>

              <div className="sidebar-card" role="listitem" aria-label={`Exit flow efficiency: ${data.exit} percent`}>
                <div className="card-header">
                  <span className="card-label">Exit Flow</span>
                  <span className={`card-status ${exitStatus.cls}`}>{exitStatus.label}</span>
                </div>
                <div className="card-value">{data.exit}%</div>
                <div className="card-unit">exit throughput efficiency</div>
                <div className="mini-bar" role="progressbar" aria-valuenow={data.exit} aria-valuemin={0} aria-valuemax={100}>
                  <div className="mini-bar-fill" style={{ width: `${data.exit}%`, background: COLOR_MAP[exitStatus.cls] }} />
                </div>
              </div>

              <div className="sidebar-card" role="listitem" aria-label={`Active alerts: ${data.alerts}`}>
                <div className="card-header">
                  <span className="card-label">Active Alerts</span>
                  <span className={`card-status ${alertStatus.cls}`}>{alertStatus.label}</span>
                </div>
                <div className="card-value">{data.alerts}</div>
                <div className="card-unit">medical + security incidents</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDashboard;
