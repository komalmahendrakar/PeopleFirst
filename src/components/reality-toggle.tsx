"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform, animate } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * RealityToggle: Sentient Obito Mask Piece
 * Features: 120px Scale, Gaze Tracking, Kamui Spin, and Mode-Specific Glow.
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
      
      if (dist < 200) {
        // Limit movement to within the eye socket (max 6px offset)
        const moveX = ((e.clientX - centerX) / 200) * 6;
        const moveY = ((e.clientY - centerY) / 200) * 6;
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
    // Sync the reality toggle with the peak of the Kamui spin
    setTimeout(() => {
      toggleReality();
    }, 250);
    
    setTimeout(() => {
      setIsSpinning(false);
    }, 500);
  };

  const SharinganEye = () => (
    <motion.div
      className="absolute z-30 w-14 h-14 flex items-center justify-center pointer-events-none"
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
        /* Detailed Sharingan */
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_10px_#ef4444]">
          <circle cx="50" cy="50" r="48" fill="#ef4444" stroke="black" strokeWidth="2" />
          <circle cx="50" cy="50" r="15" fill="black" />
          {/* Tomoe 1 */}
          <g transform="rotate(0 50 50)">
            <path d="M50 20 C 55 20, 60 25, 60 30 C 60 35, 55 40, 50 40 C 45 35, 45 25, 50 20" fill="black" />
          </g>
          {/* Tomoe 2 */}
          <g transform="rotate(120 50 50)">
            <path d="M50 20 C 55 20, 60 25, 60 30 C 60 35, 55 40, 50 40 C 45 35, 45 25, 50 20" fill="black" />
          </g>
          {/* Tomoe 3 */}
          <g transform="rotate(240 50 50)">
            <path d="M50 20 C 55 20, 60 25, 60 30 C 60 35, 55 40, 50 40 C 45 35, 45 25, 50 20" fill="black" />
          </g>
          <circle cx="50" cy="50" r="32" fill="none" stroke="black" strokeWidth="1" strokeDasharray="2 4" opacity="0.3" />
        </svg>
      ) : (
        /* Rinnegan */
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80 filter drop-shadow-[0_0_10px_#94a3b8]">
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
    <div className="relative flex items-center gap-6 py-4" ref={containerRef}>
      {/* Vertical Anime Label */}
      <div className="relative h-24 flex items-center">
        <motion.span 
          animate={isAnime ? { 
            scale: [1, 1.05, 1],
            textShadow: ["0 0 0px #00ffff", "0 0 15px #00ffff", "0 0 0px #00ffff"]
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={cn(
            "text-[10px] font-black uppercase tracking-[0.4em] transition-all duration-300 [writing-mode:vertical-lr] rotate-180",
            isAnime ? "text-cyber-cyan" : "text-muted-foreground/30"
          )}
        >
          ANIME
        </motion.span>
      </div>

      <div className="relative">
        {/* Tactical Tooltip */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 60, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.8 }}
              className={cn(
                "absolute top-4 px-4 py-2 rounded-none border-2 z-[110] whitespace-nowrap pointer-events-none shadow-2xl",
                isAnime 
                  ? "bg-black border-cyber-cyan text-cyber-cyan cyber-text-glow font-black italic text-[10px]" 
                  : "bg-slate-900 border-emerald-500 text-emerald-500 font-sans font-bold text-[10px]"
              )}
            >
              REALITY_CALIBRATION_ACTIVE
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={handleToggle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative group focus:outline-none"
          aria-label="Reality Toggle"
        >
          {/* Kamui Distortion Swirl */}
          <motion.div
            initial={false}
            animate={isHovered ? { scale: 1.8, rotate: 360, opacity: 0.4 } : { scale: 0, rotate: 0, opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-0"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-white/20">
              <path d="M50 10 Q 90 10, 90 50 Q 90 90, 50 90 Q 10 90, 10 50 Q 10 10, 50 10" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8" />
            </svg>
          </motion.div>

          {/* Mask Chassis (120px) */}
          <div className="relative w-[120px] h-[120px] flex items-center justify-center transition-all duration-500">
            <svg viewBox="0 0 100 100" className={cn(
              "w-full h-full transition-all duration-500",
              isAnime ? "drop-shadow-[0_0_25px_rgba(239,68,68,0.5)]" : "drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            )}>
              {/* Mask Base */}
              <circle cx="50" cy="50" r="48" fill="#f97316" stroke="black" strokeWidth="3" />
              
              {/* Scanline Texture Overlay */}
              <defs>
                <pattern id="mask-scanlines" x="0" y="0" width="100%" height="2px" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="100%" y2="0" stroke="black" strokeWidth="1" opacity="0.2" />
                </pattern>
              </defs>
              <circle cx="50" cy="50" r="48" fill="url(#mask-scanlines)" />

              {/* Spiral Pattern */}
              <path 
                d="M50 50 C 95 40, 95 10, 50 5 C 5 10, 5 40, 50 50 M50 50 C 95 60, 95 90, 50 95 C 5 90, 5 60, 50 50" 
                fill="none" 
                stroke="black" 
                strokeWidth="2" 
                opacity="0.6"
              />
              <path 
                d="M50 50 L 98 50 M50 50 L 2 50" 
                stroke="black" 
                strokeWidth="1.5" 
                opacity="0.3"
              />
              
              {/* Central Socket */}
              <circle cx="50" cy="50" r="22" fill="black" />
            </svg>
            
            {/* The Sentient Eye */}
            <div className="absolute inset-0 flex items-center justify-center">
              <SharinganEye />
            </div>
          </div>

          {/* Shockwave Pulse */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0.6 }}
                animate={{ scale: 3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className={cn(
                  "absolute inset-0 rounded-full border-4",
                  isAnime ? "border-cyber-pink/20" : "border-emerald-500/10"
                )}
              />
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Vertical Corporate Label */}
      <div className="relative h-24 flex items-center">
        <motion.span 
          animate={!isAnime ? { 
            scale: [1, 1.05, 1],
            textShadow: ["0 0 0px #10b981", "0 0 15px #10b981", "0 0 0px #10b981"]
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={cn(
            "text-[10px] font-black uppercase tracking-[0.4em] transition-all duration-300 [writing-mode:vertical-lr]",
            !isAnime ? "text-emerald-500" : "text-muted-foreground/30"
          )}
        >
          CORP
        </motion.span>
      </div>
    </div>
  );
}
