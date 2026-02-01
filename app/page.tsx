"use client";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          background: #f8fafc;
          color: #1e293b;
          line-height: 1.6;
        }

        /* Demo Banner */
        .demo-banner {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: linear-gradient(90deg, #f59e0b, #d97706);
          color: white;
          text-align: center;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          z-index: 1001;
        }
        .demo-banner a { 
          color: white; 
          text-decoration: underline;
          font-weight: 600;
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 36px;
          left: 0;
          right: 0;
          background: rgba(15, 23, 42, 0.97);
          backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1000;
          border-bottom: 3px solid #dc2626;
        }

        .logo {
          font-size: 1.3rem;
          font-weight: 800;
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo span {
          color: #dc2626;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-links a {
          color: #e2e8f0;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: #dc2626;
        }

        .nav-cta {
          background: #dc2626;
          color: white !important;
          padding: 0.75rem 1.5rem;
          border-radius: 6px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .nav-cta:hover {
          background: #b91c1c;
          transform: translateY(-2px);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 100px;
          left: 0;
          right: 0;
          background: #0f172a;
          padding: 1rem;
          flex-direction: column;
          gap: 0.5rem;
          z-index: 999;
        }

        .mobile-menu.open {
          display: flex;
        }

        .mobile-menu a {
          color: white;
          text-decoration: none;
          padding: 0.75rem 1rem;
          border-radius: 6px;
          transition: background 0.2s;
        }

        .mobile-menu a:hover {
          background: rgba(220, 38, 38, 0.2);
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          display: flex;
          align-items: center;
          padding: 10rem 2rem 6rem;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dc2626' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }

        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-text h1 {
          font-size: 3.2rem;
          font-weight: 800;
          color: white;
          line-height: 1.15;
          margin-bottom: 1.5rem;
        }

        .hero-text h1 span {
          color: #dc2626;
        }

        .hero-text p {
          font-size: 1.2rem;
          color: #94a3b8;
          margin-bottom: 2rem;
          line-height: 1.7;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-primary {
          background: #dc2626;
          color: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
        }

        .btn-primary:hover {
          background: #b91c1c;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          border: 2px solid #64748b;
          transition: all 0.3s;
        }

        .btn-secondary:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .hero-visual {
          position: relative;
        }

        .hero-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .hero-card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .hero-card-icon {
          width: 60px;
          height: 60px;
          background: rgba(220, 38, 38, 0.2);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
        }

        .hero-card-title {
          color: white;
          font-size: 1.3rem;
          font-weight: 700;
        }

        .hero-card-subtitle {
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .hero-stat {
          text-align: center;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px;
        }

        .hero-stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: #dc2626;
        }

        .hero-stat-label {
          color: #94a3b8;
          font-size: 0.85rem;
        }

        /* Trust Bar */
        .trust-bar {
          background: #0f172a;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: center;
          gap: 3rem;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #94a3b8;
          font-size: 0.95rem;
        }

        .trust-icon {
          color: #22c55e;
          font-size: 1.3rem;
        }

        /* Services Section */
        .services {
          padding: 6rem 2rem;
          background: white;
        }

        .section-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 4rem;
        }

        .section-label {
          display: inline-block;
          background: rgba(220, 38, 38, 0.1);
          color: #dc2626;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 1rem;
        }

        .section-header p {
          color: #64748b;
          font-size: 1.1rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .service-card {
          background: #f8fafc;
          padding: 2rem;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border-color: #dc2626;
        }

        .service-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
        }

        .service-card h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.75rem;
        }

        .service-card p {
          color: #64748b;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Why Choose Us */
        .why-us {
          padding: 6rem 2rem;
          background: linear-gradient(135deg, #0f172a, #1e293b);
        }

        .why-us .section-header h2 {
          color: white;
        }

        .why-us .section-header p {
          color: #94a3b8;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          display: flex;
          gap: 1.5rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s;
        }

        .feature-card:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(220, 38, 38, 0.5);
        }

        .feature-icon {
          width: 50px;
          height: 50px;
          background: rgba(220, 38, 38, 0.2);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .feature-content h3 {
          color: white;
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .feature-content p {
          color: #94a3b8;
          font-size: 0.95rem;
        }

        /* CTA Section */
        .cta {
          padding: 5rem 2rem;
          background: #dc2626;
          text-align: center;
        }

        .cta h2 {
          font-size: 2.5rem;
          color: white;
          font-weight: 800;
          margin-bottom: 1rem;
        }

        .cta p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.2rem;
          margin-bottom: 2rem;
        }

        .cta-phone {
          font-size: 2.5rem;
          font-weight: 800;
          color: white;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: transform 0.3s;
        }

        .cta-phone:hover {
          transform: scale(1.05);
        }

        /* Contact Section */
        .contact {
          padding: 6rem 2rem;
          background: white;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .contact-info h2 {
          font-size: 2rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 1.5rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .contact-icon {
          width: 50px;
          height: 50px;
          background: rgba(220, 38, 38, 0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .contact-item h3 {
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .contact-item p, .contact-item a {
          color: #64748b;
          text-decoration: none;
        }

        .contact-item a:hover {
          color: #dc2626;
        }

        .contact-form {
          background: #f8fafc;
          padding: 2.5rem;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }

        .contact-form h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          outline: none;
          border-color: #dc2626;
        }

        .form-group textarea {
          min-height: 120px;
          resize: vertical;
        }

        /* Footer */
        footer {
          background: #0f172a;
          padding: 4rem 2rem 2rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 4rem;
        }

        .footer-brand h3 {
          font-size: 1.5rem;
          font-weight: 800;
          color: white;
          margin-bottom: 1rem;
        }

        .footer-brand h3 span {
          color: #dc2626;
        }

        .footer-brand p {
          color: #94a3b8;
          line-height: 1.7;
        }

        .footer-links h4 {
          color: white;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .footer-links ul {
          list-style: none;
        }

        .footer-links li {
          margin-bottom: 0.75rem;
        }

        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-links a:hover {
          color: #dc2626;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 3rem auto 0;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
          color: #64748b;
          font-size: 0.9rem;
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .demo-banner {
            font-size: 0.7rem;
            padding: 0.4rem 0.75rem;
          }

          nav {
            top: 28px;
            padding: 0.75rem 1rem;
          }

          .logo {
            font-size: 1rem;
          }

          .nav-links {
            display: none;
          }

          .nav-cta {
            padding: 0.5rem 0.75rem;
            font-size: 0.85rem;
          }

          .mobile-menu-btn {
            display: block;
          }

          .hero {
            padding: 9rem 1.5rem 4rem;
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .hero-text h1 {
            font-size: 2rem;
          }

          .hero-text p {
            font-size: 1rem;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .btn-primary, .btn-secondary {
            text-align: center;
            justify-content: center;
          }

          .trust-bar {
            gap: 1.5rem;
          }

          .trust-item {
            font-size: 0.85rem;
          }

          .section-header h2 {
            font-size: 1.75rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .cta h2 {
            font-size: 1.75rem;
          }

          .cta-phone {
            font-size: 1.75rem;
          }
        }
      `}</style>

      {/* Demo Banner */}
      <div className="demo-banner">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io">Learn More</a>
      </div>

      {/* Navigation */}
      <nav>
        <a href="#" className="logo">
          <span>AAA</span> Quality Auto
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#why-us">Why Us</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="tel:9545720001" className="nav-cta">📞 (954) 572-0001</a>
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
        <a href="#why-us" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
        <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Your Trusted <span>Auto Repair</span> Experts in Lauderhill</h1>
            <p>Family-owned shop with certified mechanics. We provide honest, reliable service for all makes and models — from routine maintenance to complex repairs.</p>
            <div className="hero-buttons">
              <a href="tel:9545720001" className="btn-primary">📞 Call Now: (954) 572-0001</a>
              <a href="#services" className="btn-secondary">View Services</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-header">
                <div className="hero-card-icon">🔧</div>
                <div>
                  <div className="hero-card-title">Full-Service Auto Shop</div>
                  <div className="hero-card-subtitle">Domestic, Import & Fleet</div>
                </div>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-number">30+</div>
                  <div className="hero-stat-label">Years Experience</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">5★</div>
                  <div className="hero-stat-label">Google Rating</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">Same</div>
                  <div className="hero-stat-label">Day Service</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">Fair</div>
                  <div className="hero-stat-label">Pricing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="trust-bar">
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Licensed & Insured
        </div>
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Certified Mechanics
        </div>
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Honest Estimates
        </div>
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Warranty on Repairs
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2>Complete Auto Care Under One Roof</h2>
          <p>From brakes to engines, we handle it all with precision and care</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🛞</div>
            <h3>Brake Repair</h3>
            <p>Complete brake system service including pads, rotors, fluid replacement, and ABS diagnostics.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔧</div>
            <h3>Engine Repair</h3>
            <p>Expert engine diagnostics and repairs. Check engine light? We'll find and fix the problem.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚙️</div>
            <h3>Transmission & Clutch</h3>
            <p>Full transmission service, clutch replacement, and timing belt repairs.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">❄️</div>
            <h3>A/C Repair</h3>
            <p>Stay cool in Florida heat. Complete A/C diagnostics, recharge, and repair services.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🚗</div>
            <h3>Suspension & Alignment</h3>
            <p>Smooth rides start here. Steering, suspension, and precision wheel alignment.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔋</div>
            <h3>Electrical & Charging</h3>
            <p>Battery replacement, alternator repair, and full electrical system diagnostics.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="why-us">
        <div className="section-header">
          <span className="section-label">Why Choose Us</span>
          <h2>The AAA Quality Difference</h2>
          <p>We treat every car like it's our own</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👨‍👩‍👧</div>
            <div className="feature-content">
              <h3>Family-Owned & Operated</h3>
              <p>We're your neighbors, not a chain. Personal service and genuine care for every customer.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <div className="feature-content">
              <h3>Fair, Honest Pricing</h3>
              <p>No hidden fees, no surprise charges. We explain everything before we start.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <div className="feature-content">
              <h3>30+ Years Experience</h3>
              <p>Three decades of keeping Lauderhill's cars on the road. Experience you can trust.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <div className="feature-content">
              <h3>Same-Day Service</h3>
              <p>Most repairs completed the same day. We know you need your car back ASAP.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Car Trouble? We Can Help!</h2>
        <p>Walk-ins welcome or schedule an appointment</p>
        <a href="tel:9545720001" className="cta-phone">
          📞 (954) 572-0001
        </a>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Location</h3>
                <p>7842 NW 44th St<br/>Lauderhill, FL 33351</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Phone</h3>
                <a href="tel:9545720001">(954) 572-0001</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <h3>Email</h3>
                <a href="mailto:info@lauderhillautorepairs.com">info@lauderhillautorepairs.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🕐</div>
              <div>
                <h3>Hours</h3>
                <p>Mon-Fri: 8am - 6pm<br/>Sat: 8am - 2pm<br/>Sun: Closed</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <h3>Request a Quote</h3>
            <form>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="John Smith" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="(954) 555-1234" />
              </div>
              <div className="form-group">
                <label>Service Needed</label>
                <select>
                  <option>Select a service...</option>
                  <option>Brake Repair</option>
                  <option>Engine Repair</option>
                  <option>Transmission</option>
                  <option>A/C Repair</option>
                  <option>Oil Change</option>
                  <option>Check Engine Light</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Tell us about your car issue..."></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Get Free Estimate
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <h3><span>AAA</span> Quality Complete Auto Repair</h3>
            <p>Family-owned auto repair shop serving Lauderhill and surrounding areas since 1995. We're committed to honest, reliable service at fair prices.</p>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Brake Repair</a></li>
              <li><a href="#services">Engine Repair</a></li>
              <li><a href="#services">Transmission</a></li>
              <li><a href="#services">A/C Repair</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Areas Served</h4>
            <ul>
              <li><a href="#">Lauderhill</a></li>
              <li><a href="#">Tamarac</a></li>
              <li><a href="#">Fort Lauderdale</a></li>
              <li><a href="#">Sunrise</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 AAA Quality Complete Auto Repair, LLC. All rights reserved.</p>
        </div>
      </footer>

      {/* Tracking Pixel */}
      <script dangerouslySetInnerHTML={{__html: `
        (function() {
          var params = new URLSearchParams(window.location.search);
          var ref = params.get('ref');
          if (ref) {
            var img = new Image();
            img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
          }
        })();
      `}} />
    </>
  );
}
