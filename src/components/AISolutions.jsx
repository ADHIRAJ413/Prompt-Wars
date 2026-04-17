import React, { useState, useCallback } from 'react';

const AI_SOLUTIONS = [
  {
    id: 'security',
    challenge: 'Security & Safety',
    icon: '🛡️',
    color: '#ff006e',
    model: 'Gemini Vision + Custom CNN',
    approach: 'Real-Time Threat Detection Pipeline',
    description: 'Google Gemini Vision API scans live CCTV feeds across 500+ cameras simultaneously. A custom-trained CNN model detects anomalous crowd behavior with 97.3% accuracy. Alerts reach security staff in under 3 seconds.',
    pipeline: [
      { step: 'Ingest', detail: 'Live CCTV frames at 30 FPS from 500+ cameras' },
      { step: 'Preprocess', detail: 'Frame differencing + crowd density estimation' },
      { step: 'Detect', detail: 'Gemini Vision API for object & behavior classification' },
      { step: 'Alert', detail: 'Risk score → Staff dashboard + automated gate control' },
    ],
    metrics: { accuracy: '97.3%', responseTime: '< 3s', coverage: '100%' },
  },
  {
    id: 'infrastructure',
    challenge: 'Infrastructure',
    icon: '🏗️',
    color: '#ff8c00',
    model: 'Gemini Pro + IoT Sensor Fusion',
    approach: 'Predictive Maintenance Engine',
    description: 'IoT sensors embedded in critical structural points feed vibration, temperature, and stress data into a Gemini Pro pipeline. The AI predicts failures 30 days before they become critical.',
    pipeline: [
      { step: 'Collect', detail: '10K+ IoT sensors: vibration, temp, humidity, load' },
      { step: 'Analyze', detail: 'Time-series anomaly detection via LSTM networks' },
      { step: 'Predict', detail: 'Gemini Pro generates maintenance schedules' },
      { step: 'Act', detail: 'Auto-generated work orders to maintenance crews' },
    ],
    metrics: { prediction: '30 days', defects: '96%', costSaved: '42%' },
  },
  {
    id: 'crowd',
    challenge: 'Crowd Flow',
    icon: '🚶‍♂️',
    color: '#00e5ff',
    model: 'Gemini Vision + Crowd Flow GNN',
    approach: 'AI Swarm Crowd Intelligence',
    description: 'A Graph Neural Network models the stadium as a living flow graph. Gemini Vision processes aerial feeds and gate scanners to predict bottlenecks 15 minutes in advance.',
    pipeline: [
      { step: 'Sense', detail: 'Gate scanners + drone feeds + phone density signals' },
      { step: 'Model', detail: 'Graph Neural Network maps crowd as flow nodes' },
      { step: 'Predict', detail: 'Bottleneck prediction 15 min ahead' },
      { step: 'Reroute', detail: 'Push notifications + LED path updates to fans' },
    ],
    metrics: { window: '15 min', entryDrop: '83%', crushRisk: '→ 0' },
  },
  {
    id: 'weather',
    challenge: 'Weather',
    icon: '🌧️',
    color: '#00ffaa',
    model: 'Gemini Pro + Weather Ensemble',
    approach: 'Hyperlocal Weather Intelligence',
    description: 'An ensemble model combining satellite imagery, on-site weather stations, and Gemini Pro provides 2-hour hyperlocal predictions and auto-triggers roof closures and fan advisories.',
    pipeline: [
      { step: 'Monitor', detail: 'On-site sensors + satellite feeds + AQI stations' },
      { step: 'Forecast', detail: 'Ensemble model: 2-hour hyperlocal predictions' },
      { step: 'Decide', detail: 'Gemini Pro evaluates risk & recommends action' },
      { step: 'Execute', detail: 'Auto-trigger: roof, misters, fan alerts, delays' },
    ],
    metrics: { accuracy: '94%', leadTime: '2 hrs', response: 'Auto' },
  },
  {
    id: 'structural',
    challenge: 'Structural',
    icon: '⚙️',
    color: '#ff006e',
    model: 'Digital Twin + FEM Simulation',
    approach: 'Live Structural Digital Twin',
    description: 'A physics-based digital twin runs Finite Element structural simulations in real time. When fans jump in unison, accelerometers verify structural safety margins and trigger alerts if thresholds approach.',
    pipeline: [
      { step: 'Measure', detail: '2000+ accelerometers on beams, pillars, deck' },
      { step: 'Simulate', detail: 'Real-time Finite Element Method (FEM) model' },
      { step: 'Compare', detail: 'Live stress vs. design limits (safety factor)' },
      { step: 'Protect', detail: 'Auto-alert if >85% of design load reached' },
    ],
    metrics: { sensors: '2000+', simRate: '60 Hz', margin: 'Real-time' },
  },
  {
    id: 'financial',
    challenge: 'Costs',
    icon: '💰',
    color: '#ff8c00',
    model: 'Gemini Pro + Optimization RL',
    approach: 'AI-Driven Revenue & Ops Engine',
    description: 'Reinforcement Learning agents optimize staffing, energy, and vendor placement. Gemini Pro dynamically prices seats and predicts food demand — reducing waste by 60%.',
    pipeline: [
      { step: 'Aggregate', detail: 'Ticket sales, energy, staffing, vendor data' },
      { step: 'Optimize', detail: 'RL agent minimizes cost, maximizes experience' },
      { step: 'Forecast', detail: 'Demand prediction for food, merch, parking' },
      { step: 'Automate', detail: 'Dynamic pricing + auto staff scheduling' },
    ],
    metrics: { costCut: '42%', waste: '−60%', revenue: '+28%' },
  },
];

