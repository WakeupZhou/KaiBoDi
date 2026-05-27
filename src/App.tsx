/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Business from './components/Business';
import Advantages from './components/Advantages';
import Milestones from './components/Milestones';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Handle smooth navigation scrolling to target elements
  const handleNavigate = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      // Offset scroll height for sticky navbar
      const yOffset = -76; 
      const y = targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Scroll spy effect to highlight navigation in real-time
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 120; // safe offset matching mid viewport
      const sections = ['hero', 'about', 'business', 'advantages', 'milestones', 'contact'];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    // Trigger initial spy on load
    handleScrollSpy();

    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      
      {/* Sticky Top Header Navigation */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* HERO SECTION */}
        <Hero 
          onNavigateToContact={() => handleNavigate('contact')} 
          onNavigateToBusiness={() => handleNavigate('business')} 
        />

        {/* ABOUT US SECTION */}
        <AboutUs />

        {/* BUSINESS PILLARS & CATALOG MATCHING SECTION */}
        <Business />

        {/* CORE ADVANTAGES SECTION */}
        <Advantages />

        {/* MILESTONES & BELIEFS TIMELINE SECTION */}
        <Milestones />

        {/* CONTACT US & BOM ESTIMATOR SECTION */}
        <Contact />
      </main>

      {/* COMPLIANT CORPORATE FOOTER */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
