"use client";

import React from "react";
import { Star, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const row1 = [
  {
    name: "Alex Rivera",
    role: "CEO, StreamFlow Media",
    text: "Muhammad's video editing skills are next level. He completely transformed our YouTube content retention rate from 35% to 58% in just two weeks!",
    rating: 5,
    initials: "AR",
    bg: "from-purple-500 to-indigo-500"
  },
  {
    name: "Sarah Chen",
    role: "Founder, SaaSify Labs",
    text: "The AI SaaS dashboard he built using Next.js and Supabase is stunning. Fast, responsive, and the AI chatbot integration is flawless. Highly recommend!",
    rating: 5,
    initials: "SC",
    bg: "from-[#25cfda] to-teal-500"
  },
  {
    name: "David Miller",
    role: "Marketing Director, VibeMedia",
    text: "Unbelievable turn-around speed. Muhammad delivered 15 high-impact TikToks/Reels with custom motion graphics that gained over 500k views collectively.",
    rating: 5,
    initials: "DM",
    bg: "from-pink-500 to-rose-500"
  },
  {
    name: "Jessica Taylor",
    role: "Operations Head, Optima AI",
    text: "Our n8n lead generation workflow was highly unstable. Muhammad restructured the automation pipelines and now it runs 24/7 without a single error.",
    rating: 5,
    initials: "JT",
    bg: "from-blue-500 to-cyan-500"
  }
];

const row2 = [
  {
    name: "Marcus Brodie",
    role: "Creator, TechUnboxed",
    text: "Muhammad edits all my long-form review videos. His pacing, choice of overlays, and audio mastering make the videos incredibly professional and clean.",
    rating: 5,
    initials: "MB",
    bg: "from-amber-500 to-orange-500"
  },
  {
    name: "Elena Rostova",
    role: "Product Manager, Apex Systems",
    text: "Exceptional frontend development skills. Next.js structure was clean, TypeScript was strict, and styling matched our design file 100%. A vibe coder indeed!",
    rating: 5,
    initials: "ER",
    bg: "from-emerald-500 to-teal-500"
  },
  {
    name: "Ryan Gallagher",
    role: "Founder, PodCore Media",
    text: "We outsourced our podcast audio and video editing to Muhammad. The multicam sync, noise cancellation, and short clip exports were absolutely perfect.",
    rating: 5,
    initials: "RG",
    bg: "from-violet-500 to-purple-500"
  },
  {
    name: "Amina Al-Sayed",
    role: "Marketing Lead, SmartSaaS",
    text: "Our workflows were tedious. He created custom n8n nodes connecting OpenAI and Slack. It saves our team 15+ hours of manual data entry every single week!",
    rating: 5,
    initials: "AA",
    bg: "from-cyan-500 to-[#25cfda]"
  }
];

export default function Testimonials() {
  return (
    <motion.section 
      id="testimonials"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full flex flex-col items-center py-8 sm:py-12 border-t border-white/5 overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12 max-w-2xl px-4 relative z-10">
        <div className="inline-block p-0.5 rounded-full bg-gradient-to-r from-transparent via-[#25cfda]/30 to-transparent mb-4">
          <div className="bg-[#111415] px-4 py-1 rounded-full border border-white/5 font-mono text-xs text-primary-container">
            Testimonials
          </div>
        </div>
        
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
          What <span className="text-primary-container">Clients Say</span>
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-text-muted">
          Read recommendations from founders, agency owners, and creators who have experienced the quality of my work.
        </p>
      </div>

      {/* Testimonial Marquees Wrapper */}
      <div className="w-full flex flex-col gap-6 relative select-none">
        {/* Soft fading edges for premium look */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-[#111415] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-[#111415] to-transparent z-10 pointer-events-none"></div>

        {/* Row 1 - Scrolling Right to Left */}
        <div className="w-full overflow-hidden flex">
          <div className="flex gap-6 animate-marquee whitespace-nowrap pause-marquee">
            {/* Render 3 times for seamless infinite loops */}
            {[...row1, ...row1, ...row1].map((client, cIdx) => (
              <div 
                key={`row1-${cIdx}`} 
                className="w-[300px] sm:w-[380px] flex-shrink-0 bg-surface/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col justify-between whitespace-normal shadow-lg transition-colors hover:border-[#25cfda]/20 group cursor-default"
              >
                <div>
                  {/* Stars & MessageIcon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1 text-[#25cfda] shadow-[0_0_10px_rgba(37,207,218,0.1)]">
                      {[...Array(client.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <MessageSquare className="w-4 h-4 text-text-muted opacity-30 group-hover:text-[#25cfda] group-hover:opacity-100 transition-all duration-300" />
                  </div>

                  <p className="font-sans text-sm text-text-muted leading-relaxed mb-6 italic">
                    &ldquo;{client.text}&rdquo;
                  </p>
                </div>

                {/* Profile Card */}
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${client.bg} flex items-center justify-center font-display font-bold text-xs text-white shadow-md`}>
                    {client.initials}
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white leading-none mb-1 group-hover:text-[#25cfda] transition-colors duration-300">
                      {client.name}
                    </h4>
                    <p className="font-sans text-xs text-text-muted">
                      {client.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Scrolling Left to Right */}
        <div className="w-full overflow-hidden flex">
          <div className="flex gap-6 animate-marquee-reverse whitespace-nowrap pause-marquee">
            {/* Render 3 times for seamless infinite loops */}
            {[...row2, ...row2, ...row2].map((client, cIdx) => (
              <div 
                key={`row2-${cIdx}`} 
                className="w-[300px] sm:w-[380px] flex-shrink-0 bg-surface/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col justify-between whitespace-normal shadow-lg transition-colors hover:border-[#25cfda]/20 group cursor-default"
              >
                <div>
                  {/* Stars & MessageIcon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1 text-[#25cfda] shadow-[0_0_10px_rgba(37,207,218,0.1)]">
                      {[...Array(client.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <MessageSquare className="w-4 h-4 text-text-muted opacity-30 group-hover:text-[#25cfda] group-hover:opacity-100 transition-all duration-300" />
                  </div>

                  <p className="font-sans text-sm text-text-muted leading-relaxed mb-6 italic">
                    &ldquo;{client.text}&rdquo;
                  </p>
                </div>

                {/* Profile Card */}
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${client.bg} flex items-center justify-center font-display font-bold text-xs text-white shadow-md`}>
                    {client.initials}
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white leading-none mb-1 group-hover:text-[#25cfda] transition-colors duration-300">
                      {client.name}
                    </h4>
                    <p className="font-sans text-xs text-text-muted">
                      {client.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
}
