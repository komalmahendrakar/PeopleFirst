
"use client";

import React, { useState } from "react";
import { Github, Twitter, Linkedin, ArrowUp, Check, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * Cyberpunk Terminal Footer with Tactical Hotline
 */
export function Footer() {
  const { isAnime } = useReality();
  const [isHotlineHovered, setIsHotlineHovered] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialIconVariants = {
    hover: {
      scale: 1.3,
      rotate: isAnime ? [0, -5, 5, -5, 0] : 0,
      filter: isAnime ? [
        "drop-shadow(0 0 0px #00ffff)",
        "drop-shadow(2px 2px 5px #ff00ff)",
        "drop-shadow(-2px -2px 5px #00ffff)",
        "drop-shadow(0 0 0px #00ffff)",
      ] : "none",
      transition: {
        duration: 0.2,
        repeat: isAnime ? Infinity : 0,
      },
    },
  };

  return (
    <footer className={cn(
      "py-12 lg:py-24 relative z-10 overflow-hidden halftone-bg transition-colors duration-500",
      isAnime ? "bg-slate-900 border-t-4 border-black shadow-[0_-4px_15px_rgba(0,255,255,0.3)]" : "bg-slate-950 border-t border-emerald-500/10"
    )}>
      {/* Moving Scanline Overlay for Footer - Anime Only */}
      {isAnime && (
        <div className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] animate-pulse" />
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 mb-12 lg:mb-16">
          {/* Branding Section */}
          <div className="text-center md:text-left">
            <motion.div 
              whileHover={{ skewX: isAnime ? -10 : 0 }}
              className={cn(
                "text-2xl lg:text-4xl font-black italic tracking-tighter flex flex-col leading-none mb-2",
                !isAnime && "not-italic font-sans tracking-tight"
              )}
            >
              <span className="text-white">PEOPLE</span>
              <span className={isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500"}>FIRST</span>
            </motion.div>
            {isAnime && (
              <div className="text-destructive font-black text-[10px] lg:text-xs uppercase tracking-[0.4em] cyber-text-glow">
                ピーポ・ファースト // PEOPLE FIRST
              </div>
            )}
            <p className={cn(
              "mt-4 font-bold uppercase text-[8px] lg:text-[10px] tracking-widest",
              isAnime ? "italic border-l-2 border-cyber-cyan pl-3 text-muted-foreground" : "font-sans normal-case text-slate-500"
            )}>
              {isAnime ? "Digital Architecture: Level Up Your Presence." : "Strategic technical solutions for enterprise scalability."}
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
                className={cn(
                  "transition-colors",
                  isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-500 hover:text-emerald-500"
                )}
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
              animate={isAnime ? { scale: [1, 1.08, 1] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className={cn(
                "p-4 lg:p-5 transition-all group",
                isAnime ? "bg-black text-white rounded-full border-4 border-white shadow-manga hover:bg-cyber-cyan hover:text-black" : "bg-slate-900 text-emerald-500 border border-emerald-500/20 rounded-xl hover:bg-emerald-500 hover:text-white"
              )}
            >
              <ArrowUp className="h-6 w-6 lg:h-8 lg:w-8 transition-transform group-hover:-translate-y-2" />
            </motion.button>
            <span className="text-[8px] lg:text-[10px] font-black uppercase text-white/30 tracking-[0.3em] font-mono">Return to Apex</span>
          </div>
        </div>

        {/* Tactical Hotline Section */}
        <div className="flex flex-col items-center md:items-end gap-2 mb-10 text-right group">
          <motion.div 
            className={cn(
              "text-[10px] lg:text-xs font-black uppercase tracking-tighter italic mb-1 transition-colors duration-300",
              isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500"
            )}
            animate={isHotlineHovered ? { color: "#4ade80", scale: [1, 1.02, 1] } : {}}
            transition={isHotlineHovered ? { repeat: Infinity, duration: 0.5 } : {}}
          >
            {isHotlineHovered ? "[ HOTLINE ACTIVE // ホットライン有効 ]" : "[ INITIATE LEVEL-UP PROTOCOL: WHY SUMMON THE ARCHITECT? ]"}
          </motion.div>
          
          <div className="flex flex-col items-center md:items-end gap-1 mb-3">
            {[
              "RECODE YOUR REALITY",
              "BYPASS PERFORMANCE LIMITS",
              "HUMAN-CENTRIC SYNC"
            ].map((point) => (
              <span key={point} className={cn(
                "text-[8px] font-mono uppercase tracking-[0.3em]",
                isAnime ? "text-cyber-cyan cyber-text-glow" : "text-slate-500"
              )}>
                ✦ {point}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {isAnime && (
              <span className="text-destructive font-black text-xs opacity-50 uppercase tracking-widest hidden sm:inline">
                ホットライン
              </span>
            )}
            <motion.a
              href="tel:+919818339105"
              onMouseEnter={() => setIsHotlineHovered(true)}
              onMouseLeave={() => setIsHotlineHovered(false)}
              whileHover={{ x: [-2, 2, -1, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.1 }}
              className={cn(
                "text-3xl lg:text-4xl font-black font-mono tracking-tighter transition-all",
                isAnime ? "text-cyber-cyan drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]" : "text-white"
              )}
            >
              +91 9818339105
            </motion.a>
          </div>
        </div>

        {/* Terminal Status Bar & Copyright */}
        <div className={cn("flex flex-col md:flex-row justify-between items-center pt-6 lg:pt-8 border-t-2 gap-6", isAnime ? "border-white/10" : "border-emerald-500/5")}>
          <div className={cn(
            "flex items-center gap-4 font-mono text-[10px] lg:text-xs",
            isAnime ? "text-emerald-500 animate-pulse cyber-text-glow" : "text-slate-600"
          )}>
            <span className={cn(
              "w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full",
              isAnime ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-slate-700"
            )} />
            [ SYSTEM: ONLINE // LATENCY: 24MS ]
          </div>

          <div className="flex items-center gap-4 text-[10px] lg:text-xs font-mono font-black uppercase text-muted-foreground tracking-tighter">
            <span>© {new Date().getFullYear()} PeopleFirst Studio.</span>
            
            {/* Hanko Seal Verified Stamp */}
            <div className={cn(
              "px-1.5 py-0.5 rounded-sm flex flex-col items-center justify-center scale-75 lg:scale-90 opacity-90",
              isAnime ? "border-4 border-destructive text-destructive rotate-12 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-black/20" : "border border-emerald-500 text-emerald-500"
            )}>
              {isAnime ? (
                <>
                  <span className="text-[12px] lg:text-[14px] font-black leading-none">済</span>
                  <Check className="h-2 w-2 lg:h-3 lg:w-3" />
                </>
              ) : (
                <Shield className="h-4 w-4" />
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
