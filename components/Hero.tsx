import React from 'react';
import { TypingEffect } from './TypingEffect';
import { HERO_STRINGS } from '../constants';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { FadeInSection } from './FadeInSection';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <FadeInSection delay={0}>
          <h2 className="text-emerald-400 font-mono text-sm sm:text-base mb-4 tracking-wide">HELLO WORLD, I AM</h2>
        </FadeInSection>
        
        <FadeInSection delay={200}>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-white tracking-tight mb-6">
            Alex Doe
          </h1>
        </FadeInSection>
        
        <FadeInSection delay={400}>
          <div className="text-xl sm:text-2xl md:text-3xl text-slate-400 mb-8 h-12">
            I am a <TypingEffect strings={HERO_STRINGS} />
          </div>
        </FadeInSection>
        
        <FadeInSection delay={600}>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-10 leading-relaxed">
            Crafting robust, scalable, and aesthetic web solutions. 
            Specializing in React, Node.js, and transforming complex problems into elegant code.
          </p>
        </FadeInSection>
        
        <FadeInSection delay={800}>
          <div className="flex justify-center space-x-6 mb-12">
            <a href="#" className="text-slate-400 hover:text-white transition-colors transform hover:scale-110">
              <Github className="h-8 w-8" />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors transform hover:scale-110">
              <Linkedin className="h-8 w-8" />
            </a>
            <a href="mailto:alex.dev@example.com" className="text-slate-400 hover:text-emerald-400 transition-colors transform hover:scale-110">
              <Mail className="h-8 w-8" />
            </a>
          </div>
        </FadeInSection>

        <FadeInSection delay={1000}>
          <div className="animate-bounce absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <ArrowDown className="h-6 w-6 text-slate-500" />
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};