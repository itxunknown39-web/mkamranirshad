"use client";

import React from "react";
import { Code2, Cpu, Video, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code2,
    desc: "Crafting scalable, stateful, and interactive user interfaces.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Firebase",
      "Supabase",
    ],
  },
  {
    title: "AI & Automations",
    icon: Cpu,
    desc: "Integrating cognitive AI models and orchestrating tasks.",
    skills: [
      "OpenAI",
      "Claude",
      "Gemini",
      "n8n Workflows",
      "Docker Containers",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Video & Motion Production",
    icon: Video,
    desc: "Editing, post-production, and digital asset rendering.",
    skills: [
      "Premiere Pro",
      "After Effects",
      "CapCut",
      "Podcast Editing",
      "Reels / Short Form",
      "Long Form Editing",
      "Motion Graphics",
      "YouTube Automation",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const categoryVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function renderSkillIcon(skill: string) {
  switch (skill.toLowerCase()) {
    case "react":
      return (
        <svg viewBox="-11.5 -10.23 23 20.46" className="w-3.5 h-3.5 fill-none stroke-[#61dafb]" strokeWidth="1.2">
          <circle r="2.05" fill="#61dafb"/>
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </svg>
      );
    case "next.js":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-white">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6.663 19.349l-6.857-9.006v9.006H10.13V5.51h1.676l6.857 9.006V5.51h1.676v13.839h-1.676z" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <rect width="24" height="24" rx="4" fill="#3178c6"/>
          <text x="19" y="17.5" fill="white" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">TS</text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <rect width="24" height="24" rx="4" fill="#f7df1e"/>
          <text x="19" y="17.5" fill="black" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">JS</text>
        </svg>
      );
    case "tailwind css":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#06B6D4]">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
        </svg>
      );
    case "node.js":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#339933]">
          <path d="M12 2L2 7.8v10.4L12 24l10-5.8V7.8L12 2zm-1 18.5V9.1L4 13.1v5.3l7 3.6zm2 0l7-3.6v-5.3l-7-4v11.4z"/>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <rect width="24" height="24" rx="4" fill="#303030"/>
          <text x="12" y="15" fill="white" fontSize="8" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">EX</text>
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#FFCA28]">
          <path d="M5.1 19.3L12 2l2.3 4.8 1-.6L13.1.6c-.4-.4-1.1-.4-1.5 0L3.8 15.3c.4.3.8.7 1.3 4zM18.9 15.3L12.7.6c-.2-.4-.7-.4-.9 0L10.3 3.5l8.6 11.8zM19.1 19.3l-1.3-2.5-8.8-12.1c-.3-.4-1-.3-1.1.2L3.1 19.3c-.2.5.2 1.1.8 1.1h14.4c.6 0 1-.6.8-1.1z"/>
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#3ECF8E]">
          <path d="M21.36 9.352a1.272 1.272 0 0 0-1.104-.68h-6.19l3.525-6.852a1.272 1.272 0 0 0-1.83-1.572L3.158 12.355a1.272 1.272 0 0 0 1.104 2.247h6.19l-3.525 6.852a1.272 1.272 0 0 0 1.83 1.572l12.603-12.107a1.272 1.272 0 0 0 0-1.567z"/>
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#10a37f]">
          <path d="M21.3 10.6a5.5 5.5 0 0 0-2.4-4.2 5.5 5.5 0 0 0-6.1-.3 5.5 5.5 0 0 0-5-4.8 5.5 5.5 0 0 0-5.7 4.1A5.5 5.5 0 0 0 .5 9.6a5.5 5.5 0 0 0 2.4 4.2 5.5 5.5 0 0 0 6.1.3 5.5 5.5 0 0 0 5 4.8 5.5 5.5 0 0 0 5.7-4.1 5.5 5.5 0 0 0 1.6-4.2zM12 13.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#d97757]">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.66 0 3 1.34 3 3v1.78c.89.4 1.58 1.19 1.8 2.15l.1 2.46z"/>
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#4285F4]">
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"/>
        </svg>
      );
    case "n8n workflows":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-[#FF6C37]" strokeWidth="2.5">
          <circle cx="6" cy="12" r="3"/>
          <circle cx="18" cy="12" r="3"/>
          <line x1="9" y1="12" x2="15" y2="12"/>
        </svg>
      );
    case "docker containers":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#2496ED]">
          <path d="M13.983 8.878h-2.73v2.73h2.73zm-3.137 0H8.116v2.73h2.73zm3.137-3.137h-2.73v2.73h2.73zm-3.137 0H8.116v2.73h2.73zm-3.137 3.137H5.379v2.73h2.73zm-3.137 0H2.242v2.73h2.73zm6.274-6.274h-2.73v2.73h2.73zm-3.137 0H8.116v2.73h2.73zm9.411 9.411h-2.73v2.73h2.73zm-3.137 0h-2.73v2.73h2.73zm3.137-3.137h-2.73v2.73h2.73zm-3.137 0h-2.73v2.73h2.73zm6.274 3.137h-2.73v2.73h2.73zM22.347 8.07c-.114-.528-.456-.998-.94-1.31-.485-.314-1.083-.456-1.682-.399a6.002 6.002 0 0 0-5.613 5.584c-.028.285-.114.542-.256.77l-1.026 1.624a.855.855 0 0 1-.741.399h-9.97v3.42a1.71 1.71 0 0 0 1.71 1.71h14.535a6.84 6.84 0 0 0 6.84-6.84v-4.96z" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#F05032]">
          <path d="M23.546 10.93L13.07.45a1.5 1.5 0 0 0-2.13 0L8.005 3.385l3.183 3.185a2.993 2.993 0 0 1 4.288 4.29a3.01 3.01 0 0 1-4.08 4.076L8.199 11.75l-4.8 4.8a1.5 1.5 0 0 0 0 2.13l10.476 10.48a1.5 1.5 0 0 0 2.13 0l10.476-10.48a1.5 1.5 0 0 0 0-2.13zM6.927 8.197a3 3 0 1 0-4.24 4.24 3 3 0 0 0 4.24-4.24z"/>
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-white">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      );
    case "premiere pro":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <rect width="24" height="24" rx="4" fill="#181830" stroke="#9999FF" strokeWidth="1.2"/>
          <text x="12" y="15" fill="#9999FF" fontSize="9" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">Pr</text>
        </svg>
      );
    case "after effects":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <rect width="24" height="24" rx="4" fill="#1d102f" stroke="#D199FF" strokeWidth="1.2"/>
          <text x="12" y="15" fill="#D199FF" fontSize="9" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">Ae</text>
        </svg>
      );
    case "capcut":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-[#25cfda]" strokeWidth="2">
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <line x1="20" y1="4" x2="8.12" y2="10.8" />
          <line x1="20" y1="20" x2="8.12" y2="13.2" />
        </svg>
      );
    case "podcast editing":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-[#25cfda]" strokeWidth="2">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
          <path d="M19 10v1a7 7 0 0 1-14 0v-1"/>
          <line x1="12" y1="18" x2="12" y2="22"/>
        </svg>
      );
    case "reels / short form":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-[#25cfda]" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M11 10l3 2-3 2z" fill="currentColor"/>
        </svg>
      );
    case "long form editing":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-[#25cfda]" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <line x1="7" y1="2" x2="7" y2="22"/>
          <line x1="17" y1="2" x2="17" y2="22"/>
          <line x1="2" y1="7" x2="22" y2="7"/>
          <line x1="2" y1="17" x2="22" y2="17"/>
        </svg>
      );
    case "motion graphics":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-[#25cfda]" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="6"/>
          <line x1="12" y1="18" x2="12" y2="22"/>
        </svg>
      );
    case "youtube automation":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#FF0000]">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.53 3.545 12 3.545 12 3.545s-7.53 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.022 0 12 0 12s0 3.978.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.858.507 9.388.507 9.388.507s7.53 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.978 24 12 24 12s0-3.978-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      );
    default:
      return <CheckCircle2 className="w-3.5 h-3.5 text-primary-container" />;
  }
}

