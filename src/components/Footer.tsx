"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 sm:py-24 px-6 md:px-16 max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0 text-center md:text-left bg-[#111415] border-t border-white/5 relative z-10">
      {/* Brand logo */}
      <div className="flex items-center gap-1.5 justify-center md:justify-start group cursor-pointer font-display text-lg font-bold text-white select-none">
        <div className="w-1.5 h-1.5 rounded-full bg-[#25cfda] animate-pulse shadow-[0_0_8px_rgba(37,207,218,0.8)]"></div>
        <span>Kamran<span className="text-primary-container">.dev</span></span>
      </div>

      {/* Copyright */}
      <div className="text-text-muted text-sm font-sans">
        &copy; {currentYear} Kamran. Crafted with precision.
      </div>

      {/* Social links */}
      <div className="flex flex-wrap justify-center gap-6">
        <a 
          className="text-text-muted hover:text-primary-container transition-all text-sm font-medium flex items-center gap-0.5" 
          href="https://twitter.com" 
          target="_blank" 
          rel="noreferrer"
        >
          Twitter <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a 
          className="text-text-muted hover:text-primary-container transition-all text-sm font-medium flex items-center gap-0.5" 
          href="https://github.com/itxunknown39-web" 
          target="_blank" 
          rel="noreferrer"
        >
          GitHub <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a 
          className="text-text-muted hover:text-primary-container transition-all text-sm font-medium flex items-center gap-0.5" 
          href="https://linkedin.com" 
          target="_blank" 
          rel="noreferrer"
        >
          LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
