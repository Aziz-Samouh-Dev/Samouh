import React from 'react';
import { EXPERIENCE } from '../constants';
import { Section } from './ui/Section';
import { ExperienceItem } from '../types';

const TimelineGroup = ({ title, items, delayOffset }: { title: string, items: ExperienceItem[], delayOffset: number }) => (
  <div className="relative">
    <Section delay={delayOffset}>
      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center transition-colors">
          <span className="w-8 h-px bg-apple-blue mr-4"></span> {title}
      </h3>
    </Section>
    
    <div className="border-l border-zinc-200 dark:border-white/10 ml-3 space-y-12 pb-4 transition-colors">
      {items.map((item, index) => (
        <Section key={item.id} delay={delayOffset + (index * 100)} className="relative pl-8 group">
          {/* Timeline Dot */}
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white dark:bg-zinc-900 border-2 border-zinc-300 dark:border-zinc-600 group-hover:border-apple-blue dark:group-hover:border-apple-blue group-hover:scale-125 transition-all duration-300"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
            <h4 className="text-lg md:text-xl font-semibold text-zinc-900 dark:text-white group-hover:text-apple-blue transition-colors">
              {item.role}
            </h4>
            <span className="text-sm font-mono text-zinc-500 dark:text-zinc-500 mt-1 sm:mt-0 shrink-0">
              {item.period}
            </span>
          </div>
          
          <div className="text-base font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            {item.company} <span className="text-zinc-400 mx-1">•</span> <span className="text-zinc-500 dark:text-zinc-500 text-sm font-normal">{item.location}</span>
          </div>
          
          {item.description && (
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-md">
              {item.description}
            </p>
          )}
        </Section>
      ))}
    </div>
  </div>
);

export const Experience: React.FC = () => {
  const workExperience = EXPERIENCE.filter(item => item.type === 'work');
  const education = EXPERIENCE.filter(item => item.type === 'education');

  return (
    <section id="experience" className="py-24 md:py-32 relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Section>
          <h2 className="text-3xl md:text-6xl font-bold text-zinc-900 dark:text-white mb-16 md:mb-24 tracking-tight transition-colors">
            Career Path.
          </h2>
        </Section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <TimelineGroup 
            title="Work Experience" 
            items={workExperience} 
            delayOffset={100} 
          />
          <TimelineGroup 
            title="Education" 
            items={education} 
            delayOffset={300} 
          />
        </div>
      </div>
    </section>
  );
};