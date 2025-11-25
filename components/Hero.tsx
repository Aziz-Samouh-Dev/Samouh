"use client";

import React, { useEffect, useState } from "react";
import { PERSONAL_INFO, IMAGES } from "../constants";
import { Section } from "./ui/Section";
import { Sparkles, ArrowRight } from "lucide-react";

interface HeroProps {
  onViewWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewWork }) => {
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatches
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-32 pb-12 md:pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col lg:items-start items-center text-center lg:text-left z-10 order-1">

            <Section delay={100}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 text-xs font-semibold tracking-wide uppercase mb-6">
                <Sparkles size={12} />
                <span>Full Stack Developer</span>
              </div>
            </Section>

            <Section delay={200}>
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-zinc-900 dark:text-white mb-6 md:mb-8 leading-[0.9] transition-colors">
                Aziz <br />
            
         <span
  className="
    text-transparent bg-clip-text
    dark:bg-[linear-gradient(90deg,#fff,#a1a1aa,#3f3f46)]
    bg-[linear-gradient(90deg,#18181b,#71717a,#18181b)]
  "

>
  Samouh
</span>

              </h1>
            </Section>

            <Section delay={300}>
              <p className="text-lg md:text-3xl text-zinc-600 dark:text-[#86868b] max-w-xl font-normal leading-relaxed md:leading-normal mb-8 md:mb-10 transition-colors">
                {PERSONAL_INFO.tagline} <br />
                Building{" "}
                <span
                  className="bg-clip-text text-transparent font-bold"
                  style={{ backgroundImage: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}
                >
                  immersive
                </span>

                web experiences with{" "}
                <span className="text-zinc-900 dark:text-white font-medium">Laravel</span> &{" "}
                <span className="text-zinc-900 dark:text-white font-medium">React</span>.
              </p>
            </Section>

            <Section delay={400}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-8">
                <a
                  href="#contact"
                  className="relative inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-medium text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  Contact Me
                </a>

                <button
                  onClick={onViewWork}
                  className="group inline-flex items-center gap-2 text-base md:text-lg font-medium text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  View Work
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </Section>

          </div>

          {/* Right Image */}
          <Section delay={500} className="w-full lg:w-1/2 flex justify-center lg:justify-end relative perspective-1000 order-2 lg:order-2 mt-8 lg:mt-0">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-[600px] aspect-4/5 mx-auto lg:mx-0">

              <div className="relative w-full h-full rounded-4xl lg:rounded-[3rem] overflow-hidden bg-zinc-200 dark:bg-zinc-900 shadow-2xl transition-colors duration-500 group">
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0 group-hover:opacity-0 transition-opacity duration-500 z-10"
                  style={{ backgroundImage: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))' }}
                ></div>
                <img
                  src={IMAGES.hero}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div
                className="absolute inset-0 -z-10 rounded-4xl lg:rounded-[3rem] blur-3xl lg:blur-[60px] opacity-40 dark:opacity-30"
                style={{ backgroundImage: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
              ></div>

            </div>
          </Section>

        </div>
      </div>
    </div>
  );
};
