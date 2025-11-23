import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ExperienceSection } from './components/Experience';
import { Footer } from './components/Footer';
import { AiChat } from './components/AiChat';
import { TechBackground } from './components/TechBackground';

function App() {
  return (
    <div className="min-h-screen text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200 relative">
      <TechBackground />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <ExperienceSection />
      <Footer />
      <AiChat />
    </div>
  );
}

export default App;