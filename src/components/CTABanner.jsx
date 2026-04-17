import React from 'react';

const CTABanner = () => (
  <section className="cta-banner" aria-label="Call to action">
    <div className="cta-glow-orb left" aria-hidden="true" />
    <div className="cta-glow-orb right" aria-hidden="true" />
    <div className="container">
      <div className="cta-content">
        <div className="cta-badge">🏟️ READY TO TRANSFORM YOUR VENUE?</div>
        <h2 className="cta-heading">
          Build the stadium<br />
          <span className="cta-gradient">of the future.</span>
        </h2>
        <p className="cta-desc">
          Join the next generation of intelligent venues. Pulse Arena's AI platform
          integrates with existing infrastructure in under 90 days.
        </p>
        <div className="cta-actions">
          <a href="#features" className="btn-primary" role="button">
            Explore Solutions →
          </a>
          <a href="#dashboard" className="btn-secondary" role="button">
            View Live Demo
          </a>
        </div>
        <div className="cta-trust">
          <span>✦ Powered by Google Gemini AI</span>
          <span>✦ Enterprise-grade security</span>
          <span>✦ 99.99% uptime SLA</span>
        </div>
      </div>
    </div>
  </section>
);

export default CTABanner;
