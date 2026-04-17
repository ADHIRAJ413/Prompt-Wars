import React from 'react';

const TICKER_ITEMS = [
  '🔴 LIVE: 94,230 fans inside',
  '⚡ Crowd flow: OPTIMAL',
  '🍔 Avg food queue: 3.2 min',
  '🛡️ Security: ALL CLEAR',
  '🌡️ Temperature: 28°C',
  '📶 WiFi: 12 Gbps capacity',
  '🎯 AI predictions: 97.3% accuracy',
  '🚪 Exit gates: 48/52 active',
  '🤖 Gemini Vision: processing 500+ feeds',
  '📊 Ops efficiency: 96.8%',
];

const MarqueeTicker = () => (
  <div className="marquee-ticker" aria-label="Live stadium metrics ticker" role="marquee">
    <div className="marquee-track">
      {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
        <span className="marquee-item" key={i}>
          {item}
          <span className="marquee-sep" aria-hidden="true">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default MarqueeTicker;
