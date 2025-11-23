import React from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase } from 'lucide-react';
import { FadeInSection } from './FadeInSection';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-800/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
        </FadeInSection>

        <div className="relative border-l border-slate-700 ml-3 sm:ml-6 space-y-12">
          {EXPERIENCE.map((job, idx) => (
            <FadeInSection key={job.id} delay={idx * 200}>
              <div className="relative pl-8 sm:pl-12 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 h-5 w-5 rounded-full border-4 border-slate-900 bg-emerald-500 group-hover:scale-125 transition-transform duration-300"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {job.role}
                  </h3>
                  <span className="text-sm font-mono text-slate-500 mt-1 sm:mt-0 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                    {job.period}
                  </span>
                </div>
                
                <div className="flex items-center text-emerald-500 mb-4">
                  <Briefcase className="h-4 w-4 mr-2" />
                  <span className="font-medium">{job.company}</span>
                </div>
                
                <p className="text-slate-400 leading-relaxed">
                  {job.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};
