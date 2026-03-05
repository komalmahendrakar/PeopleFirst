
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
        x: { duration: 30, repeat: Infinity, ease: "linear" },
      }}
    >
      <motion.div
        animate={!isMarqueeHovered ? {
          y: [0, -4, 0, -4, 0, 0, 0, -140, 0, 0],
          rotate: [0, -5, 5, -5, 5, 0, 0, 0, 0, 0],
          scaleY: [1, 1, 1, 1, 1, 1, 1, 1.3, 0.6, 1],
          scaleX: [1, 1, 1, 1, 1, 1, 1, 0.8, 1.2, 1],
        } : {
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
        <svg 
          viewBox="0 0 32 32" 
          className="w-12 h-12 lg:w-16 lg:h-16 filter drop-shadow-[0_0_20px_rgba(0,255,255,1)]"
        >
          <rect x="6" y="8" width="20" height="18" fill="black" stroke="#00ffff" strokeWidth="2.5" />
          <motion.rect 
            x="10" y="13" width="4" height="4" fill="#00ffff"
            animate={!isMarqueeHovered ? { opacity: [1, 0.4, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.rect 
            x="18" y="13" width="4" height="4" fill="#00ffff"
            animate={!isMarqueeHovered ? { opacity: [1, 0.4, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          />
          <rect x="15" y="2" width="2" height="6" fill="#ff00ff" />
          <rect x="13" y="1" width="6" height="2" fill="#ff00ff" />
          <rect x="8" y="26" width="6" height="3" fill="#00ffff" />
          <rect x="18" y="26" width="6" height="3" fill="#00ffff" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

/**
 * Kage Bunshin Smoke Effect
 */
const PoofEffect = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 1.8] }}
    transition={{ duration: 0.25, ease: "easeOut" }}
    className="absolute inset-0 flex items-center justify-center pointer-events-none z-[60]"
  >
    <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current opacity-80">
      <circle cx="50" cy="50" r="30" />
      <circle cx="35" cy="40" r="20" />
      <circle cx="65" cy="40" r="25" />
      <circle cx="50" cy="65" r="20" />
      <circle cx="25" cy="60" r="15" />
      <circle cx="75" cy="60" r="15" />
    </svg>
  </motion.div>
);

/**
 * Shadow Clone Button Component
 */
const LevelUpButton = ({ isAnime }: { isAnime: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showPoof, setShowPoof] = useState(false);

  useEffect(() => {
    if (isHovered && isAnime) {
      setShowPoof(true);
      const timer = setTimeout(() => setShowPoof(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isHovered, isAnime]);

  const vibrationVariants = {
    hover: {
      x: isAnime ? [-2, 2, -1, 1, 0] : 0,
      y: isAnime ? [-1, 1, -2, 2, 0] : 0,
      transition: { repeat: Infinity, duration: 0.1 }
    }
  };

  const glowStyle = isAnime ? {
    filter: "drop-shadow(0 0 15px rgba(0, 255, 255, 0.8))"
  } : {};

  return (
    <Magnetic strength={0.4} radius={80}>
      <div 
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <AnimatePresence>
          {isHovered && isAnime && (
            <>
              {/* Poof cloud on emergence */}
              {showPoof && <PoofEffect />}
              
              {/* Top-Left Shadow Clone */}
              <motion.div
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: -40, y: -40, opacity: 0.5 }}
                exit={{ x: 0, y: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className="absolute inset-0 z-[-1] pointer-events-none"
              >
                <div 
                  className={cn(
                    "w-full h-full flex items-center justify-center h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase bg-cyber-cyan text-black border-4 border-black shadow-manga italic",
                    "whitespace-nowrap"
                  )}
                  style={glowStyle}
                >
                  Level Up
                </div>
              </motion.div>

              {/* Bottom-Right Shadow Clone */}
              <motion.div
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: 40, y: 40, opacity: 0.5 }}
                exit={{ x: 0, y: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className="absolute inset-0 z-[-1] pointer-events-none"
              >
                <div 
                  className={cn(
                    "w-full h-full flex items-center justify-center h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase bg-cyber-cyan text-black border-4 border-black shadow-manga italic",
                    "whitespace-nowrap"
                  )}
                  style={glowStyle}
                >
                  Level Up
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Central Button */}
        <motion.div
          animate={isHovered ? "hover" : "initial"}
          variants={vibrationVariants}
        >
          <Button asChild size="lg" className={cn(
            "relative h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase group overflow-hidden rounded-none z-10",
            isAnime ? "bg-cyber-cyan text-black border-4 border-black shadow-manga" : "bg-emerald-600 text-white font-sans"
          )}
          style={isHovered ? glowStyle : {}}
          >
            <Link href="#start-project">
              <span className="flex items-center relative z-10">
                {isAnime ? "Level Up" : "Get Started"}
                <ArrowRight className="ml-3 h-5 w-5 lg:h-6 lg:w-6 transition-transform group-hover:translate-x-2" />
              </span>
            </Link>
          </Button>
        </motion.div>
      </div>
    </Magnetic>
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

  const mascotX = useTransform(mouseX, [0, 1920], [15, -15]);
  const mascotY = useTransform(mouseY, [0, 1080], [10, -10]);

  const marqueeUVPs = [
    { text: "TRUSTED BY 20+ GLOBAL STARTUPS", emoji: "✦" },
    { text: "99.9% SYSTEM UPTIME GUARANTEED", emoji: "⚡" },
    { text: "HUMAN-CENTRIC AI INTEGRATION", emoji: "🤖" },
    { text: "50+ KINETIC INTERFACES DEPLOYED", emoji: "🌊" },
    { text: "24/7 ELITE DEVELOPER SUPPORT", emoji: "🛡️" },
  ];

  return (
    <section className={cn(
      "relative min-h-screen flex flex-col items-center justify-center pt-32 lg:pt-48 overflow-hidden",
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
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Mascot Parallax */}
        <AnimatePresence>
          {isAnime && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{ x: mascotX, y: mascotY }}
              className="absolute -right-5 top-1/4 w-32 h-32 lg:w-48 lg:h-48 z-10 pointer-events-none hidden lg:block"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                <rect x="40" y="60" width="120" height="80" fill="none" stroke="white" strokeWidth="4" />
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
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block relative z-10 w-full"
        >
          <h1 className={cn(
            "text-[clamp(3rem,8vw,6rem)] font-black italic tracking-tighter mb-8 text-white uppercase relative leading-[0.9]",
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
            "text-lg lg:text-[clamp(1.125rem,2.5vw,1.5rem)] text-white font-black max-w-2xl mx-auto mb-10 lg:mb-12 leading-tight uppercase italic relative z-10",
            !isAnime && "font-sans not-italic font-medium text-slate-400 normal-case"
          )}
        >
          {isAnime ? (
            <>Digital Architecture: Level Up Your Presence. <br /> Bespoke engineering meets soulful design.</>
          ) : (
            <>Bespoke enterprise solutions for high-growth startups. <br /> High-performance systems architected for scale.</>
          )}
        </motion.p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 lg:gap-12 mb-16 lg:mb-24 relative z-10">
          <LevelUpButton isAnime={isAnime} />
          
          <Magnetic strength={0.3} radius={80}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg" className={cn(
                "h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase transition-all rounded-none",
                isAnime 
                  ? "border-4 border-white text-white bg-black/50 hover:bg-white hover:text-black" 
                  : "border-slate-700 text-slate-300 hover:bg-slate-800 font-sans"
              )}>
                <Link href="#services">{isAnime ? "The Arsenal" : "View Services"}</Link>
              </Button>
            </motion.div>
          </Magnetic>
        </div>

        {/* Cyber Marquee */}
        <div 
          className={cn(
            "relative w-screen lg:w-full overflow-visible py-6 lg:py-10 bg-black border-y-4 z-10 group transition-all",
            isAnime ? "border-cyber-cyan" : "border-emerald-500/20 bg-slate-900/50"
          )}
          onMouseEnter={() => setIsMarqueeHovered(true)}
          onMouseLeave={() => setIsMarqueeHovered(false)}
        >
          {isAnime && <PixelBot isMarqueeHovered={isMarqueeHovered} />}

          <div className="overflow-hidden flex backdrop-blur-sm bg-white/5">
            <motion.div 
              className="flex whitespace-nowrap items-center py-2"
              animate={isMarqueeHovered ? { x: undefined } : { x: ["0%", "-50%"] }}
              transition={{ 
                duration: 80, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{
                animationPlayState: isMarqueeHovered ? 'paused' : 'running'
              }}
            >
              {[...marqueeUVPs, ...marqueeUVPs, ...marqueeUVPs, ...marqueeUVPs].map((item, i) => (
                <div key={i} className="flex items-center gap-8 lg:gap-16 px-4 lg:px-8">
                  <div className="flex items-center gap-6 lg:gap-8">
                    <span className={cn(
                      "text-xl lg:text-3xl font-black italic uppercase tracking-[0.5em] transition-all duration-300",
                      isAnime ? "text-cyber-cyan" : "text-slate-200 not-italic font-sans text-lg"
                    )}
                    style={{
                      textShadow: isAnime 
                        ? '0 0 8px rgba(0, 255, 255, 0.9), 0 0 16px rgba(0, 255, 255, 0.4)' 
                        : 'none'
                    }}>
                      {item.text.includes("99.9%") ? (
                        <>
                          <span className={cn("font-black", isAnime ? "text-white" : "text-emerald-400")}>99.9%</span> SYSTEM UPTIME GUARANTEED
                        </>
                      ) : item.text}
                    </span>
                    <span className={cn(
                      "text-2xl lg:text-4xl animate-pulse shrink-0 transition-all", 
                      isAnime ? "text-cyber-cyan drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]" : "text-emerald-500"
                    )}>
                      {item.emoji}
                    </span>
                  </div>
                  <span className={cn(
                    "text-2xl lg:text-4xl shrink-0 transition-all", 
                    isAnime ? "text-cyber-cyan drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]" : "text-emerald-500"
                  )}>✦</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
