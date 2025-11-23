import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/80 backdrop-blur-md border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <p className="text-slate-400 font-mono text-sm">
            Built with React & Tailwind
          </p>
          <p className="text-slate-600 text-xs mt-2">
            © {new Date().getFullYear()} Alex Doe. All rights reserved.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">
            <Github className="h-6 w-6" />
          </a>
          <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors">
            <Twitter className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};