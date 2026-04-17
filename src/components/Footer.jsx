import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>Pulse<span>Arena</span></h2>
            <p>The stadium with a nervous system.</p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Platform</h4>
              <ul>
                <li><a href="#features">Fan App</a></li>
                <li><a href="#dashboard">Ops Dashboard</a></li>
                <li><a href="#features">Smart Wearable</a></li>
                <li><a href="#features">Digital Twin</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Solutions</h4>
              <ul>
                <li><a href="#problems">Crowd Flow AI</a></li>
                <li><a href="#features">Zero-Wait Food</a></li>
                <li><a href="#features">AR Navigation</a></li>
                <li><a href="#features">Haptic Wayfinding</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Pulse Arena. All rights reserved.</span>
          <span>Built for stadiums that think.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
