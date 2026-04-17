import React from 'react';

const SectionConnector = ({ variant = 'default' }) => {
  const variants = {
    default: {
      gradient: 'linear-gradient(135deg, rgba(0,229,255,0.03), rgba(255,0,110,0.02))',
      lineColor: 'rgba(0,229,255,0.2)',
    },
    pulse: {
      gradient: 'linear-gradient(135deg, rgba(255,0,110,0.03), rgba(155,114,203,0.03))',
      lineColor: 'rgba(255,0,110,0.2)',
    },
    energy: {
      gradient: 'linear-gradient(135deg, rgba(0,255,170,0.02), rgba(0,229,255,0.03))',
      lineColor: 'rgba(0,255,170,0.2)',
    },
  };

  const v = variants[variant] || variants.default;

  return (
    <div className="section-connector" aria-hidden="true" style={{ background: v.gradient }}>
      <div className="connector-line" style={{ background: v.lineColor }} />
      <div className="connector-dots">
        <span className="connector-dot" style={{ background: v.lineColor }} />
        <span className="connector-dot" style={{ background: v.lineColor }} />
        <span className="connector-dot" style={{ background: v.lineColor }} />
      </div>
      <div className="connector-line" style={{ background: v.lineColor }} />
    </div>
  );
};

export default SectionConnector;
