import './App.css'
import profileImg from './assets/JYOTHI NEHRU.jpg'
import navLogo from './assets/nehru_logo.png'
import heroTopImg from './assets/nehru_herosection.svg.jpeg'
import React, { useState, useEffect } from 'react'
import Programs from './Programs'
import Footer from './Footer'
import Registration from './Registration'
import { Landmark, Sprout, ShieldCheck } from 'lucide-react'

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (e, view, anchorId) => {
    e.preventDefault();
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      if (anchorId) {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo(0, 0);
      }
    }, 50);
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="nav-logo" style={{ cursor: 'pointer' }} onClick={(e) => handleNavClick(e, 'home')}>
          <img src={navLogo} alt="Foundation Logo" className="nav-logo-img" />
          <span className="logo-text">Jyothula Nehru Foundation</span>
        </div>
        <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="#home" className={currentView === 'home' ? 'active' : ''} onClick={(e) => handleNavClick(e, 'home')}>Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'home', 'about')}>About</a>
          <a href="#newsletter" className={currentView === 'newsletter' ? 'active' : ''} onClick={(e) => handleNavClick(e, 'newsletter')}>Newsletter</a>
        </nav>
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="btn-register" onClick={(e) => handleNavClick(e, 'registration')}>Registration</button>
          <div className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isMobileMenuOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></>
              ) : (
                <><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></>
              )}
            </svg>
          </div>
        </div>
      </header>
      {currentView === 'home' ? (
        <>
          <main>
            <div className="hero-banner-container">
              <img src={heroTopImg} alt="Hero Banner" className="hero-top-image" style={{ width: '100%', height: 'auto', display: 'block', transform: 'scale(1.03)', transformOrigin: 'top center' }} />
              <h2 className="hero-banner-overlay-text">విద్య - ఉపాధికల్పన లక్ష్యం</h2>
            </div>
            <section className="hero-section" style={{ paddingTop: '2rem' }}>
              <div className="hero-background"></div>

              <div className="hero-content" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
                <div className="hero-grid" style={{ display: 'block' }}>
                  {/* Text Content Column */}
                  <div className="text-col" style={{ width: '100%', textAlign: 'center' }}>
                    <h1 className="title" style={{ textAlign: 'center', marginBottom: '1rem' }}>
                      Jyothula Nehru Foundation
                    </h1>
                    <p className="intro" style={{ margin: '0 auto 3rem', textAlign: 'center' }}>
                      A prominent leader of the Telugu Desam Party (TDP) representing the Jaggampeta Assembly constituency.
                    </p>

                    <div className="cards-grid">
                      <div className="feature-card glass-panel">
                        <div className="card-header">
                          <div className="icon-wrapper">
                            <Landmark size={24} color="#b45309" strokeWidth={2} />
                          </div>
                          <h3>The Foundation</h3>
                        </div>
                        <p>
                          He operates the <strong>Jyothula Nehru Foundation</strong> (often working alongside the Srinivasa Seva Trust). The foundation focuses heavily on local welfare, offering free coaching for competitive teacher exams (DSC), arranging community weddings (Pelli Kanuka Mahotsavam), and supporting farming communities.
                        </p>
                      </div>

                      <div className="feature-card glass-panel">
                        <div className="card-header">
                          <div className="icon-wrapper">
                            <Sprout size={24} color="#b45309" strokeWidth={2} />
                          </div>
                          <h3>Major Initiative</h3>
                        </div>
                        <p>
                          In May 2026, the foundation made national news by coordinating a massive donation of <strong>1,600 tonnes (180 trucks) of dry fodder worth ₹1.85 crore</strong> to the Tirumala Tirupati Devasthanams (TTD) cow shelters.
                        </p>
                      </div>

                      <div className="feature-card glass-panel">
                        <div className="card-header">
                          <div className="icon-wrapper">
                            <ShieldCheck size={24} color="#b45309" strokeWidth={2} />
                          </div>
                          <h3>Political Career</h3>
                        </div>
                        <p>
                          <strong>First elected in 1994</strong>, he has served multiple terms as an <strong>MLA (1994, 1999, 2014, and 2024)</strong> and is a member of the official Panel of Speakers for the 16th Andhra Pradesh Assembly.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <Programs />
          </main>
          <Footer />
        </>
      ) : currentView === 'newsletter' ? (
        <>
          <main>
            <section id="newsletter" style={{ padding: '4rem 1rem', background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)', textAlign: 'center', minHeight: '100vh' }}>
              <h2 style={{ 
                  color: '#f8fafc', 
                  marginBottom: '2rem', 
                  fontSize: '2.5rem',
                  fontWeight: '700'
                }}>
                Monthly Newsletter
              </h2>
              
              <div style={{ 
                  maxWidth: '1000px', 
                  margin: '0 auto', 
                  height: '85vh', 
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  overflow: 'hidden'
                }}>
                <iframe src="/newsLetter.pdf" width="100%" height="100%" title="Newsletter" style={{ border: 'none', background: '#fff' }}></iframe>
              </div>
            </section>
          </main>
          <Footer />
        </>
      ) : (
        <Registration />
      )}
    </div>
  )
}

export default App
