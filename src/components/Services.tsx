"use client";

import React from "react";
import { Code2, Cpu, Server, Sparkles, Video, Film } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Custom web applications built with modern frameworks like React, Next.js, and solid, high-performance responsive styling.",
  },
  {
    icon: Cpu,
    title: "AI Automation Engineering",
    desc: "Streamlining complex operations by designing autonomous AI workflows, customized agent networks, and robust n8n integrations.",
  },
  {
    icon: Server,
    title: "AI SaaS Building",
    desc: "Architecting scalable backend databases (Supabase/Firebase) paired with cutting-edge AI model APIs (OpenAI, Claude, Gemini).",
  },
  {
    icon: Sparkles,
    title: "Creative Development",
    desc: "Crafting highly interactive websites using Framer Motion, animations, and micro-interactions that captivate audiences.",
  },
  {
    icon: Video,
    title: "Professional Video Editing",
    desc: "High-production-value video editing including YouTube automation, podcast mastering, and professional color grading.",
  },
  {
    icon: Film,
    title: "Reels & Motion Graphics",
    desc: "Designing high-retention short-form content (Reels, TikToks, Shorts) packed with custom transitions and motion graphics.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <motion.section 
      id="services" 
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-col items-center py-8 sm:py-12 px-4 sm:px-0 w-full"
    >
      {/* Header */}
      <div className="text-center mb-12 sm:mb-16 max-w-2xl flex flex-col gap-4 px-4">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
          My <span className="text-primary-container">Services</span>
        </h2>
        <p className="font-sans text-base sm:text-lg text-text-muted">
          Comprehensive digital solutions engineered for scale and designed for impact. I bridge the gap between complex logic and beautiful interfaces.
        </p>
      </div>

      {/* Services Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full mb-12"
      >
        {services.map((srv, idx) => {
          const Icon = srv.icon;
          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                borderColor: "rgba(37,207,218,0.3)",
                boxShadow: "0 20px 40px rgba(37,207,218,0.12)"
              }}
              className="bg-[#141414b3] backdrop-blur-[20px] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col items-start transition-all duration-300 relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.3)] cursor-pointer"
            >
              {/* Blur circle glow on hover */}
              <div className="absolute -top-12 -left-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-primary-container/20 transition-all duration-500"></div>
              
              {/* Icon Circular Wrapper */}
              <div className="w-12 h-12 rounded-full bg-[#323536] flex items-center justify-center border border-white/5 mb-6 text-primary-container group-hover:scale-110 transition-transform duration-300 relative z-10">
                <Icon className="w-5 h-5" />
              </div>
              
              <h3 className="font-display text-xl font-bold text-white mb-3 relative z-10 group-hover:text-primary-container transition-colors duration-300">
                {srv.title}
              </h3>
              
              <p className="font-sans text-sm text-text-muted relative z-10 leading-relaxed">
                {srv.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Buttons with Hover/Tap animations */}
      <div className="flex flex-col xs:flex-row gap-4 w-full xs:w-auto px-4 sm:px-0 justify-center items-center">
        <motion.a
          href="#work"
          whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(37,207,218,0.4)" }}
          whileTap={{ scale: 0.96 }}
          className="bg-primary-container text-black font-semibold text-sm min-h-[48px] px-8 rounded-full transition-all flex items-center justify-center w-full xs:w-auto text-center"
        >
          View All Projects
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.04, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
          whileTap={{ scale: 0.96 }}
          className="bg-transparent border border-white/20 text-white font-semibold text-sm min-h-[48px] px-8 rounded-full transition-all flex items-center justify-center w-full xs:w-auto text-center"
        >
          Get in Touch
        </motion.a>
      </div>
    </motion.section>
  );
}