export default function Skills() {
  return (
    <motion.section 
      id="skills" 
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full flex flex-col items-center py-8 sm:py-12 px-4 sm:px-0"
    >
      {/* Career Path Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16 max-w-2xl px-4">
        <div className="inline-block p-0.5 rounded-full bg-gradient-to-r from-transparent via-primary-container/30 to-transparent mb-4">
          <div className="bg-[#111415] px-4 py-1 rounded-full border border-white/5 font-mono text-xs text-primary-container">
            Career Path
          </div>
        </div>
        
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
          Skills &amp; Experience
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-text-muted">
          A continuous journey of mastering modern web technologies and refining the art of digital experience design.
        </p>
      </div>

      {/* Skills Layout Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full"
      >
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={idx}
              variants={categoryVariants}
              whileHover={{ 
                y: -6,
                scale: 1.02,
                borderColor: "rgba(37,207,218,0.3)",
                boxShadow: "0 25px 50px rgba(0,0,0,0.5), 0 0 30px rgba(37,207,218,0.08)"
              }}
              className="glass-panel p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] flex flex-col gap-6 transition-all duration-300 relative border border-white/5 cursor-pointer"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary-container">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {cat.title}
                  </h3>
                  <p className="font-sans text-xs text-text-muted mt-1 leading-snug">
                    {cat.desc}
                  </p>
                </div>
              </div>

              {/* Skills Tags List */}
              <div className="flex flex-wrap gap-2.5 mt-4">
                {cat.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -2,
                      borderColor: "rgba(37,207,218,0.5)",
                      boxShadow: "0 5px 15px rgba(37,207,218,0.15)"
                    }}
                    className="glass-panel px-4 py-2.5 rounded-full font-mono text-xs text-white border-white/5 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-default"
                  >
                    {renderSkillIcon(skill)}
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
