import React from 'react';
import { ArrowLeft, BookOpen, Code, Coffee } from 'lucide-react';
import { UserProfile } from '../types';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface AboutScreenProps {
  user: UserProfile;
  onBack: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ user, onBack }) => {
  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-[#0b1120] transition-colors duration-300">
      
      {/* App Bar */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-[#0b1120]/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="mr-3 !p-2 h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <ArrowLeft size={22} />
            </Button>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Resume</h2>
          </div>
          <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
            Open for work
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-8 pb-16">
        
        {/* Education Section */}
        <section className="animate-slide-up">
            <div className="flex items-center mb-5">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg mr-3">
                    <BookOpen size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Education</h3>
            </div>
            <div className="relative border-l-2 border-gray-200 dark:border-slate-700 ml-4 space-y-8">
                {user.education.map((edu, index) => (
                    <div key={index} className="relative pl-8">
                        {/* Timeline dot */}
                        <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-[#0b1120] border-4 border-blue-500"></div>
                        
                        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                             <h4 className="font-bold text-lg text-slate-900 dark:text-white">{edu.degree}</h4>
                             <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded uppercase tracking-wider mt-2 sm:mt-0 w-fit">{edu.year}</span>
                          </div>
                          <p className="text-emerald-600 dark:text-emerald-400 font-medium">{edu.institution}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Skills Section */}
        <section className="animate-slide-up delay-100">
            <div className="flex items-center mb-5">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg mr-3">
                    <Code size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Tech Stack</h3>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
                <div className="flex flex-wrap gap-3">
                    {user.skills.map((skill, index) => (
                        <span 
                            key={index}
                            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-gray-50 text-slate-700 dark:bg-slate-700/50 dark:text-slate-200 border border-gray-200 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors cursor-default"
                        >
                            {skill.name}
                        </span>
                    ))}
                </div>
            </div>
        </section>

        {/* Hobbies Section */}
        <section className="animate-slide-up delay-200">
            <div className="flex items-center mb-5">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg mr-3">
                    <Coffee size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Interests</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {user.hobbies.map((hobby, index) => (
                    <div key={index} className="flex items-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 mr-3"></div>
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{hobby}</span>
                    </div>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
};