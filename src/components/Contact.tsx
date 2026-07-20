"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, Send, MapPin, User, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    
    // Reset success message after 4s
    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full py-8 sm:py-12 border-t border-white/5 relative z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full px-4 sm:px-0">
        
        {/* Left Side: Contact Information (4 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <div className="inline-block p-0.5 rounded-full bg-gradient-to-r from-transparent via-[#25cfda]/30 to-transparent mb-4">
              <div className="bg-[#111415] px-4 py-1 rounded-full border border-white/5 font-mono text-xs text-primary-container">
                Get In Touch
              </div>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
              Let&apos;s Build <span className="text-[#25cfda] glow-text-primary">Together</span>
            </h2>
            
            <p className="font-sans text-base text-text-muted leading-relaxed mb-8 max-w-md">
              Have a video editing project, a web development concept, or an automation pipeline that needs engineering? Drop a line, and let&apos;s collaborate.
            </p>

            {/* Info Cards */}
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:kamran@example.com" 
                className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 transition-all duration-300 hover:border-[#25cfda]/20 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#25cfda]/10 flex items-center justify-center text-[#25cfda] group-hover:scale-105 transition-transform duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-text-muted font-mono uppercase tracking-wider">Email Me</div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#25cfda] transition-colors duration-300">kamran@example.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 transition-all duration-300 hover:border-[#25cfda]/20 group">
                <div className="w-10 h-10 rounded-xl bg-[#25cfda]/10 flex items-center justify-center text-[#25cfda]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-text-muted font-mono uppercase tracking-wider">Location</div>
                  <div className="text-sm font-semibold text-white">Punjab, Pakistan</div>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div>
            <h4 className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4">Connect on Socials</h4>
            <div className="flex gap-4">
              <a 
                href="https://github.com/itxunknown39-web" 
                target="_blank" 
                rel="noreferrer" 
                className="w-11 h-11 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-text-muted hover:text-[#25cfda] hover:border-[#25cfda]/20 hover:scale-105 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-11 h-11 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-text-muted hover:text-[#25cfda] hover:border-[#25cfda]/20 hover:scale-105 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Message Form (7 cols on lg) */}
        <div className="lg:col-span-7 bg-[#141414b3] backdrop-blur-[20px] border border-white/5 rounded-[2rem] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative w-full overflow-hidden">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">Send a Message</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-mono text-xs text-text-muted uppercase tracking-wider flex items-center gap-1.5 pl-1">
                  <User className="w-3 h-3 text-[#25cfda]" />
                  Full Name
                </label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:border-[#25cfda] focus:ring-1 focus:ring-[#25cfda] outline-none transition-all duration-300"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-mono text-xs text-text-muted uppercase tracking-wider flex items-center gap-1.5 pl-1">
                  <Mail className="w-3 h-3 text-[#25cfda]" />
                  Email Address
                </label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:border-[#25cfda] focus:ring-1 focus:ring-[#25cfda] outline-none transition-all duration-300"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="font-mono text-xs text-text-muted uppercase tracking-wider flex items-center gap-1.5 pl-1">
                <FileText className="w-3 h-3 text-[#25cfda]" />
                Subject
              </label>
              <input 
                type="text" 
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="How can I help you?"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:border-[#25cfda] focus:ring-1 focus:ring-[#25cfda] outline-none transition-all duration-300"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-xs text-text-muted uppercase tracking-wider flex items-center gap-1.5 pl-1">
                <Mail className="w-3 h-3 text-[#25cfda]" />
                Your Message
              </label>
              <textarea 
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Type your message here..."
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:border-[#25cfda] focus:ring-1 focus:ring-[#25cfda] outline-none transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting || submitSuccess}
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(37,207,218,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-[#25cfda] to-[#0d9488] text-black font-semibold text-sm min-h-[48px] px-8 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 w-full mt-2 shadow-[0_0_15px_rgba(37,207,218,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span>Sending Message...</span>
                </>
              ) : submitSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Message Sent Successfully!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  <span>Send Message</span>
                </>
              )}
            </motion.button>
          </form>

          {/* Success Overlay Animation */}
          <AnimatePresence>
            {submitSuccess && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#111415]/95 flex flex-col items-center justify-center gap-4 z-20"
              >
                <motion.div 
                  initial={{ scale: 0.8, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-16 h-16 rounded-2xl bg-[#25cfda]/10 border border-[#25cfda]/30 flex items-center justify-center text-[#25cfda] shadow-[0_0_30px_rgba(37,207,218,0.2)]"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>
                <h4 className="font-display text-xl font-bold text-white">Thank You!</h4>
                <p className="font-sans text-sm text-text-muted text-center max-w-xs">
                  Your message has been received. I will get back to you as soon as possible.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.section>
  );
}
