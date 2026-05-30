import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

function App() {
  return (
    <div className="relative min-h-screen bg-dark-bg text-white overflow-hidden selection:bg-brand-purple/30 selection:text-white">
      {/* Subtle Noise overlay for premium aesthetic texture */}
      <div className="noise-bg" />
      
      {/* Interactive Cursor tracking glow */}
      <CursorGlow />

      {/* Main sticky navigation */}
      <Navbar />

      {/* Page Sections */}
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer credits and links */}
      <Footer />
    </div>
  );
}

export default App;
