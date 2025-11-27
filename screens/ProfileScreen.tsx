import React from 'react';
import { MapPin, Mail, Phone, Github, Linkedin, Twitter, User } from 'lucide-react';
import { UserProfile } from '../types';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface ProfileScreenProps {
  user: UserProfile;
  onNavigateToAbout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onNavigateToAbout }) => {
  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-[#0b1120] pb-24 relative transition-colors duration-300">
      
      {/* Banner Image */}
      <div className="h-48 w-full bg-gradient-to-r from-emerald-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-20 relative z-10 animate-slide-up">
        
        {/* Header Section with Squircle Avatar */}
        <div className="flex flex-col md:flex-row items-center md:items-end mb-8 text-center md:text-left">
          <div className="relative">
            <div className="h-40 w-40 rounded-3xl bg-white dark:bg-[#0b1120] p-1.5 shadow-2xl rotate-3 hover:rotate-0 transition-all duration-300">
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-full h-full object-cover rounded-2xl bg-gray-200"
              />
            </div>
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 border-4 border-white dark:border-[#0b1120] rounded-full"></div>
          </div>
          
          <div className="md:ml-6 mt-4 md:mt-0 md:mb-4 flex-1">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{user.name}</h1>
            <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-lg flex items-center justify-center md:justify-start">
              {user.profession}
            </p>
            <div className="flex items-center justify-center md:justify-start text-slate-500 dark:text-slate-400 text-sm mt-1">
               <MapPin size={14} className="mr-1" />
               {user.location}
            </div>
          </div>

          <div className="mt-6 md:mt-0 flex space-x-3">
             {/* Social Mini Buttons */}
             {user.socials.map((social) => (
               <a 
                 key={social.platform}
                 href={social.url}
                 className="p-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500 transition-all"
               >
                 {social.platform === 'GitHub' && <Github size={20} />}
                 {social.platform === 'LinkedIn' && <Linkedin size={20} />}
                 {social.platform === 'Twitter' && <Twitter size={20} />}
               </a>
             ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Info Column */}
          <div className="md:col-span-2 space-y-6">
            <Card title="About Me" className="border-l-4 border-l-emerald-500">
               <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                 {user.bio}
               </p>
            </Card>

            {/* Contact Info Compact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-lg">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Email</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200">{user.email}</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-lg">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Phone</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Side Column (CTA) */}
          <div className="md:col-span-1">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-emerald-900/40 dark:to-slate-900 rounded-xl p-6 text-white shadow-lg">
              <h3 className="font-bold text-lg mb-2">Detailed Profile</h3>
              <p className="text-slate-300 text-sm mb-6">Explore my education history, technical skills, and hobbies.</p>
              <Button 
                onClick={onNavigateToAbout}
                variant="primary"
                fullWidth
                className="bg-emerald-500 hover:bg-emerald-600 text-white border-none"
              >
                View Details <User size={16} className="ml-2" />
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};