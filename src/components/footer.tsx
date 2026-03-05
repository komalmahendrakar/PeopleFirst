"use client";

import React, { useState } from "react";
import { Github, Twitter, Linkedin, ArrowUp, Check, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";

/**
 * High-Density Tactical HUD Footer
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
      scale: 1.25,
      color: color,
      x: isAnime ? [-2, 2, -1, 1, -2, 0] : 0,
      y: isAnime ? [-1, 2, -2, 1, -1, 0] : 0,
      filter: isAnime ? [
        `drop-shadow(0 0 10px ${color}) drop-shadow(2px 0 2px rgba(255,0,0,0.5))`,
        `drop-shadow(0 0 30px ${color}) drop-shadow(-2px 0 2px rgba(0,255,255,0.5))`,
        `drop-shadow(0 0 10px ${color})`,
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
      "py-10 lg:py-14 relative z-10 overflow-hidden halftone-bg transition-colors duration-500",
      isAnime ? "bg-slate-900 border-t-4 border-cyber-cyan shadow-[0_-4px_30px_rgba(0,255,255,0.2)]" : "bg-slate-950 border-t border-emerald-500/10"
    )}>
      {/* Moving Scanline Overlay - Subtle */}
      {isAnime && (
        <div className="absolute inset-0 pointer-events-none opacity-5 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_8px]" />
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-6 lg:px-10 relative z-20">
        {/* Main HUD Row */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-4 mb-8">
          
          {/* Section 1: Brand Logo - Slightly Shrunk */}
          <div className="flex flex-col items-center lg:items-start">
            <motion.div 
              whileHover={{ skewX: isAnime ? -10 : 0, scale: 1.05 }}
              className={cn(
                "text-3xl lg:text-4xl font-black italic tracking-tighter flex flex-col leading-none mb-1",
                !isAnime && "not-italic font-sans tracking-tight"
              )}
            >
              <span className="text-white">PEOPLE</span>
              <span className={isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500"}>FIRST</span>
            </motion.div>
            {isAnime && (
              <div className="text-destructive font-black text-[10px] uppercase tracking-[0.4em] mb-1 opacity-70">
                ピーポ・ファースト
              </div>
            )}
            <p className={cn(
              "font-bold uppercase text-[8px] tracking-[0.3em]",
              isAnime ? "text-muted-foreground" : "font-sans normal-case text-slate-500"
            )}>
              {isAnime ? "Digital Architecture: Level Up." : "Strategic technical solutions."}
            </p>
          </div>

          {/* Section 2: Magnetic Social Icons */}
          <nav className="flex gap-8 lg:gap-10" aria-label="Social links">
            {[
              { icon: <Twitter className="h-10 w-10" />, label: "Twitter", color: "#00ffff" },
              { icon: <Linkedin className="h-10 w-10" />, label: "LinkedIn", color: "#0077B5" },
              { icon: <Github className="h-10 w-10" />, label: "GitHub", color: "#ffffff" },
            ].map((social, idx) => (
              <Magnetic key={idx} strength={0.4} radius={80}>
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

          {/* Section 3: Compact Tactical Hotline Command */}
          <div className="flex flex-col items-center lg:items-end gap-1 text-center lg:text-right group">
            <motion.div 
              className={cn(
                "text-[10px] lg:text-xs font-black uppercase tracking-tighter italic mb-0.5",
                isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500"
              )}
              animate={isHotlineHovered ? { color: "#4ade80", scale: [1, 1.05, 1] } : {}}
              transition={isHotlineHovered ? { repeat: Infinity, duration: 0.5 } : {}}
            >
              {isHotlineHovered ? "[ HOTLINE ACTIVE // ホットライン有効 ]" : "[ INITIATE LEVEL-UP PROTOCOL ]"}
            </motion.div>
            
            <div className="flex flex-col items-center lg:items-end gap-0.5 mb-1">
              {[
                "RECODE YOUR REALITY",
                "BYPASS PERFORMANCE LIMITS",
                "HUMAN-CENTRIC SYNC"
              ].map((point) => (
                <span key={point} className={cn(
                  "text-[8px] lg:text-[10px] font-mono uppercase tracking-[0.3em]",
                  isAnime ? "text-cyber-cyan cyber-text-glow" : "text-slate-500"
                )}>
                  ✦ {point}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {isAnime && (
                <span className="text-destructive font-black text-[10px] opacity-50 uppercase tracking-[0.2em] hidden sm:inline">
                  ホットライン
                </span>
              )}
              <motion.a
                href="tel:+919818339105"
                onMouseEnter={() => setIsHotlineHovered(true)}
                onMouseLeave={() => setIsHotlineHovered(false)}
                whileHover={{ x: [-1, 1, 0], scale: 1.02 }}
                transition={{ repeat: Infinity, duration: 0.1 }}
                className={cn(
                  "text-3xl lg:text-5xl font-black font-mono tracking-tighter transition-all",
                  isAnime ? "text-cyber-cyan drop-shadow-[0_0_15px_rgba(0,255,255,0.7)]" : "text-white"
                )}
              >
                +91 9818339105
              </motion.a>
            </div>
          </div>

          {/* Section 4: Return to Apex */}
          <div className="flex flex-col items-center lg:items-end gap-2">
            <Magnetic strength={0.3}>
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.15, rotate: 360 }}
                transition={{ 
                  rotate: { duration: 0.5 }
                }}
                className={cn(
                  "p-4 lg:p-5 transition-all group",
                  isAnime ? "bg-black text-white rounded-full border-4 border-white shadow-manga hover:bg-cyber-cyan hover:text-black" : "bg-slate-900 text-emerald-500 border border-emerald-500/20 rounded-xl hover:bg-emerald-500 hover:text-white"
                )}
              >
                <ArrowUp className="h-6 w-6 lg:h-8 lg:w-8 transition-transform group-hover:-translate-y-1" strokeWidth={4} />
              </motion.button>
            </Magnetic>
            <span className="text-[8px] font-black uppercase text-white/30 tracking-[0.4em] font-mono">APEX</span>
          </div>

        </div>

        {/* Status Bar & Copyright - Thin */}
        <div className={cn("flex flex-col md:flex-row justify-between items-center pt-6 border-t gap-4", isAnime ? "border-white/10" : "border-emerald-500/5")}>
          <div className={cn(
            "flex items-center gap-4 font-mono text-[8px] lg:text-[10px]",
            isAnime ? "text-emerald-500 animate-pulse" : "text-slate-600"
          )}>
            <span className={cn(
              "w-2 h-2 rounded-full",
              isAnime ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-slate-700"
            )} />
            [ SYSTEM: ONLINE // LATENCY: 24MS ]
          </div>

          <div className="flex items-center gap-4 text-[8px] lg:text-[10px] font-mono font-black uppercase text-muted-foreground tracking-tighter">
            <span>© {new Date().getFullYear()} PeopleFirst.</span>
            
            <div className={cn(
              "px-2 py-1 rounded-sm flex flex-col items-center justify-center scale-75 opacity-70",
              isAnime ? "border-2 border-destructive text-destructive bg-black/20" : "border border-emerald-500 text-emerald-500"
            )}>
              {isAnime ? (
                <>
                  <span className="text-sm font-black leading-none">済</span>
                  <Check className="h-2 w-2" strokeWidth={4} />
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
