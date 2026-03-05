"use client";

import React from "react";
import { Github, Twitter, Linkedin, ArrowUp, Check } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Cyberpunk Terminal Footer
 * Features high-contrast industrial borders, Katakana branding, 
 * glitching social icons, and a system status readout.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialIconVariants = {
    hover: {
      scale: 1.3,
      rotate: [0, -5, 5, -5, 0],
      filter: [
        "drop-shadow(0 0 0px #00ffff)",
        "drop-shadow(2px 2px 5px #ff00ff)",
        "drop-shadow(-2px -2px 5px #00ffff)",
        "drop-shadow(0 0 0px #00ffff)",
      ],
      transition: {
        duration: 0.2,
        repeat: Infinity,
      },
    },
  };

  return (
    <footer className="py-12 lg:py-24 border-t-4 border-black bg-slate-900 relative z-10 overflow-hidden halftone-bg shadow-[0_-4px_15px_rgba(0,255,255,0.3)]">
      {/* Moving Scanline Overlay for Footer */}
      <div className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] animate-pulse" />
      </div>

      <div className="container max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 mb-12 lg:mb-16">
          {/* Manga Branding Section */}
          <div className="text-center md:text-left">
            <motion.div 
              whileHover={{ skewX: -10 }}
              className="text-2xl lg:text-4xl font-black italic tracking-tighter flex flex-col leading-none mb-2"
            >
              <span className="text-white">PEOPLE</span>
              <span className="text-cyber-pink pink-text-glow">FIRST</span>
            </motion.div>
            <div className="text-destructive font-black text-[10px] lg:text-xs uppercase tracking-[0.4em] cyber-text-glow">
              ピーポ・ファースト // PEOPLE FIRST
            </div>
            <p className="text-muted-foreground mt-4 font-bold uppercase text-[8px] lg:text-[10px] italic tracking-widest border-l-2 border-cyber-cyan pl-3">
              Digital Architecture: Level Up Your Presence.
            </p>
          </div>
          
          {/* Glitch Socials */}
          <nav className="flex gap-8 lg:gap-12" aria-label="Social links">
            {[
              { icon: <Twitter className="h-5 w-5 lg:h-6 lg:w-6" />, label: "Twitter" },
              { icon: <Linkedin className="h-5 w-5 lg:h-6 lg:w-6" />, label: "LinkedIn" },
              { icon: <Github className="h-5 w-5 lg:h-6 lg:w-6" />, label: "GitHub" },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href="#"
                variants={socialIconVariants}
                whileHover="hover"
                className="text-white hover:text-cyber-cyan transition-colors"
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </nav>

          {/* Micro-Animation: Back to Top */}
          <div className="flex flex-col items-center md:items-end gap-3 lg:gap-4">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.15 }}
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="bg-black text-white p-4 lg:p-5 rounded-full border-4 border-white shadow-manga group hover:bg-cyber-cyan hover:text-black transition-all"
            >
              <ArrowUp className="h-6 w-6 lg:h-8 lg:w-8 transition-transform group-hover:-translate-y-2" />
            </motion.button>
            <span className="text-[8px] lg:text-[10px] font-black uppercase text-white/30 tracking-[0.3em] font-mono">Return to Apex</span>
          </div>
        </div>

        {/* Terminal Status Bar & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 lg:pt-8 border-t-2 border-white/10 gap-6">
          <div className="flex items-center gap-4 text-emerald-500 font-mono text-[10px] lg:text-xs animate-pulse cyber-text-glow">
            <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]" />
            [ SYSTEM: ONLINE // LATENCY: 24MS ]
          </div>

          <div className="flex items-center gap-4 text-[10px] lg:text-xs font-mono font-black uppercase text-muted-foreground tracking-tighter">
            <span>© {new Date().getFullYear()} PeopleFirst Studio.</span>
            
            {/* Hanko Seal Verified Stamp */}
            <div className="border-4 border-destructive text-destructive px-1.5 py-0.5 rounded-sm rotate-12 flex flex-col items-center justify-center scale-75 lg:scale-90 opacity-90 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-black/20">
              <span className="text-[12px] lg:text-[14px] font-black leading-none">済</span>
              <Check className="h-2 w-2 lg:h-3 lg:w-3" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
