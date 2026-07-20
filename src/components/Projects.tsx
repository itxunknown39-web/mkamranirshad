"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, FolderGit2, Cpu, Video, Settings2, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "project-saas",
    title: "AI SaaS Dashboard",
    desc: "A premium business intelligence dashboard integrating real-time prediction charts, multi-model API analytics, and client billing management.",
    tech: ["Next.js", "Supabase", "Gemini API", "Recharts"],
    image: "/images/saas_dashboard.png",
    icon: BarChart3,
    link: "#",
    featured: true,
  },
  {
    id: "project-automation",
    title: "Automation Platform",
    desc: "Visual workflow builder and engine allowing users to connect triggers and actions across thousands of endpoints with intelligent AI agents.",
    tech: ["React", "n8n", "Node.js", "Docker"],
    image: "/images/automation_platform.png",
    icon: Cpu,
    link: "#",
    featured: false,
  },
  {
    id: "project-dev-dash",
    title: "Developer Dashboard",
    desc: "Sleek dev-ops interface monitoring deployment health, server metrics, automated testing status, and container orchestration.",
    tech: ["TypeScript", "Tailwind", "Docker", "Git"],
    image: "/images/developer_dashboard.png",
    icon: FolderGit2,
    link: "#",
    featured: false,
  },
  {
    id: "project-video",
    title: "Creative Video Platform",
    desc: "Cloud-native video rendering and hosting application featuring dynamic timelines, AI-driven motion graphics, and audio mastering.",
    tech: ["Next.js", "After Effects", "AWS S3", "FFmpeg"],
    image: "/images/creative_video.png",
    icon: Video,
    link: "#",
    featured: false,
  },
  {
    id: "project-workflow",
    title: "Workflow System",
    desc: "Enterprise Kanban and process modeling toolkit equipped with intelligent resource allocation, SLAs, and automated status reporting.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
    image: "/images/workflow_system.png",
    icon: Settings2,
    link: "#",
    featured: true,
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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Projects() {
  return (
    <motion.section 
      id="work" 
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full flex flex-col items-center py-8 sm:py-12 px-4 sm:px-0 border-t border-white/5"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-20 max-w-2xl px-4">
        <div className="inline-block p-0.5 rounded-full bg-gradient-to-r from-transparent via-primary-container/30 to-transparent mb-4">
          <div className="bg-[#111415] px-4 py-1 rounded-full border border-white/5 font-mono text-xs text-primary-container">
            Selected Work
          </div>
        </div>
        
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
          Featured <span className="text-primary-container">Projects</span>
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-text-muted">
          A showcase of scalable SaaS products, automated AI pipelines, and premium digital applications built to perform.
        </p>
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full"
      >
        {projects.map((proj) => {
          const Icon = proj.icon;
          return (
            <motion.div
              key={proj.id}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                borderColor: "rgba(37,207,218,0.3)",
                boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 0 35px rgba(37,207,218,0.12)"
              }}
              className="group flex flex-col justify-between bg-[#141414b3] backdrop-blur-[20px] border border-white/10 rounded-2xl sm:rounded-[2rem] overflow-hidden transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.4)] w-full"
            >
              {/* Project Card Inner Content */}
              <div className="flex flex-col">
                {/* Visual Image container - No empty boxes, real professional AI generated mockups */}
                <div className="relative w-full aspect-[16/9] overflow-hidden border-b border-white/10 bg-[#121212]">
                  {/* Subtle top glare */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-10"></div>
                  
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    unoptimized
                  />
                </div>

                {/* Info Container */}
                <div className="p-5 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-container/10 border border-primary-container/20 flex items-center justify-center text-primary-container flex-shrink-0">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <h3 className="font-display text-lg sm:text-xl md:text-xl font-bold text-white group-hover:text-primary-container transition-colors duration-300">
                        {proj.title}
                      </h3>
                    </div>
                    
                    <motion.a
                      id={`${proj.id}-link`}
                      href={proj.link}
                      whileHover={{ scale: 1.1, backgroundColor: "#25cfda", color: "#000000" }}
                      whileTap={{ scale: 0.9 }}
                      className="w-11 h-11 rounded-full bg-[#323536] border border-white/5 flex items-center justify-center text-white transition-all duration-300 flex-shrink-0"
                      aria-label={`View details for ${proj.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.a>
                  </div>

                  <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed">
                    {proj.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Tags container */}
              <div className="px-5 sm:px-6 md:px-8 pb-5 sm:pb-6 md:pb-8 flex flex-wrap gap-2">
                {proj.tech.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 font-mono text-xs text-text-muted hover:text-white transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
