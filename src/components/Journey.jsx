import React from 'react';

const STEPS = [
  { num: '01', emoji: '🚇', title: 'Metro Arrival', desc: 'App detects your location and sends gate assignment + walking time estimate.' },
  { num: '02', emoji: '🚪', title: 'Smart Entry', desc: 'Wristband scans at gate. No tickets, no queues. AI assigns the fastest lane.' },
  { num: '03', emoji: '💺', title: 'Seat Navigation', desc: 'AR arrows or haptic vibrations guide you to your exact seat in under 3 minutes.' },
  { num: '04', emoji: '🍵', title: 'Food & Drinks', desc: 'Order Masala Chai from your seat. Runner delivers before the next over.' },
  { num: '05', emoji: '🚻', title: 'Facilities', desc: 'Live queue lengths for every restroom. Nearest available shown in real time.' },
  { num: '06', emoji: '🚗', title: 'Smart Exit', desc: 'Staggered exit by zone. Personalized metro or parking route. Out in 12 minutes.' },
];

const JourneyStep = React.memo(({ step }) => (
  <div className="journey-step" role="listitem">
    <div className="journey-dot" aria-hidden="true" />
    <span className="step-num">STEP {step.num}</span>
    <span className="emoji" aria-hidden="true">{step.emoji}</span>
    <h4>{step.title}</h4>
    <p>{step.desc}</p>
  </div>
));

JourneyStep.displayName = 'JourneyStep';

const Journey = () => (
  <section className="journey" id="journey" aria-labelledby="journey-heading">
    <div className="container">
      <div className="section-label">
        <span className="line" aria-hidden="true" />
        ATTENDEE JOURNEY
      </div>
      <h2 className="section-title" id="journey-heading">
        From metro station<br />to match memories.
      </h2>
      <p className="section-subtitle">
        Every touchpoint is designed to delight. Here is what a fan experiences from arrival to departure.
      </p>

      <div className="journey-timeline" role="list" aria-label="Fan journey steps">
        {STEPS.map((step) => (
          <JourneyStep key={step.num} step={step} />
        ))}
      </div>
    </div>
  </section>
);

export default Journey;
