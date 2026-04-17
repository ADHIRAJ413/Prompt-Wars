import React, { useState, useEffect, useCallback } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="nav-brand">
        <div className="nav-logo" aria-hidden="true">PA</div>
        <div className="nav-title">Pulse<span>Arena</span></div>
      </div>
      <ul className="nav-links" role="menubar">
        <li role="none"><a href="#problems" role="menuitem">Problems</a></li>
        <li role="none"><a href="#ai-solutions" role="menuitem">AI Solutions</a></li>
        <li role="none"><a href="#features" role="menuitem">Features</a></li>
        <li role="none"><a href="#journey" role="menuitem">Journey</a></li>
        <li role="none"><a href="#dashboard" role="menuitem">Dashboard</a></li>
        <li role="none"><a href="#metrics" role="menuitem">Impact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
