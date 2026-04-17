import React, { lazy, Suspense } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

/* Lazy-load below-fold sections for performance */
const Problems = lazy(() => import('./components/Problems'));
const AISolutions = lazy(() => import('./components/AISolutions'));
const GeminiShowcase = lazy(() => import('./components/GeminiShowcase'));
const Features = lazy(() => import('./components/Features'));
const Journey = lazy(() => import('./components/Journey'));
const LiveDashboard = lazy(() => import('./components/LiveDashboard'));
const Metrics = lazy(() => import('./components/Metrics'));
const Footer = lazy(() => import('./components/Footer'));
const MarqueeTicker = lazy(() => import('./components/MarqueeTicker'));
const SectionConnector = lazy(() => import('./components/SectionConnector'));
const CTABanner = lazy(() => import('./components/CTABanner'));

const SectionLoader = () => (
  <div className="section-loader" role="status" aria-label="Loading section">
    <span className="sr-only">Loading...</span>
  </div>
);

function App() {
  return (
    <div className="app">
      {/* Ambient floating background orbs */}
      <div className="ambient-orbs" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
        <div className="ambient-orb orb-4" />
        <div className="ambient-orb orb-5" />
      </div>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionLoader />}>
          <MarqueeTicker />
          <Problems />
          <SectionConnector variant="default" />
          <AISolutions />
          <SectionConnector variant="pulse" />
          <GeminiShowcase />
          <SectionConnector variant="energy" />
          <Features />
          <SectionConnector variant="default" />
          <Journey />
          <SectionConnector variant="pulse" />
          <LiveDashboard />
          <SectionConnector variant="energy" />
          <Metrics />
          <CTABanner />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
