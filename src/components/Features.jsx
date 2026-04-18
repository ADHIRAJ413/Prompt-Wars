import React from 'react';

const FEATURES = [
  {
    tag: 'AI CROWD ENGINE',
    tagColor: 'cyan',
    title: 'Predictive Crowd Intelligence',
    desc: 'Our AI swarm engine analyzes phone density, ticket scans, and historical patterns to predict crowd buildups 15 minutes before they happen — and automatically reroutes fans.',
    image: './stadium-aerial.png',
    imageAlt: 'Aerial view of crowd density patterns in a packed stadium at night',
    bullets: [
      'Real-time density mapping via edge computing',
      'Predictive bottleneck alerts sent to fans',
      'Dynamic gate assignment based on live flow',
      'Reduces entry chaos from 45 min to under 8 min',
    ],
  },
  {
    tag: 'ZERO-WAIT ORDERING',
    tagColor: 'magenta',
    title: 'Seat-Side Smart Ordering',
    desc: 'Fans order Masala Chai, Vada Pav, or cold drinks from their seat with one tap. AI optimizes kitchen routing so food arrives by the next over break.',
    image: './food-ordering.png',
    imageAlt: 'Modern food ordering kiosk showing Indian stadium street food items on a touchscreen',
    bullets: [
      'One-tap ordering from seat via the app',
      'AI-optimized kitchen queue management',
      'Live delivery tracking with runner ETAs',
      'Reduced food wait time by 87%',
    ],
  },
  {
    tag: 'HAPTIC WAYFINDING',
    tagColor: 'orange',
    title: 'Navigate Without Looking',
    desc: 'A smart wristband vibrates with unique patterns to guide you. Two short pulses mean "turn left." Stadium floor LEDs light up your personalized path in real-time.',
    image: './wearable-band.png',
    imageAlt: 'Futuristic smart wristband glowing with cyan LED light on a person wrist inside a stadium',
    bullets: [
      'Works for visually impaired and elderly fans',
      'No app or phone required — just the band',
      'Stadium LED floor paths for group wayfinding',
      'Supports 14 languages via spatial audio beacons',
    ],
  },
  {
    tag: 'AR NAVIGATION',
    tagColor: 'green',
    title: 'See Your Path in the Real World',
    desc: 'Point your phone at the stadium and floating AR arrows guide you to your seat, the nearest restroom, or the fastest exit. Voice commands let you navigate hands-free.',
    image: './app-navigation.png',
    imageAlt: 'Person holding smartphone showing AR wayfinding arrows overlaid on a stadium corridor',
    bullets: [
      'AR overlay on live camera feed',
      'Voice-first: "Hey Pulse, find my seat"',
      'Real-time restroom and exit queue lengths',
      'Offline mode for poor network areas',
    ],
  },
];

const FeatureRow = React.memo(({ feature, index }) => {
  const isReversed = index % 2 !== 0;

  return (
    <article className={`feature-row ${isReversed ? 'reverse' : ''}`} aria-label={feature.title}>
      <div className="feature-info">
        <span className={`feature-tag ${feature.tagColor}`}>{feature.tag}</span>
        <h3>{feature.title}</h3>
        <p>{feature.desc}</p>
        <ul className="feature-bullets" aria-label={`${feature.title} highlights`}>
          {feature.bullets.map((b) => (
            <li key={b}>
              <span className="check" aria-hidden="true">✓</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="feature-image">
        <img
          src={feature.image}
          alt={feature.imageAlt}
          loading="lazy"
          decoding="async"
          width="700"
          height="480"
        />
        <div className="overlay" aria-hidden="true" />
      </div>
    </article>
  );
});

FeatureRow.displayName = 'FeatureRow';

const Features = () => (
  <section className="features" id="features" aria-labelledby="features-heading">
    <div className="container">
      <div className="section-label">
        <span className="line" aria-hidden="true" />
        THE SOLUTION
      </div>
      <h2 className="section-title" id="features-heading">
        Breakthrough features<br />that redefine venues.
      </h2>
      <p className="section-subtitle">
        Each feature is designed for zero friction — working for tech-savvy Gen Z,
        elderly fans, families, and international tourists alike.
      </p>

      <div className="features-list">
        {FEATURES.map((feature, i) => (
          <FeatureRow key={feature.tag} feature={feature} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Features;
