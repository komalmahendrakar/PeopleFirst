"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * RealityToggle: Sentient Obito Mask Piece
 * Refined for Sleek HUD (72px scale).
 */
export function RealityToggle() {
  const { isAnime, toggleReality } = useReality();
  const [isHovered, setIsHovered] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for the "Gaze" effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configuration for smooth pupil following
  const springConfig = { damping: 20, stiffness: 150 };
  const pupilX = useSpring(mouseX, springConfig);
  const pupilY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
      
      if (dist < 150) {
        // Limit movement within eye socket
        const moveX = ((e.clientX - centerX) / 150) * 4;
        const moveY = ((e.clientY - centerY) / 150) * 4;
        mouseX.set(moveX);
        mouseY.set(moveY);
      } else {
        mouseX.set(0);
        mouseY.set(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleToggle = async () => {
    setIsSpinning(true);
    setTimeout(() => {
      toggleReality();
    }, 250);
    
    setTimeout(() => {
      setIsSpinning(false);
    }, 500);
  };

  const SharinganEye = () => (
    <motion.div
      className="absolute z-30 w-8 h-8 flex items-center justify-center pointer-events-none"
      style={{ x: pupilX, y: pupilY }}
      animate={isSpinning ? { 
        rotate: 720,
        scale: [1, 0.4, 1.2, 1],
      } : { 
        rotate: isHovered ? 360 : 0 
      }}
      transition={isSpinning ? {
        duration: 0.5,
        ease: "easeInOut"
      } : {
        rotate: { duration: 10, repeat: Infinity, ease: "linear" }
      }}
    >
      {isAnime ? (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_8px_#ef4444]">
          <circle cx="50" cy="50" r="48" fill="#ef4444" stroke="black" strokeWidth="2" />
          <circle cx="50" cy="50" r="15" fill="black" />
          <g transform="rotate(0 50 50)">
            <path d="M50 20 C 55 20, 60 25, 60 30 C 60 35, 55 40, 50 40 C 45 35, 45 25, 50 20" fill="black" />
          </g>
          <g transform="rotate(120 50 50)">
            <path d="M50 20 C 55 20, 60 25, 60 30 C 60 35, 55 40, 50 40 C 45 35, 45 25, 50 20" fill="black" />
          </g>
          <g transform="rotate(240 50 50)">
            <path d="M50 20 C 55 20, 60 25, 60 30 C 60 35, 55 40, 50 40 C 45 35, 45 25, 50 20" fill="black" />
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80 filter drop-shadow-[0_0_8px_#94a3b8]">
          <circle cx="50" cy="50" r="48" fill="#94a3b8" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="#475569" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#475569" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="#475569" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="10" fill="#1e293b" />
        </svg>
      )}
    </motion.div>
  );

  return (
    <div className="relative flex items-center gap-4 h-16" ref={containerRef}>
      {/* HUD-integrated Labels */}
      <div className="flex flex-col items-center justify-center h-full">
        <span className={cn(
          "text-[8px] font-black uppercase tracking-widest transition-all duration-300",
          isAnime ? "text-cyber-cyan cyber-text-glow scale-110" : "text-muted-foreground/30"
        )}>
          {isAnime ? "ACTIVE" : "ANM"}
        </span>
        <div className="h-4 w-px bg-white/10 my-1" />
        <span className={cn(
          "text-[8px] font-black uppercase tracking-widest transition-all duration-300",
          !isAnime ? "text-emerald-500 scale-110" : "text-muted-foreground/30"
        )}>
          {!isAnime ? "ACTIVE" : "CRP"}
        </span>
      </div>

      <button
        onClick={handleToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group focus:outline-none"
        aria-label="Reality Toggle"
      >
        {/* Kamui Distortion */}
        <motion.div
          initial={false}
          animate={isHovered ? { scale: 1.5, rotate: 360, opacity: 0.3 } : { scale: 0, rotate: 0, opacity: 0 }}
          className="absolute inset-0 pointer-events-none z-0"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-white/20">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
          </svg>
        </motion.div>

        {/* Refined Mask Chassis (72px) */}
        <div className="relative w-[72px] h-[72px] flex items-center justify-center transition-all duration-500 group-hover:scale-105">
          <svg viewBox="0 0 100 100" className={cn(
            "w-full h-full transition-all duration-500",
            isAnime ? "drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]" : "drop-shadow-[0_0_12px_rgba(16,185,129,0.2)]"
          )}>
            <circle cx="50" cy="50" r="48" fill="#f97316" stroke="black" strokeWidth="3" />
            <defs>
              <pattern id="mask-scan-small" x="0" y="0" width="100%" height="4px" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="100%" y2="0" stroke="black" strokeWidth="1" opacity="0.15" />
              </pattern>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#mask-scan-small)" />
            <path d="M50 50 C 95 40, 95 10, 50 5 C 5 10, 5 40, 50 50 M50 50 C 95 60, 95 90, 50 95 C 5 90, 5 60, 50 50" fill="none" stroke="black" strokeWidth="1.5" opacity="0.4" />
            <circle cx="50" cy="50" r="18" fill="black" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <SharinganEye />
          </div>
        </div>

        {/* Pulse Circle */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
              className={cn(
                "absolute inset-0 rounded-full border-2",
                isAnime ? "border-cyber-pink/30" : "border-emerald-500/20"
              )}
            />
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}