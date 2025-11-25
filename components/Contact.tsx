
import React from 'react';
import { Mail, Phone, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { Section } from './ui/Section';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-zinc-100 dark:bg-zinc-950 border-t border-zinc-200 dark:border-white/10 pt-24 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="space-y-8">
            <Section>
               <h2 className="text-5xl md:text-7xl font-bold text-zinc-900 dark:text-white tracking-tighter mb-6 transition-colors">
                 Let's work <br /> <span className="text-zinc-500 dark:text-zinc-600 transition-colors">together.</span>
               </h2>
            </Section>
            <Section delay={100}>
               <div className="flex flex-wrap gap-4">
                 <a 
                   href={`mailto:${PERSONAL_INFO.email}`} 
                   className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black font-semibold rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
                 >
                   Email Me
                 </a>
                 <a 
                   href={`https://${PERSONAL_INFO.linkedin}`}
                   target="_blank"
                   rel="noreferrer" 
                   className="px-8 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-semibold rounded-full border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                 >
                   LinkedIn
                 </a>
               </div>
            </Section>
          </div>

          <div className="grid grid-cols-1 gap-8 place-content-center">
            <Section delay={200}>
                <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-white/5">
                        <Mail size={20} />
                    </div>
                    <span className="text-lg">{PERSONAL_INFO.email}</span>
                </div>
            </Section>

            <Section delay={300}>
                <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-white/5">
                        <Phone size={20} />
                    </div>
                    <span className="text-lg">{PERSONAL_INFO.phone}</span>
                </div>
            </Section>

            <Section delay={400}>
                <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-white/5">
                        <MapPin size={20} />
                    </div>
                    <span className="text-lg">{PERSONAL_INFO.location}</span>
                </div>
            </Section>
          </div>
        </div>

        <div className="border-t border-zinc-200 dark:border-white/10 pt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6 text-sm text-zinc-500 transition-colors">
          <p>&copy; {new Date().getFullYear()} Aziz Samouh. All rights reserved.</p>
          
          <div className="flex flex-col md:flex-row items-center gap-6">
             <div className="flex items-center gap-6">
                <a href={`https://${PERSONAL_INFO.github}`} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Github size={18} /></a>
                <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Linkedin size={18} /></a>
                <a href={PERSONAL_INFO.whatsapp} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.464-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.506-.669-.514-.172-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </a>
                <a href={PERSONAL_INFO.telegram} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Send size={18} /></a>
             </div>
          </div>
        </div>

      </div>

      {/* Massive Footer Logo */}
      <div className="w-full flex justify-center items-end pointer-events-none select-none">
       <h1
  className="text-[20vw] md:text-[24vw] font-black text-transparent bg-clip-text
             bg-[linear-gradient(to_bottom,#a1a1aa,#18181b)] 
             dark:bg-[linear-gradient(to_bottom,#71717a,#18181b)]
             leading-[0.8] tracking-tighter -mb-4 md:-mb-10 lg:-mb-14 text-center 
             transition-all duration-500"
>
  Samouh<span className="text-apple-blue">.</span>
</h1>
      </div>
    </footer>
  );
};