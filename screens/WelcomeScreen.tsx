import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { Button } from '../components/Button';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative bg-white dark:bg-[#0b1120] p-6 transition-colors duration-300">
      
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.6] dark:opacity-[0.2] pointer-events-none" />
      
      {/* Radial Gradient overlay to fade edges */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-[#0b1120] dark:via-transparent dark:to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl animate-slide-up">
        {/* Logo Container */}
        <div className="mb-10 p-5 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl shadow-xl shadow-emerald-500/20 rotate-3 hover:rotate-0 transition-transform duration-500">
          <Terminal size={56} className="text-white" />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
            Zeeshan
          </span>
        </h1>
        
        <p className="text-slate-600 dark:text-slate-400 text-xl mb-12 font-medium max-w-md mx-auto">
          Full Stack Engineer crafting robust web applications from Lahore, Pakistan.
        </p>

        <Button onClick={onStart} className="text-base px-10 py-4 w-full md:w-auto">
          View Portfolio
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
      
      {/* Footer decorative text */}
      <div className="absolute bottom-6 text-slate-400 dark:text-slate-600 text-xs tracking-widest uppercase font-bold">
        MERN • Cloud • Architecture
      </div>
    </div>
  );
};