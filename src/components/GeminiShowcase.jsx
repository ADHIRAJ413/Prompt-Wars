import React from 'react';

const CAPABILITIES = [
  {
    icon: '👁️',
    title: 'Gemini Vision',
    desc: 'Analyzes 500+ live camera feeds for crowd behavior, threat detection, and density mapping in real time.',
  },
  {
    icon: '🧠',
    title: 'Gemini Pro — Reasoning',
    desc: 'Generates predictive maintenance schedules, dynamic pricing models, and optimizes staffing through advanced reasoning.',
  },
  {
    icon: '🗣️',
    title: 'Gemini Speech + NLU',
    desc: '"Hey Pulse, find my seat." Natural language understanding for hands-free stadium navigation in 14 languages.',
  },
  {
    icon: '📍',
    title: 'Google Maps + Location AI',
    desc: 'Hyperlocal indoor positioning accurate to 1.5 meters — even without GPS signal inside the stadium.',
  },
];

const ARCH_NODES = [
  { className: 'input', label: 'Data Sources', items: ['500+ Cameras', '10K IoT Sensors', 'Ticket Scans', 'Weather API'] },
  { className: 'edge', label: 'Edge Processing', items: ['Frame Extraction', 'Sensor Fusion', 'Pre-filtering'] },
  { className: 'gemini', label: 'Gemini AI Core', items: ['Vision Analysis', 'Prediction Engine', 'NLU Processing', 'Decision Engine'] },
  { className: 'output', label: 'Actions', items: ['Fan Notifications', 'Staff Alerts', 'Gate Control', 'LED Wayfinding'] },
];

const GeminiShowcase = () => (
  <section className="gemini-showcase" id="gemini" aria-labelledby="gemini-heading">
    <div className="container">
      <div className="gemini-hero-card">
        <div className="gemini-glow-orb" aria-hidden="true" />
        <div className="gemini-glow-orb secondary" aria-hidden="true" />

        <div className="gemini-content">
          <div className="gemini-logo-row">
            <span aria-hidden="true" style={{ fontSize: '2rem' }}>✦</span>
            <h2 id="gemini-heading">Google Gemini AI</h2>
            <span className="gemini-badge">Core Intelligence</span>
          </div>

          <p className="gemini-desc">
            Pulse Arena is built on <strong>Google Gemini AI</strong> — the most capable
            multimodal AI model. It processes stadium camera feeds, IoT sensor data, weather
            signals, and fan behavior simultaneously to create a living, breathing intelligence
            layer for the entire venue.
          </p>

          <div className="gemini-capabilities" role="list" aria-label="Gemini AI capabilities">
            {CAPABILITIES.map((cap) => (
              <article className="capability" key={cap.title} role="listitem">
                <div className="cap-icon" aria-hidden="true">{cap.icon}</div>
                <div className="cap-info">
                  <h4>{cap.title}</h4>
                  <p>{cap.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="gemini-arch" aria-label="System architecture diagram">
            <div className="arch-title">System Architecture</div>
            <div className="arch-flow" role="list">
              {ARCH_NODES.map((node, i) => (
                <React.Fragment key={node.label}>
                  {i > 0 && <div className="arch-arrow" aria-hidden="true">→</div>}
                  <div className={`arch-node ${node.className}`} role="listitem">
                    <span className="node-label">{node.label}</span>
                    <div className="node-items">
                      {node.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default GeminiShowcase;
