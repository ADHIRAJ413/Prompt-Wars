import React from 'react';

const PROBLEMS = [
  {
    icon: '🛡️',
    title: 'Security & Safety Threats',
    desc: 'Violence among fans, overcrowding risks, and potential terrorist threats demand intelligent, proactive security — not just cameras and guards.',
    stat: '62',
    unit: '% of venues lack real-time threat detection',
    color: '#ff006e',
  },
  {
    icon: '🏗️',
    title: 'Infrastructure Decay',
    desc: 'Aging stadiums with failing lighting, poor sanitation, and outdated systems create hazards. Manual inspections miss 40% of structural issues.',
    stat: '40',
    unit: '% of defects missed by manual checks',
    color: '#ff8c00',
  },
  {
    icon: '🚶‍♂️',
    title: 'Crowd Crushes & Logistics',
    desc: 'Managing 100K+ fans through entry/exit gates, parking zones, and concourses without real-time data leads to dangerous crushes and stampedes.',
    stat: '47',
    unit: 'min avg entry delay at major events',
    color: '#00e5ff',
  },
  {
    icon: '🌧️',
    title: 'Weather & Environmental Risk',
    desc: 'Extreme heat, sudden storms, and air quality drops endanger fans. Most venues react after the danger — not before.',
    stat: '18',
    unit: '% of outdoor events face weather disruption',
    color: '#00ffaa',
  },
  {
    icon: '⚙️',
    title: 'Structural & Technical Failures',
    desc: 'Massive crowd vibrations stress structures. In-game tech failures create chaos without predictive maintenance.',
    stat: '3.2',
    unit: 'critical tech failures per event avg',
    color: '#ff006e',
  },
  {
    icon: '💰',
    title: 'Operational Cost Overruns',
    desc: 'Low utilization rates, energy waste, and inefficient staffing drain budgets. Older venues struggle to justify renovation investments.',
    stat: '35',
    unit: '% annual operational cost waste',
    color: '#ff8c00',
  },
];

const ProblemCard = React.memo(({ problem }) => (
  <article
    className="problem-card"
    aria-label={problem.title}
  >
    <div
      className="problem-icon"
      style={{
        background: `${problem.color}15`,
        borderColor: `${problem.color}30`,
      }}
      aria-hidden="true"
    >
      {problem.icon}
    </div>
    <h3>{problem.title}</h3>
    <p>{problem.desc}</p>
    <div className="problem-stat">
      <span className="big" style={{ color: problem.color }}>{problem.stat}</span>
      <span className="unit">{problem.unit}</span>
    </div>
  </article>
));

ProblemCard.displayName = 'ProblemCard';

const Problems = () => (
  <section className="problems" id="problems" aria-labelledby="problems-heading">
    <div className="container">
      <div className="section-label">
        <span className="line" aria-hidden="true" />
        THE CHALLENGES
      </div>
      <h2 className="section-title" id="problems-heading">
        Six critical failures<br />plaguing every stadium.
      </h2>
      <p className="section-subtitle">
        From security threats to crumbling infrastructure — these are the problems
        that cost lives, money, and fan loyalty at every major venue worldwide.
      </p>

      <div className="problems-grid-6" role="list">
        {PROBLEMS.map((problem) => (
          <ProblemCard key={problem.title} problem={problem} />
        ))}
      </div>
    </div>
  </section>
);

export default Problems;
