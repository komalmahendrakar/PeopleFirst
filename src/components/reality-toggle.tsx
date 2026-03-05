"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * RealityToggle: Sentient Obito Mask Piece
 * 100px Scale Tactical Centerpiece
 */
export function RealityToggle() {
  const { isAnime, toggleReality } = useReality();
  const [isHovered, setIsHovered] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for Pupil "Gaze"
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const pupilX = useSpring(mouseX, springConfig);
  const pupilY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
      
      if (dist < 200) {
        const moveX = ((e.clientX - centerX) / 200) * 8;
        const moveY = ((e.clientY - centerY) / 200) * 8;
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

  const handleToggle = () => {
    setIsSpinning(true);
    setTimeout(() => {
      toggleReality();
    }, 250);
    setTimeout(() => setIsSpinning(false), 500);
  };

  const SharinganEye = () => (
    <motion.div
      className="absolute z-30 w-10 h-10 flex items-center justify-center pointer-events-none"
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
        rotate: { duration: 15, repeat: Infinity, ease: "linear" }
      }}
    >
      {isAnime ? (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_12px_#ef4444]">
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
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-90 filter drop-shadow-[0_0_12px_#94a3b8]">
          <circle cx="50" cy="50" r="48" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="#475569" strokeWidth="1" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#475569" strokeWidth="1" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="#475569" strokeWidth="1" />
          <circle cx="50" cy="50" r="10" fill="#94a3b8" />
        </svg>
      )}
    </motion.div>
  );

  return (
    <div className="relative flex flex-row items-center gap-6 py-4" ref={containerRef}>
      {/* Vertical Status Strips */}
      <div className="flex flex-col gap-8 justify-center h-full">
        <motion.span 
          animate={isAnime ? { scale: [1, 1.1, 1], opacity: [0.3, 1, 0.3] } : { opacity: 0.2 }}
          transition={{ duration: 2, repeat: Infinity }}
          className={cn(
            "text-[10px] font-black uppercase tracking-[0.4em] rotate-90 origin-center whitespace-nowrap",
            isAnime ? "text-cyber-cyan cyber-text-glow" : "text-white/20"
          )}
        >
          ANIME
        </motion.span>
        <motion.span 
          animate={!isAnime ? { scale: [1, 1.1, 1], opacity: [0.3, 1, 0.3] } : { opacity: 0.2 }}
          transition={{ duration: 2, repeat: Infinity }}
          className={cn(
            "text-[10px] font-black uppercase tracking-[0.4em] rotate-90 origin-center whitespace-nowrap",
            !isAnime ? "text-emerald-500" : "text-white/20"
          )}
        >
          CORP
        </motion.span>
      </div>

      <button
        onClick={handleToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group focus:outline-none"
        aria-label="Kamui Toggle"
      >
        {/* Kamui Spatial Distortion (Swirl) */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
              animate={{ opacity: 0.4, scale: 1.8, rotate: 360 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 720 }}
              transition={{ duration: 0.8, ease: "anticipate" }}
              className="absolute inset-0 pointer-events-none z-0"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full text-white/10">
                <path 
                  d="M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeDasharray="20 10" 
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Obito Mask Chassis (100px) */}
        <div className="relative w-[100px] h-[100px] flex items-center justify-center transition-transform duration-500 hover:scale-105">
          <svg viewBox="0 0 100 100" className={cn(
            "w-full h-full transition-all duration-500",
            isAnime ? "drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]" : "drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          )}>
            <circle cx="50" cy="50" r="48" fill="#f97316" stroke="black" strokeWidth="4" />
            
            {/* Digital Texture Overlays */}
            <defs>
              <pattern id="mask-scan" x="0" y="0" width="100%" height="4px" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="100%" y2="0" stroke="black" strokeWidth="1.5" opacity="0.2" />
              </pattern>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#mask-scan)" />
            
            {/* Spiral Pattern */}
            <path 
              d="M50 50 C 90 40, 90 10, 50 5 C 10 10, 10 40, 50 50 M50 50 C 90 60, 90 90, 50 95 C 10 90, 10 60, 50 50" 
              fill="none" 
              stroke="black" 
              strokeWidth="2" 
              opacity="0.6"
            />
            <circle cx="50" cy="50" r="22" fill="black" />
          </svg>

          {/* Eye Thumb */}
          <div className="absolute inset-0 flex items-center justify-center">
            <SharinganEye />
          </div>
        </div>

        {/* Pulse Ripple */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0.6 }}
              animate={{ scale: 2.2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={cn(
                "absolute inset-0 rounded-full border-2",
                isAnime ? "border-cyber-pink/40" : "border-emerald-500/20"
              )}
            />
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
