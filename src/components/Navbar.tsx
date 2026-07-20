"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");

  const navLinks = [
    { id: "work", label: "Work", href: "#work" },
    { id: "services", label: "Services", href: "#services" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" }
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const sections = ["work", "services", "about", "skills", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 mt-4 sm:mt-6">
      <div className="bg-black/40 backdrop-blur-md rounded-full mx-auto w-fit border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(37,207,218,0.05)] px-4 sm:px-6 py-2.5 sm:py-3 flex items-center gap-3 sm:gap-6 md:gap-8 relative">
        {/* Logo Branding with Pulse Badge */}
        <div className="flex items-center gap-2 group cursor-pointer pl-1 select-none">
          <div className="w-2 h-2 rounded-full bg-[#25cfda] animate-pulse shadow-[0_0_10px_rgba(37,207,218,0.8)]"></div>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
            Kamran<span className="text-[#25cfda] transition-all duration-300">.dev</span>
          </span>
        </div>

        {/* Desktop Links with smooth sliding capsule background */}
        <div className="hidden md:flex items-center gap-1.5 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1.5 px-4 rounded-full transition-colors duration-300 ${
                  isActive ? "text-white font-semibold" : "text-text-muted hover:text-white"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavBg"
                    className="absolute inset-0 bg-[#25cfda]/10 border border-[#25cfda]/20 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Action CTA Button - touch friendly with premium gradient & shadow glow */}
        <motion.a 
          href="#contact"
          whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(37,207,218,0.5)" }}
          whileTap={{ scale: 0.96 }}
          className="bg-gradient-to-r from-[#25cfda] to-[#0d9488] text-black font-semibold text-xs min-h-[40px] px-5 rounded-full transition-all duration-300 flex items-center justify-center gap-1 group shadow-[0_0_10px_rgba(37,207,218,0.2)]"
        >
          <span>Hire Me</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </motion.a>

        {/* Mobile Menu Trigger */}
        <button
          className="md:hidden text-[#25cfda] hover:text-white transition-colors w-10 h-10 flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-14 left-1/2 -translate-x-1/2 w-56 bg-black/85 backdrop-blur-xl border border-white/5 rounded-2xl p-4 flex flex-col gap-1 md:hidden z-40 shadow-2xl"
            >
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  className={`transition-colors text-sm py-2.5 px-4 rounded-xl hover:bg-white/5 ${
                    activeSection === link.id ? "text-[#25cfda] font-semibold bg-[#25cfda]/10" : "text-text-muted hover:text-white"
                  }`}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
