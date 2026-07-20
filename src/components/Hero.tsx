"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const [titleText, setTitleText] = useState("");
  const [professionText, setProfessionText] = useState("");
  const [profIndex, setProfIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [titleDone, setTitleDone] = useState(false);

  // Animated Counters
  const [projectsCount, setProjectsCount] = useState(0);
  const [experienceCount, setExperienceCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);

  const professions = [
    "Frontend Developer",
    "AI Automation Engineer",
    "AI SaaS Builder",
    "Vibe Coder",
    "Professional Video Editor",
    "Prompt Engineer"
  ];

  // H1 Typewriter: "Muhammad Kamran"
  useEffect(() => {
    const fullTitle = "Muhammad Kamran";
    if (!titleDone) {
      const timer = setTimeout(() => {
        setTitleText(fullTitle.substring(0, titleText.length + 1));
      }, 80);

      if (titleText === fullTitle) {
        setTitleDone(true);
      }
      return () => clearTimeout(timer);
    }
  }, [titleText, titleDone]);

  // H2 Typewriter: cycling professions
  useEffect(() => {
    if (!titleDone) return;

    const currentFull = professions[profIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setProfessionText(currentFull.substring(0, professionText.length - 1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setProfessionText(currentFull.substring(0, professionText.length + 1));
      }, 80);
    }

    if (!isDeleting && professionText === currentFull) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && professionText === "") {
      setIsDeleting(false);
      setProfIndex((prev) => (prev + 1) % professions.length);
    }

    return () => clearTimeout(timer);
  }, [professionText, isDeleting, profIndex, titleDone]);

  // Counting Animation Effect
  useEffect(() => {
    if (!titleDone) return;

    const duration = 1800; // 1.8s animation
    const steps = 60;
    const stepTime = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easedProgress = progress * (2 - progress); // Quad ease out

      setProjectsCount(Math.floor(easedProgress * 50));
      setExperienceCount(Math.floor(easedProgress * 3));
      setClientsCount(Math.floor(easedProgress * 40));

      if (currentStep >= steps) {
        setProjectsCount(50);
        setExperienceCount(3);
        setClientsCount(40);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [titleDone]);

  return (
    <section className="flex flex-col items-center justify-center min-h-screen w-full pt-24 pb-16 px-4 sm:px-6 md:px-16 relative overflow-hidden">
      {/* Background Image with fading gradients */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image 
          src="/images/hero_bg.jpg" 
          alt="Hero Background" 
          fill 
          priority
          className="object-cover opacity-35"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111415]/70 via-transparent to-[#111415]"></div>
      </div>

      {/* Background glow in center */}
      <div className="absolute inset-0 bg-primary-container/15 rounded-full blur-[120px] w-[60%] h-[60%] m-auto pointer-events-none z-0"></div>

      {/* Text copy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center text-center z-10 w-full max-w-4xl"
      >
        {/* Subtitle - 'Hi, I'm' in smaller size above the main name */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-mono text-sm sm:text-base md:text-lg text-primary-container tracking-[0.2em] uppercase mb-4"
        >
          Hi, I&apos;m
        </motion.p>

        {/* Large Name title - Muhammad Kamran */}
        <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-none tracking-tight min-h-[50px] xs:min-h-[60px] sm:min-h-[75px] md:min-h-[90px] lg:min-h-[110px] max-w-4xl">
          {titleText.length <= 8 ? (
            <span className="text-white">{titleText}</span>
          ) : (
            <>
              <span className="text-white">Muhammad </span>
              <span className="text-primary-container glow-text-primary">
                {titleText.substring(8)}
              </span>
            </>
          )}
          {!titleDone && (
            <span className="inline-block border-r-4 border-primary-container ml-1 cursor-blink h-9 xs:h-11 sm:h-14 md:h-16 lg:h-20 align-middle"></span>
          )}
        </h1>
        
        <h2 className="font-display text-xl xs:text-2xl md:text-3xl lg:text-4xl font-medium text-text-muted mb-8 px-4 min-h-[36px]">
          {titleDone ? (
            <>
              <span className="text-primary-container glow-text-primary font-semibold">{professionText}</span>
              <span className="inline-block border-r-2 border-primary-container ml-1 cursor-blink h-5 xs:h-6 md:h-7 lg:h-8 align-middle"></span>
            </>
          ) : (
            <span className="opacity-0">Placeholder</span>
          )}
        </h2>
        
        <p className="font-sans text-base sm:text-lg md:text-xl text-text-muted max-w-2xl mb-12 leading-relaxed px-4">
          I craft high-performance digital experiences combining deep technical expertise with an artisan&apos;s eye for design. Specializing in dark-mode aesthetics and fluid interactions for modern brands.
        </p>

        {/* Action Buttons with Premium hover and tap scales */}
        <div className="flex flex-col xs:flex-row flex-wrap items-center justify-center gap-4 mb-16 w-full px-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(37,207,218,0.5)" }}
            whileTap={{ scale: 0.96 }}
            className="bg-primary-container text-black font-semibold text-sm min-h-[48px] px-8 rounded-full flex items-center justify-center gap-2 transition-all group w-full xs:w-auto"
          >
            Contact Me 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.04, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
            whileTap={{ scale: 0.96 }}
            className="bg-[#1d2021]/50 border border-white/10 backdrop-blur-md text-white font-semibold text-sm min-h-[48px] px-8 rounded-full transition-all w-full xs:w-auto flex items-center justify-center"
          >
            Download CV
          </motion.a>
        </div>

        {/* Counters with dynamic counting animation */}
        <div className="grid grid-cols-3 gap-8 xs:gap-12 sm:gap-16 w-full max-w-2xl border-t border-white/10 pt-8 justify-items-center">
          <div className="text-center">
            <div className="font-display text-2xl xs:text-3xl md:text-4xl font-bold text-primary-container mb-1">{projectsCount}+</div>
            <div className="font-sans text-xs sm:text-sm text-text-muted">Projects</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl xs:text-3xl md:text-4xl font-bold text-primary-container mb-1">{experienceCount}+ Years</div>
            <div className="font-sans text-xs sm:text-sm text-text-muted">Experience</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl xs:text-3xl md:text-4xl font-bold text-primary-container mb-1">{clientsCount}+</div>
            <div className="font-sans text-xs sm:text-sm text-text-muted">Clients</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
