"use client";

import React, { useState } from "react";
import { Github, Twitter, Linkedin, ArrowUp, Check, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";

/**
 * High-Impact Cyberpunk Terminal Footer
 */
export function Footer() {
  const { isAnime } = useReality();
  const [isHotlineHovered, setIsHotlineHovered] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // High-Intensity Vibration & Glow Variants
  const socialIconVariants = {
    initial: { scale: 1, x: 0, y: 0, filter: "drop-shadow(0 0 0px rgba(255,255,255,0))" },
    hover: (color: string) => ({
      scale: 1.3,
      color: color,
      // High-Frequency Vibration Physics
      x: isAnime ? [-2, 2, -1, 1, -2, 0] : 0,
      y: isAnime ? [-1, 2, -2, 1, -1, 0] : 0,
      // Supernova Glow & Chromatic Aberration Simulation
      filter: isAnime ? [
        `drop-shadow(0 0 10px ${color}) drop-shadow(2px 0 2px rgba(255,0,0,0.5))`,
        `drop-shadow(0 0 40px ${color}) drop-shadow(-2px 0 2px rgba(0,255,255,0.5))`,
        `drop-shadow(0 0 10px ${color}) drop-shadow(0 0 0px rgba(0,0,0,0))`,
      ] : `drop-shadow(0 0 15px ${color})`,
      transition: {
        x: { repeat: Infinity, duration: 0.1, ease: "linear" },
        y: { repeat: Infinity, duration: 0.07, ease: "linear" },
        filter: { repeat: Infinity, duration: 0.2 },
        scale: { type: "spring", stiffness: 500, damping: 15 },
        color: { duration: 0.2 }
      },
    }),
    tap: { scale: 0.9, transition: { type: "spring", stiffness: 600, damping: 20 } }
  };

  return (
    <footer className={cn(
      "py-20 lg:py-32 relative z-10 overflow-hidden halftone-bg transition-colors duration-500",
      isAnime ? "bg-slate-900 border-t-8 border-black shadow-[0_-8px_30px_rgba(0,255,255,0.4)]" : "bg-slate-950 border-t border-emerald-500/10"
    )}>
      {/* Moving Scanline Overlay for Footer - Anime Only */}
      {isAnime && (
        <div className="absolute inset-0 pointer-events-none opacity-15 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_8px] animate-pulse" />
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-16 mb-16 lg:mb-24">
          {/* Branding Section */}
          <div className="text-center md:text-left">
            <motion.div 
              whileHover={{ skewX: isAnime ? -10 : 0, scale: 1.05 }}
              className={cn(
                "text-4xl lg:text-5xl font-black italic tracking-tighter flex flex-col leading-none mb-3",
                !isAnime && "not-italic font-sans tracking-tight"
              )}
            >
              <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">PEOPLE</span>
              <span className={isAnime ? "text-cyber-pink pink-text-glow drop-shadow-[0_0_20px_rgba(255,0,255,0.8)]" : "text-emerald-500"}>FIRST</span>
            </motion.div>
            {isAnime && (
              <div className="text-destructive font-black text-xs lg:text-sm uppercase tracking-[0.5em] cyber-text-glow mb-4">
                ピーポ・ファースト // PEOPLE FIRST
              </div>
            )}
            <p className={cn(
              "mt-4 font-bold uppercase text-[10px] lg:text-xs tracking-widest",
              isAnime ? "italic border-l-4 border-cyber-cyan pl-5 text-muted-foreground" : "font-sans normal-case text-slate-500"
            )}>
              {isAnime ? "Digital Architecture: Level Up Your Presence." : "Strategic technical solutions for enterprise scalability."}
            </p>
          </div>
          
          {/* Magnetic Socials with Insane Vibration */}
          <nav className="flex gap-10 lg:gap-14" aria-label="Social links">
            {[
              { icon: <Twitter className="h-14 w-14 lg:h-16 lg:w-16" />, label: "Twitter", color: "#00ffff" },
              { icon: <Linkedin className="h-14 w-14 lg:h-16 lg:w-16" />, label: "LinkedIn", color: "#0077B5" },
              { icon: <Github className="h-14 w-14 lg:h-16 lg:w-16" />, label: "GitHub", color: "#ffffff" },
            ].map((social, idx) => (
              <Magnetic key={idx} strength={0.4} radius={100}>
                <motion.a
                  href="#"
                  custom={social.color}
                  variants={socialIconVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  className={cn(
                    "transition-colors",
                    isAnime ? "text-white" : "text-slate-500 hover:text-emerald-500"
                  )}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              </Magnetic>
            ))}
          </nav>

          {/* Micro-Animation: Back to Top */}
          <div className="flex flex-col items-center md:items-end gap-4 lg:gap-6">
            <Magnetic strength={0.3}>
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.2, rotate: 360 }}
                animate={isAnime ? { scale: [1, 1.1, 1] } : {}}
                transition={{ 
                  scale: { repeat: Infinity, duration: 2 },
                  rotate: { duration: 0.5 }
                }}
                className={cn(
                  "p-6 lg:p-8 transition-all group",
                  isAnime ? "bg-black text-white rounded-full border-4 lg:border-[6px] border-white shadow-manga hover:bg-cyber-cyan hover:text-black" : "bg-slate-900 text-emerald-500 border border-emerald-500/20 rounded-xl hover:bg-emerald-500 hover:text-white"
                )}
              >
                <ArrowUp className="h-8 w-8 lg:h-10 lg:w-10 transition-transform group-hover:-translate-y-3" strokeWidth={3} />
              </motion.button>
            </Magnetic>
            <span className="text-[10px] lg:text-xs font-black uppercase text-white/40 tracking-[0.4em] font-mono">Return to Apex</span>
          </div>
        </div>

        {/* Tactical Hotline Section */}
        <div className="flex flex-col items-center md:items-end gap-4 mb-14 text-right group">
          <motion.div 
            className={cn(
              "text-base lg:text-lg font-black uppercase tracking-tighter italic mb-1 transition-colors duration-300",
              isAnime ? "text-cyber-pink pink-text-glow drop-shadow-[0_0_15px_rgba(255,0,255,0.6)]" : "text-emerald-500"
            )}
            animate={isHotlineHovered ? { color: "#4ade80", scale: [1, 1.05, 1] } : {}}
            transition={isHotlineHovered ? { repeat: Infinity, duration: 0.5 } : {}}
          >
            {isHotlineHovered ? "[ HOTLINE ACTIVE // ホットライン有効 ]" : "[ INITIATE LEVEL-UP PROTOCOL: WHY SUMMON THE ARCHITECT? ]"}
          </motion.div>
          
          <div className="flex flex-col items-center md:items-end gap-2 mb-4">
            {[
              "RECODE YOUR REALITY",
              "BYPASS PERFORMANCE LIMITS",
              "HUMAN-CENTRIC SYNC"
            ].map((point) => (
              <span key={point} className={cn(
                "text-xs lg:text-sm font-mono uppercase tracking-[0.4em]",
                isAnime ? "text-cyber-cyan cyber-text-glow drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]" : "text-slate-500"
              )}>
                ✦ {point}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5">
            {isAnime && (
              <span className="text-destructive font-black text-sm lg:text-base opacity-50 uppercase tracking-[0.3em] hidden sm:inline mr-2">
                ホットライン
              </span>
            )}
            <motion.a
              href="tel:+919818339105"
              onMouseEnter={() => setIsHotlineHovered(true)}
              onMouseLeave={() => setIsHotlineHovered(false)}
              whileHover={{ x: [-2, 2, -1, 1, 0], scale: 1.02 }}
              transition={{ repeat: Infinity, duration: 0.1 }}
              className={cn(
                "text-4xl lg:text-6xl font-black font-mono tracking-tighter transition-all",
                isAnime ? "text-cyber-cyan drop-shadow-[0_0_20px_rgba(0,255,255,0.9)]" : "text-white"
              )}
            >
              +91 9818339105
            </motion.a>
          </div>
        </div>

        {/* Terminal Status Bar & Copyright */}
        <div className={cn("flex flex-col md:flex-row justify-between items-center pt-8 lg:pt-12 border-t-4 gap-8", isAnime ? "border-white/10" : "border-emerald-500/5")}>
          <div className={cn(
            "flex items-center gap-6 font-mono text-xs lg:text-sm",
            isAnime ? "text-emerald-500 animate-pulse cyber-text-glow" : "text-slate-600"
          )}>
            <span className={cn(
              "w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full",
              isAnime ? "bg-emerald-500 shadow-[0_0_12px_#10b981]" : "bg-slate-700"
            )} />
            [ SYSTEM: ONLINE // LATENCY: 24MS // SECTOR: 7 ]
          </div>

          <div className="flex items-center gap-6 text-xs lg:text-sm font-mono font-black uppercase text-muted-foreground tracking-tighter">
            <span>© {new Date().getFullYear()} PeopleFirst Studio.</span>
            
            {/* Hanko Seal Verified Stamp */}
            <div className={cn(
              "px-3 py-1.5 rounded-sm flex flex-col items-center justify-center scale-90 lg:scale-110 opacity-90",
              isAnime ? "border-4 border-destructive text-destructive rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-black/20" : "border border-emerald-500 text-emerald-500"
            )}>
              {isAnime ? (
                <>
                  <span className="text-xl lg:text-2xl font-black leading-none">済</span>
                  <Check className="h-3 w-3 lg:h-4 lg:w-4" strokeWidth={4} />
                </>
              ) : (
                <Shield className="h-5 w-5" />
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