const formatKey = (key) => key.replace(/([A-Z])/g, ' $1').trim();

const PipelineStep = React.memo(({ step, color, isLast }) => (
  <div className="pipeline-step">
    <div className="step-connector" aria-hidden="true">
      <div className="step-dot" style={{ background: color, boxShadow: `0 0 12px ${color}40` }} />
      {!isLast && <div className="step-line" />}
    </div>
    <div className="step-content">
      <span className="step-name" style={{ color }}>{step.step}</span>
      <span className="step-detail">{step.detail}</span>
    </div>
  </div>
));
PipelineStep.displayName = 'PipelineStep';

const AISolutions = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const solution = AI_SOLUTIONS[activeIdx];

  const handleTabClick = useCallback((idx) => {
    setActiveIdx(idx);
  }, []);

  const handleKeyDown = useCallback((e, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveIdx(idx);
    }
    if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev + 1) % AI_SOLUTIONS.length);
    if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev - 1 + AI_SOLUTIONS.length) % AI_SOLUTIONS.length);
  }, []);

  return (
    <section className="ai-solutions" id="ai-solutions" aria-labelledby="ai-heading">
      <div className="container">
        <div className="section-label">
          <span className="line" aria-hidden="true" />
          POWERED BY GOOGLE GEMINI AI
        </div>
        <h2 className="section-title" id="ai-heading">
          How AI solves<br />every challenge.
        </h2>
        <p className="section-subtitle">
          Each stadium problem is addressed by a dedicated ML pipeline powered by
          Google Gemini AI models — from computer vision to predictive analytics.
        </p>

        <div className="ai-tabs" role="tablist" aria-label="Stadium challenge categories">
          {AI_SOLUTIONS.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={activeIdx === i}
              aria-controls={`panel-${s.id}`}
              id={`tab-${s.id}`}
              className={`ai-tab ${activeIdx === i ? 'active' : ''}`}
              onClick={() => handleTabClick(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              style={activeIdx === i ? { borderColor: s.color, color: s.color } : undefined}
              tabIndex={activeIdx === i ? 0 : -1}
            >
              <span className="tab-icon" aria-hidden="true">{s.icon}</span>
              <span className="tab-text">{s.challenge}</span>
            </button>
          ))}
        </div>

        <div
          className="ai-detail-card"
          role="tabpanel"
          id={`panel-${solution.id}`}
          aria-labelledby={`tab-${solution.id}`}
        >
          <div className="ai-detail-left">
            <div
              className="ai-model-badge"
              style={{ color: solution.color, borderColor: `${solution.color}40`, background: `${solution.color}10` }}
            >
              🤖 {solution.model}
            </div>
            <h3>{solution.approach}</h3>
            <p>{solution.description}</p>

            <div className="ai-metrics-row" role="list" aria-label="Model performance metrics">
              {Object.entries(solution.metrics).map(([key, val]) => (
                <div className="ai-metric" key={key} role="listitem">
                  <span className="ai-metric-val" style={{ color: solution.color }}>{val}</span>
                  <span className="ai-metric-key">{formatKey(key)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ai-detail-right">
            <div className="pipeline-title" id={`pipeline-${solution.id}`}>ML Pipeline</div>
            <div className="pipeline-steps" role="list" aria-labelledby={`pipeline-${solution.id}`}>
              {solution.pipeline.map((step, i) => (
                <PipelineStep
                  key={step.step}
                  step={step}
                  color={solution.color}
                  isLast={i === solution.pipeline.length - 1}
                />
              ))}
            </div>
            <div className="gemini-brand" aria-label="Powered by Gemini AI">
              <span aria-hidden="true">✦</span>
              <span>Powered by Gemini AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISolutions;
