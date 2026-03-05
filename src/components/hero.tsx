"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useVelocity, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Magnetic } from "@/components/magnetic";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * 8-Bit Guardian Bot V2
 * A massive, sentient NPC that patrols the marquee with mechanical stepping, 
 * sentient observation, and high-altitude jumps.
 */
const PixelBot = ({ isMarqueeHovered }: { isMarqueeHovered: boolean }) => {
  return (
    <motion.div
      className="absolute -top-[52px] lg:-top-[68px] left-0 z-50 pointer-events-none"
      initial={{ x: "2vw" }}
      animate={!isMarqueeHovered ? {
        x: ["2vw", "88vw", "2vw"],
      } : {}}
      transition={{
        x: { duration: 40, repeat: Infinity, ease: "linear" }, // Slower, massive patrol speed
      }}
    >
      <motion.div
        animate={!isMarqueeHovered ? {
          // 10s NPC Behavior Loop: Walk (4s) -> Observe (3s) -> Jump (3s)
          y: [0, -4, 0, -4, 0, 0, 0, -140, 0, 0],
          rotate: [0, -5, 5, -5, 5, 0, 0, 0, 0, 0],
          scaleY: [1, 1, 1, 1, 1, 1, 1, 1.3, 0.6, 1],
          scaleX: [1, 1, 1, 1, 1, 1, 1, 0.8, 1.2, 1],
        } : {
          // Sentient Wave on cursor proximity
          rotate: [0, -8, 8, -8, 0],
          scale: 1.1,
          y: -10
        }}
        transition={!isMarqueeHovered ? {
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 0.85, 0.92, 1]
        } : {
          rotate: { duration: 0.6, repeat: Infinity },
          scale: { type: "spring", stiffness: 300 }
        }}
        className="flex flex-col items-center"
      >
        {/* Pixel Bot SVG - Scaled 3x */}
        <svg 
          viewBox="0 0 32 32" 
          className="w-12 h-12 lg:w-16 lg:h-16 filter drop-shadow-[0_0_20px_rgba(0,255,255,1)]"
        >
          {/* Main Chassis */}
          <rect x="6" y="8" width="20" height="18" fill="black" stroke="#00ffff" strokeWidth="2.5" />
          {/* Sentient Optics with Pulse */}
          <motion.rect 
            x="10" y="13" width="4" height="4" fill="#00ffff"
            animate={!isMarqueeHovered ? { opacity: [1, 0.4, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.rect 
            x="18" y="13" width="4" height="4" fill="#00ffff"
            animate={!isMarqueeHovered ? { opacity: [1, 0.4, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
          {/* Tactical Antenna */}
          <rect x="15" y="2" width="2" height="6" fill="#ff00ff" />
          <rect x="13" y="1" width="6" height="2" fill="#ff00ff" />
          {/* Mechanical Steppers */}
          <rect x="8" y="26" width="6" height="3" fill="#00ffff" />
          <rect x="18" y="26" width="6" height="3" fill="#00ffff" />
        </svg>
        <div className="mt-1 lg:mt-2 bg-cyber-cyan/30 px-2 py-0.5 text-[6px] lg:text-[8px] font-black text-cyber-cyan border border-black uppercase tracking-tighter backdrop-blur-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          GUARDIAN_NPC_V2
        </div>
      </motion.div>
    </motion.div>
  );
};

export function Hero() {
  const { isAnime } = useReality();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const [showSpeedLines, setShowSpeedLines] = useState(false);
  const [isMarqueeHovered, setIsMarqueeHovered] = useState(false);
  
  const mouseX = useSpring(0, { damping: 30, stiffness: 200 });
  const mouseY = useSpring(0, { damping: 30, stiffness: 200 });

  useEffect(() => {
    const unsubscribe = scrollVelocity.on("change", (v) => {
      if (Math.abs(v) > 1500) {
        setShowSpeedLines(true);
        setTimeout(() => setShowSpeedLines(false), 200);
      }
    });
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      unsubscribe();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [scrollVelocity, mouseX, mouseY]);

  // Mascot Parallax
  const mascotX = useTransform(mouseX, [0, 1920], [15, -15]);
  const mascotY = useTransform(mouseY, [0, 1080], [10, -10]);

  return (
    <section className={cn(
      "relative min-h-[90vh] lg:min-h-screen flex flex-col items-center justify-center pt-10 lg:pt-16 overflow-hidden",
      isAnime ? "bg-background halftone-bg" : "bg-slate-950"
    )}>
      {/* Cinematic Overlays */}
      <div className="scanlines" />
      <div className={`speed-lines-overlay transition-opacity duration-300 ${showSpeedLines ? 'opacity-100' : 'opacity-0'}`} />

      {/* Glow Orbs */}
      <div className="absolute inset-0 z-0 opacity-20">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={cn(
            "absolute top-[15%] left-[10%] w-[50vw] h-[50vw] rounded-full blur-[150px]",
            isAnime ? "bg-cyber-cyan" : "bg-emerald-500/30"
          )} 
        />
        <motion.div 
          animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className={cn(
            "absolute bottom-[10%] right-[15%] w-[45vw] h-[45vw] rounded-full blur-[130px]",
            isAnime ? "bg-cyber-pink" : "bg-blue-500/20"
          )} 
        />
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative z-20 text-center flex flex-col items-center">
        
        {/* Minimalist 2D Mascot - Anime Only */}
        <AnimatePresence>
          {isAnime && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: mascotX.get() ? 1 : 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{ x: mascotX, y: mascotY }}
              className="absolute -right-5 top-1/4 w-32 h-32 lg:w-48 lg:h-48 z-10 pointer-events-none hidden lg:block"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                <motion.path
                  d="M40 60 L160 60 L160 140 L40 140 Z"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  className="border-4"
                />
                <motion.rect 
                  x="70" y="85" width="20" height="20" fill="#00ffff"
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                />
                <motion.rect 
                  x="110" y="85" width="20" height="20" fill="#00ffff"
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                />
                <path d="M40 60 L20 40 M160 60 L180 40" stroke="#ff00ff" strokeWidth="2" />
              </svg>
              <div className="absolute -bottom-4 right-0 bg-cyber-cyan text-black text-[8px] font-black px-2 py-0.5 border border-black uppercase italic rotate-3">
                System.Active
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block relative z-20 w-full"
        >
          <span className={cn(
            "text-xs lg:text-sm font-black tracking-[0.5em] uppercase mb-4 block",
            isAnime ? "text-cyber-cyan cyber-text-glow" : "text-emerald-500 font-sans"
          )}>
            {isAnime ? "ピープルファースト // PEOPLEFIRST" : "NEXT-GEN ENGINEERING STUDIO"}
          </span>
          <h1 className={cn(
            "text-[clamp(2.5rem,10vw,7rem)] font-black italic tracking-tighter mb-8 text-white uppercase relative leading-[0.9]",
            !isAnime && "font-sans not-italic tracking-normal"
          )}>
            {isAnime ? (
              <>
                Code with <br />
                <span className="text-cyber-pink pink-text-glow">Empathy.</span>
              </>
            ) : (
              <>
                Strategic <br />
                <span className="text-emerald-500">Engineering.</span>
              </>
            )}
            {isAnime && (
              <div className="absolute -right-4 lg:-right-8 -top-4 lg:-top-8 text-cyber-yellow rotate-12 scale-100 lg:scale-125">
                <Zap fill="currentColor" className="w-12 h-12 lg:w-16 lg:h-16 filter drop-shadow-[0_0_15px_currentColor]" />
              </div>
            )}
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className={cn(
            "text-lg lg:text-[clamp(1.125rem,2.5vw,1.5rem)] text-white font-black max-w-2xl mx-auto mb-10 lg:mb-12 leading-tight uppercase italic relative z-20",
            !isAnime && "font-sans not-italic font-medium text-slate-400 normal-case"
          )}
        >
          {isAnime ? (
            <>Digital Architecture: Level Up Your Presence. <br /> Bespoke engineering meets soulful design.</>
          ) : (
            <>Bespoke enterprise solutions for high-growth startups. <br /> High-performance systems architected for scale.</>
          )}
        </motion.p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 lg:gap-12 mb-16 lg:mb-24 relative z-20">
          <Magnetic strength={0.4} radius={80}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button asChild size="lg" className={cn(
                "relative h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase group overflow-hidden rounded-none",
                isAnime ? "bg-cyber-cyan text-black border-4 border-black shadow-manga" : "bg-emerald-600 text-white font-sans tracking-tight"
              )}>
                <Link href="#start-project">
                  <span className="flex items-center relative z-10">
                    {isAnime ? "Level Up" : "Get Started"}
                    <ArrowRight className="ml-3 h-5 w-5 lg:h-6 lg:w-6 transition-transform group-hover:translate-x-2" />
                  </span>
                  {isAnime && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 4, opacity: [0, 0.5, 0] }}
                      className="absolute inset-0 bg-white rounded-full pointer-events-none"
                    />
                  )}
                </Link>
              </Button>
            </motion.div>
          </Magnetic>
          
          <Magnetic strength={0.3} radius={80}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg" className={cn(
                "h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase transition-all rounded-none",
                isAnime 
                  ? "border-4 border-white text-white bg-black/50 hover:bg-white hover:text-black" 
                  : "border-slate-700 text-slate-300 hover:bg-slate-800 font-sans tracking-tight"
              )}>
                <Link href="#services">{isAnime ? "The Arsenal" : "View Services"}</Link>
              </Button>
            </motion.div>
          </Magnetic>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <div className={cn(
            "w-5 h-8 lg:w-6 lg:h-10 border-2 rounded-full flex justify-center pt-1 lg:pt-2",
            isAnime ? "border-white/30" : "border-emerald-500/20"
          )}>
            <motion.div 
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className={cn("w-1 h-1.5 lg:h-2 rounded-full", isAnime ? "bg-cyber-cyan" : "bg-emerald-500")}
            />
          </div>
          <span className="text-[6px] lg:text-[8px] font-black uppercase text-white/40 tracking-[0.3em]">Scroll</span>
        </motion.div>

        {/* Cyber Marquee with Pixel Bot */}
        <div 
          className={cn(
            "relative w-screen lg:w-full overflow-visible py-6 lg:py-10 bg-black border-y-4 z-20 group transition-all",
            isAnime ? "border-cyber-cyan" : "border-emerald-500/20 bg-slate-900/50"
          )}
          onMouseEnter={() => setIsMarqueeHovered(true)}
          onMouseLeave={() => setIsMarqueeHovered(false)}
        >
          {/* Guardian NPC Balancing on the Edge - Anime Only */}
          {isAnime && <PixelBot isMarqueeHovered={isMarqueeHovered} />}

          <div className="flex whitespace-nowrap animate-marquee items-center backdrop-blur-sm bg-white/5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-8 lg:gap-16 px-4 lg:px-8 py-2">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 lg:gap-6"
                >
                  <span className={cn(
                    "text-xl lg:text-3xl font-black italic uppercase tracking-tighter font-industrial",
                    isAnime ? "text-slate-100 cyber-text-glow" : "text-slate-400 not-italic font-sans tracking-widest text-lg"
                  )}>
                    {isAnime ? "TRUSTED BY 20+ STARTUPS" : "PARTNERED WITH GLOBAL ENTERPRISES"}
                  </span>
                  <span className={cn("text-2xl lg:text-4xl animate-pulse", isAnime ? "text-cyber-cyan" : "text-emerald-500")}>✦</span>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 lg:gap-6"
                >
                  <span className={cn(
                    "text-xl lg:text-3xl font-black italic uppercase tracking-tighter font-industrial",
                    isAnime ? "text-white" : "text-slate-300 not-italic font-sans tracking-widest text-lg"
                  )}>
                    {isAnime ? "99.9% UPTIME GUARANTEED" : "ISO 27001 SECURITY COMPLIANT"}
                  </span>
                  <span className={cn("text-2xl lg:text-4xl animate-pulse", isAnime ? "text-cyber-pink" : "text-blue-500")}>✦</span>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 lg:gap-6"
                >
                  <span className={cn(
                    "text-xl lg:text-3xl font-black italic uppercase tracking-tighter font-industrial",
                    isAnime ? "text-slate-100 pink-text-glow" : "text-slate-400 not-italic font-sans tracking-widest text-lg"
                  )}>
                    {isAnime ? "EMPATHY VISION ACTIVE" : "DATA-DRIVEN ROI ANALYSIS"}
                  </span>
                  <span className={cn("text-2xl lg:text-4xl animate-pulse", isAnime ? "text-white" : "text-emerald-500")}>✦</span>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 30s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
