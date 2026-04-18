import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-heading">
      <div className="hero-gradient-orb cyan" aria-hidden="true" />
      <div className="hero-gradient-orb magenta" aria-hidden="true" />
      <img
        src="./stadium-aerial.png"
        alt=""
        className="hero-bg-image"
        aria-hidden="true"
        loading="eager"
        decoding="async"
      />

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge" aria-label="System status: active">
            <span className="dot" aria-hidden="true" />
            Next-Gen Stadium Intelligence
          </div>

          <h1 id="hero-heading">
            The Stadium<br />
            That <span className="gradient-text">Thinks</span>
          </h1>

          <p className="hero-subtitle">
            Pulse Arena transforms chaotic stadium experiences into seamless,
            intelligent journeys. AI-powered crowd flow, zero-wait food ordering,
            and real-time coordination for 100,000+ fans.
          </p>

          <div className="hero-actions">
            <a href="#features" className="btn-primary" role="button">
              Explore the System →
            </a>
            <a href="#dashboard" className="btn-secondary" role="button">
              ▶ Watch Demo
            </a>
          </div>

          <div className="hero-stats" role="list" aria-label="Key performance metrics">
            <div className="hero-stat" role="listitem">
              <div className="number" aria-label="87 percent">87%</div>
              <div className="label">Wait time reduction</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="number" aria-label="150 thousand">150K</div>
              <div className="label">Max fan capacity</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="number" aria-label="12 seconds">12s</div>
              <div className="label">Avg response time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
