"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * RealityToggle: Obito's Mask Centerpiece
 * A vertical tactical switch that controls the studio's global 'Reality'.
 */
export function RealityToggle() {
  const { isAnime, toggleReality } = useReality();
  const [isHovered, setIsHovered] = useState(false);
  const [hasPulsePlayed, setHasPulsePlayed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasPulsePlayed(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const KamuiSwirl = () => (
    <motion.div
      initial={false}
      animate={isHovered ? { scale: 1.5, rotate: 360, opacity: 0.3 } : { scale: 0, rotate: 0, opacity: 0 }}
      className="absolute inset-0 pointer-events-none z-0"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full text-white/40">
        <path 
          d="M50 10 Q 90 10, 90 50 Q 90 90, 50 90 Q 10 90, 10 50 Q 10 10, 50 10" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeDasharray="4 4"
        />
        <path 
          d="M50 20 Q 80 20, 80 50 Q 80 80, 50 80 Q 20 80, 20 50 Q 20 20, 50 20" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.5" 
          strokeDasharray="2 2"
        />
      </svg>
    </motion.div>
  );

  const ObitoMask = () => (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Mask Base with Spiral Pattern */}
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(249,115,22,0.4)]">
        <circle cx="50" cy="50" r="45" fill="#f97316" stroke="black" strokeWidth="2" />
        <path 
          d="M50 50 C 95 40, 95 10, 50 5 C 5 10, 5 40, 50 50 M50 50 C 95 60, 95 90, 50 95 C 5 90, 5 60, 50 50" 
          fill="none" 
          stroke="black" 
          strokeWidth="1.5" 
          opacity="0.4"
        />
        <path 
          d="M50 50 L 95 50 M50 50 L 5 50" 
          stroke="black" 
          strokeWidth="1" 
          opacity="0.2"
        />
        {/* The Eye Hole */}
        <circle cx="50" cy="50" r="14" fill="black" />
      </svg>
    </div>
  );

  const EyeThumb = () => (
    <motion.div
      animate={{ 
        scale: isHovered ? 1.1 : 1,
        filter: isAnime ? "drop-shadow(0 0 8px #ef4444)" : "none"
      }}
      className="absolute z-20 w-8 h-8 flex items-center justify-center pointer-events-none"
    >
      {isAnime ? (
        /* Sharingan Eye */
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <circle cx="12" cy="12" r="10" fill="#ef4444" />
          <circle cx="12" cy="12" r="3" fill="black" />
          <circle cx="12" cy="6" r="1.5" fill="black" />
          <circle cx="7" cy="15" r="1.5" fill="black" />
          <circle cx="17" cy="15" r="1.5" fill="black" />
        </svg>
      ) : (
        /* Rinnegan Eye */
        <svg viewBox="0 0 24 24" className="w-full h-full opacity-60">
          <circle cx="12" cy="12" r="10" fill="#94a3b8" />
          <circle cx="12" cy="12" r="8" fill="none" stroke="#475569" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="6" fill="none" stroke="#475569" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="#475569" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="2" fill="#475569" />
        </svg>
      )}
    </motion.div>
  );

  return (
    <div className="relative flex items-center gap-4">
      {/* Anime Label - Rotated Vertical */}
      <span className={cn(
        "text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 [writing-mode:vertical-lr] rotate-180",
        isAnime ? "text-cyber-cyan cyber-text-glow" : "text-muted-foreground"
      )}>
        ANIME
      </span>

      <div className="relative flex flex-col items-center">
        {/* Tactical Tooltip */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 50, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.8 }}
              className={cn(
                "absolute top-0 px-3 py-1 rounded-none border-2 z-[110] whitespace-nowrap pointer-events-none",
                isAnime 
                  ? "bg-black border-cyber-cyan text-cyber-cyan cyber-text-glow font-black italic text-[8px]" 
                  : "bg-slate-900 border-emerald-500 text-emerald-500 font-sans font-bold text-[8px]"
              )}
            >
              CHOOSE YOUR REALITY
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={toggleReality}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative group focus:outline-none"
          aria-label="Reality Toggle"
        >
          {/* Kamui Distortion Effect */}
          <KamuiSwirl />

          {/* Mask Chassis */}
          <div className="relative z-10">
            <ObitoMask />
            <div className="absolute inset-0 flex items-center justify-center">
              <EyeThumb />
            </div>
          </div>

          {/* Shockwave Pulse */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 2.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className={cn(
                  "absolute inset-0 rounded-full",
                  isAnime ? "bg-cyber-pink/10" : "bg-emerald-500/5"
                )}
              />
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Corporate Label - Rotated Vertical */}
      <span className={cn(
        "text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 [writing-mode:vertical-lr]",
        !isAnime ? "text-emerald-500" : "text-muted-foreground"
      )}>
        CORP
      </span>
    </div>
  );
}
