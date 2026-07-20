"use client";

import React from "react";
import Image from "next/image";
import { Award } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const tagHover = {
    scale: 1.05,
    y: -2,
    borderColor: "rgba(37,207,218,0.4)",
    boxShadow: "0 5px 15px rgba(37,207,218,0.15)"
  };

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-8 sm:py-12 px-4 sm:px-0"
    >
      {/* Left: Bento Images Grid */}
      <div className="relative grid grid-cols-2 gap-4 h-[360px] xs:h-[450px] sm:h-[500px] md:h-[600px] w-full mb-8 lg:mb-0">
        {/* Glow background behind bento boxes */}
        <div className="absolute inset-0 bg-primary-container/10 blur-[80px] rounded-full z-0"></div>

        {/* Box 1: Workspace */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -4, borderColor: "rgba(37,207,218,0.3)", boxShadow: "0 25px 50px rgba(0,0,0,0.5)" }}
          className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-lg cursor-pointer transition-all duration-300"
        >
          <Image
            src="/images/coding.png"
            alt="Workspace"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 font-mono text-xs text-white uppercase tracking-wider font-semibold">
            Professional
          </div>
        </motion.div>

        {/* Box 2: Automation (translated down on sm+) */}
        <motion.div 
          whileHover={{ scale: 1.02, y: 4, borderColor: "rgba(37,207,218,0.3)", boxShadow: "0 25px 50px rgba(0,0,0,0.5)" }}
          className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-lg transform sm:translate-y-8 cursor-pointer transition-all duration-300"
        >
          <Image
            src="/images/automation.png"
            alt="AI workflow nodes"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 font-mono text-xs text-white uppercase tracking-wider font-semibold">
            Creative
          </div>
        </motion.div>

        {/* Box 3: Video Editing (translated up on sm+) */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -12, borderColor: "rgba(37,207,218,0.3)", boxShadow: "0 25px 50px rgba(0,0,0,0.5)" }}
          className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-lg transform sm:-translate-y-8 cursor-pointer transition-all duration-300"
        >
          <Image
            src="/images/video.png"
            alt="Video Editing Timeline"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 font-mono text-xs text-white uppercase tracking-wider font-semibold">
            Developer
          </div>
        </motion.div>

        {/* Box 4: Creative Workspace */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -4, borderColor: "rgba(37,207,218,0.3)", boxShadow: "0 25px 50px rgba(0,0,0,0.5)" }}
          className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-lg cursor-pointer transition-all duration-300"
        >
          <Image
            src="/images/workspace.png"
            alt="Creative Workspace"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 font-mono text-xs text-white uppercase tracking-wider font-semibold">
            Designer
          </div>
        </motion.div>

        {/* Overlapping Floating Badge */}
        <div className="absolute bottom-8 sm:bottom-16 left-1/2 -translate-x-1/2 bg-[#323536]/90 backdrop-blur-xl border border-primary-container/30 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-20 whitespace-nowrap scale-90 sm:scale-100">
          <Award className="w-5 h-5 text-primary-container" />
          <span className="font-mono text-xs font-bold text-white tracking-wider uppercase">3+ Years Experience</span>
        </div>
      </div>

      {/* Right: Text Content & Skills Matrix */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-10 w-full mt-8 lg:mt-0">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
          About <span className="text-primary-container">Me</span>
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-text-muted mb-10 leading-relaxed px-2 lg:px-0">
          I am a multi-disciplinary developer with a passion for building seamless digital products. My journey bridges the gap between intricate backend logic and polished front-end aesthetics. I believe code is poetry, and design is the stage.
        </p>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 sm:gap-y-10 mb-10 text-center sm:text-left w-full px-4 sm:px-0">
          {/* Category 1 */}
          <div>
            <div className="flex items-center gap-3 mb-4 justify-center sm:justify-start select-none">
              <div className="w-8 h-8 rounded-lg bg-[#25cfda]/10 border border-[#25cfda]/20 text-[#25cfda] flex items-center justify-center shadow-[0_0_15px_rgba(37,207,218,0.1)]">
                <span className="material-symbols-outlined !text-base">code</span>
              </div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider">Frontend</h4>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">React</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Next.js</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">TypeScript</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Tailwind CSS</motion.span>
            </div>
          </div>

          {/* Category 2 */}
          <div>
            <div className="flex items-center gap-3 mb-4 justify-center sm:justify-start select-none">
              <div className="w-8 h-8 rounded-lg bg-[#25cfda]/10 border border-[#25cfda]/20 text-[#25cfda] flex items-center justify-center shadow-[0_0_15px_rgba(37,207,218,0.1)]">
                <span className="material-symbols-outlined !text-base">psychology</span>
              </div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider">AI &amp; Automation</h4>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">n8n</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">OpenAI</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Claude</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Gemini</motion.span>
            </div>
          </div>

          {/* Category 3 */}
          <div>
            <div className="flex items-center gap-3 mb-4 justify-center sm:justify-start select-none">
              <div className="w-8 h-8 rounded-lg bg-[#25cfda]/10 border border-[#25cfda]/20 text-[#25cfda] flex items-center justify-center shadow-[0_0_15px_rgba(37,207,218,0.1)]">
                <span className="material-symbols-outlined !text-base">movie</span>
              </div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider">Video Editing</h4>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Premiere Pro</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">After Effects</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">CapCut</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Motion Graphics</motion.span>
            </div>
          </div>

          {/* Category 4 */}
          <div>
            <div className="flex items-center gap-3 mb-4 justify-center sm:justify-start select-none">
              <div className="w-8 h-8 rounded-lg bg-[#25cfda]/10 border border-[#25cfda]/20 text-[#25cfda] flex items-center justify-center shadow-[0_0_15px_rgba(37,207,218,0.1)]">
                <span className="material-symbols-outlined !text-base">database</span>
              </div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider">Tools &amp; Backend</h4>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Git</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Docker</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Supabase</motion.span>
              <motion.span whileHover={tagHover} className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container font-mono text-xs border border-primary-container/20 cursor-default transition-colors">Firebase</motion.span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col xs:flex-row gap-4 w-full xs:w-auto justify-center lg:justify-start items-center px-4 sm:px-0">
          <motion.button 
            whileHover={{ scale: 1.04, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
            whileTap={{ scale: 0.96 }}
            className="bg-[#1d2021]/50 border border-white/10 backdrop-blur-md text-white font-semibold text-sm min-h-[48px] px-8 rounded-full transition-all w-full xs:w-auto flex items-center justify-center"
          >
            Learn More
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
