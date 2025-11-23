import React from 'react';
import { SERVICES } from '../constants';
import { SkillsChart } from './SkillsChart';
import { FadeInSection } from './FadeInSection';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <FadeInSection delay={200}>
            <div>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                I'm a passionate Software Engineer based in Zimbabwe with over 6 years of experience in building digital products.
                I have a serious passion for UI effects, animations, and creating intuitive, dynamic user experiences.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Fan of NBA, outdoor activities, TV series, and coding. An organized person, problem solver, independent employee with high attention to detail.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {SERVICES.map((service, idx) => (
                  <div key={idx} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                    <service.icon className="h-8 w-8 text-emerald-400 mb-4" />
                    <h3 className="text-white font-bold mb-2">{service.title}</h3>
                    <p className="text-slate-400 text-sm">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div id="skills" className="bg-slate-900/50 rounded-2xl p-4 border border-slate-700/50 backdrop-blur-sm">
              <h3 className="text-center text-xl text-slate-200 font-mono mb-4">&lt;SkillsRadar /&gt;</h3>
              <SkillsChart />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};
