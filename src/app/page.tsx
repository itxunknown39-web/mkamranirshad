import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Floating Centered Sticky Navigation Bar */}
      <Navbar />

      {/* Hero Section - True Edge-to-Edge Background */}
      <Hero />

      {/* Main Content Layout Container matching Stitch specifications */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-16 pt-0 pb-12 sm:pb-16 relative z-10 flex flex-col gap-8 sm:gap-12">
        
        {/* Projects Section */}
        <Projects />

        {/* Services Section */}
        <Services />

        {/* About Me Bento Grid Section */}
        <About />

        {/* Detailed Skills Showcase Section */}
        <Skills />

        {/* Testimonials Marquee Section */}
        <Testimonials />

        {/* Send Message Contact Form Section */}
        <Contact />

      </main>

      {/* Footer Branding & Socials Section */}
      <Footer />
    </>
  );
}

