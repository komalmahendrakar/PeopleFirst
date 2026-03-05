"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReality } from "./reality-context";
import { Briefcase, Eye, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * RealityToggle Centerpiece
 * A high-fidelity, sentient switch that controls the studio's global 'Reality'.
 */
export function RealityToggle() {
  const { isAnime, toggleReality } = useReality();
  const [isHovered, setIsHovered] = useState(false);
  const [hasPulsePlayed, setHasPulsePlayed] = useState(false);

  // Play welcome pulse once on mount
  useEffect(() => {
    const timer = setTimeout(() => setHasPulsePlayed(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      {/* Tactical Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -20, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className={cn(
              "absolute -top-12 px-3 py-1 rounded-none border-2 z-[110] whitespace-nowrap pointer-events-none",
              isAnime 
                ? "bg-black border-cyber-cyan text-cyber-cyan cyber-text-glow font-black italic text-[10px]" 
                : "bg-slate-900 border-emerald-500 text-emerald-500 font-sans font-bold text-[9px]"
            )}
          >
            <div className="flex items-center gap-2">
              <Zap className="h-3 w-3 animate-pulse" />
              CHOOSE YOUR REALITY
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={false}
        animate={!hasPulsePlayed ? {
          scale: [1, 1.1, 1, 1.1, 1],
          filter: [
            "drop-shadow(0 0 0px rgba(0,255,255,0))",
            "drop-shadow(0 0 20px rgba(0,255,255,0.6))",
            "drop-shadow(0 0 0px rgba(0,255,255,0))",
            "drop-shadow(0 0 20px rgba(255,0,255,0.6))",
            "drop-shadow(0 0 0px rgba(0,255,255,0))"
          ]
        } : {}}
        transition={{ duration: 2, ease: "easeInOut" }}
        className={cn(
          "flex items-center gap-4 px-6 py-2 rounded-full backdrop-blur-xl border-2 transition-all duration-500 z-[100]",
          isAnime 
            ? "bg-black/40 border-cyber-cyan/30 shadow-[0_0_25px_rgba(0,255,255,0.15)]" 
            : "bg-slate-950/20 border-emerald-500/10 shadow-none"
        )}
      >
        <span className={cn(
          "text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300",
          isAnime ? "text-cyber-cyan cyber-text-glow italic" : "text-muted-foreground"
        )}>
          ANIME
        </span>

        <button
          onClick={toggleReality}
          className={cn(
            "relative w-20 h-10 rounded-full transition-all duration-500 flex items-center p-1.5 overflow-hidden",
            isAnime 
              ? "bg-black border-2 border-cyber-pink shadow-[0_0_15px_rgba(255,0,255,0.3)]" 
              : "bg-slate-800 border-2 border-emerald-500/50"
          )}
        >
          {/* Shockwave Ripple on Hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className={cn(
                  "absolute inset-0 rounded-full",
                  isAnime ? "bg-cyber-pink/20" : "bg-emerald-500/10"
                )}
              />
            )}
          </AnimatePresence>

          <motion.div
            animate={{ 
              x: isAnime ? 0 : 40,
              scale: isHovered ? 1.15 : 1
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center shadow-xl relative z-10",
              isAnime ? "bg-cyber-pink" : "bg-emerald-500"
            )}
          >
            {isAnime ? (
              <motion.div
                animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Eye className="w-4 h-4 text-white" />
              </motion.div>
            ) : (
              <Briefcase className="w-4 h-4 text-slate-900" />
            )}
          </motion.div>
        </button>

        <span className={cn(
          "text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300",
          !isAnime ? "text-emerald-500" : "text-muted-foreground"
        )}>
          CORP
        </span>
      </motion.div>
    </div>
  );
}
