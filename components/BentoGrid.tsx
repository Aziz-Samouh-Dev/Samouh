import React, { useRef, useState } from 'react';
import { SKILLS, PERSONAL_INFO } from '../constants';
import { Section } from './ui/Section';
import { Download, FileText, ArrowRight } from 'lucide-react';

// Helper for spotlight effect
const SpotlightCard = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <Section delay={delay} className={`relative overflow-hidden rounded-3xl bg-white dark:bg-[#1c1c1e] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none group ${className}`}>
      <div 
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative h-full w-full"
      >
        {/* Spotlight Gradient */}
        <div 
          className="pointer-events-none absolute -inset-px transition opacity duration-300"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(41, 151, 255, 0.15), transparent 40%)`
          }}
        />
        
        {/* Content */}
        <div className="relative h-full">
          {children}
        </div>
      </div>
    </Section>
  );
};

export const BentoGrid: React.FC = () => {
  const allSkills = SKILLS.flatMap(s => s.skills); // Flatten skills for marquee

  return (
    <section id="skills" className="py-24 relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Section>
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight transition-colors text-center">
              Expertise & Profile.
            </h2>
          </div>
        </Section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          
          {/* About Card - Large */}
          <SpotlightCard className="md:col-span-2 row-span-1">
            <div className="relative z-10 h-full flex flex-col justify-between gap-8 md:gap-0 p-6 md:p-8">
              <div>
                <h3 className="text-zinc-500 dark:text-zinc-400 text-sm font-semibold uppercase tracking-wider mb-2 transition-colors">About Me</h3>
                <p className="text-xl md:text-3xl font-medium text-zinc-900 dark:text-white leading-snug max-w-2xl transition-colors">
                  {PERSONAL_INFO.about}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Agile/Scrum", "Team Player", "Problem Solver"].map((tag) => (
                   <span key={tag} className="px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-white/10 text-sm text-zinc-700 dark:text-white border border-zinc-200 dark:border-white/5 backdrop-blur-sm">
                     {tag}
                   </span>
                ))}
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-500/10 dark:bg-blue-600/20 rounded-full blur-[80px] group-hover:bg-blue-500/20 dark:group-hover:bg-blue-600/30 transition-all duration-500" />
          </SpotlightCard>

          {/* Profile Photo Card */}
          <Section delay={100} className="md:col-span-1 row-span-1 relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 min-h-[300px] md:min-h-0 shadow-sm dark:shadow-none transition-colors duration-500">
            <img 
              src="./about.png" 
              alt="Profile" 
              className="w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-700"
            />
             <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/90 to-transparent backdrop-blur-[2px]">
                <p className="text-white font-semibold">Based in Morocco</p>
                <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <p className="text-zinc-200 text-sm">Available for hire</p>
                </div>
             </div>
          </Section>

          {/* Tech Stack Marquee */}
          <Section delay={200} className="md:col-span-2 relative overflow-hidden rounded-3xl bg-white dark:bg-[#1c1c1e] border border-zinc-200 dark:border-white/10 py-8 shadow-sm dark:shadow-none hover-pause group">
            <div className="flex flex-col justify-center items-center h-full">
                <h3 className="text-zinc-500 dark:text-zinc-400 text-sm font-semibold uppercase tracking-wider mb-6">Technical Arsenal</h3>
                
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-white dark:from-[#1c1c1e] to-transparent z-10"></div>
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-white dark:from-[#1c1c1e] to-transparent z-10"></div>

                {/* Infinite Scroll Track */}
                <div className="flex overflow-hidden w-full">
                    <div className="flex animate-scroll whitespace-nowrap group-hover:[animation-play-state:paused]">
                        {/* Repeat 3 times for smooth infinite loop */}
                        {[...allSkills, ...allSkills, ...allSkills].map((skill, i) => (
                            <div key={i} className="mx-2 px-6 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-white/5 text-zinc-800 dark:text-zinc-200 font-medium flex items-center gap-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all cursor-default">
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </Section>

          {/* Resume / CV Card - Dedicated Grid Item */}
          <SpotlightCard delay={300} className="md:col-span-1 row-span-1">
            <a 
              href={PERSONAL_INFO.resume}
              download
              className="relative z-10 h-full w-full flex flex-col justify-between p-6 md:p-8 cursor-pointer group/cv"
            >
              <div className="flex justify-between items-start">
                 <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-white/10 flex items-center justify-center text-zinc-900 dark:text-white group-hover/cv:bg-blue-500 group-hover/cv:text-white transition-all duration-300">
                    <FileText size={24} />
                 </div>
                 <div className="p-2 rounded-full bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 group-hover/cv:border-blue-500/50 transition-colors">
                    <ArrowRight size={16} className="text-zinc-400 dark:text-zinc-500 group-hover/cv:text-blue-500 transition-colors -rotate-45 group-hover/cv:rotate-0 transform duration-300" />
                 </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 group-hover/cv:text-blue-500 transition-colors">Resume</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                   Click to view and download my professional CV in PDF format.
                </p>
              </div>
            </a>
          </SpotlightCard>

        </div>
      </div>
    </section>
  );
};