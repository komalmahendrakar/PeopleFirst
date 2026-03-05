
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useVelocity, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Magnetic } from "@/components/magnetic";

/**
 * 8-Bit Pixel Bot Component
 * Patrols the top edge of the marquee, jumps, and reacts to hover.
 */
const PixelBot = ({ isMarqueeHovered }: { isMarqueeHovered: boolean }) => {
  return (
    <motion.div
      className="absolute -top-10 left-0 z-50 pointer-events-none"
      initial={{ x: "0vw" }}
      animate={!isMarqueeHovered ? {
        x: ["2vw", "92vw", "2vw"],
      } : {}}
      transition={{
        x: { duration: 15, repeat: Infinity, ease: "linear" },
      }}
    >
      <motion.div
        animate={!isMarqueeHovered ? {
          y: [0, -50, 0, 0],
          scaleY: [1, 1.2, 0.7, 1],
          scaleX: [1, 0.8, 1.1, 1],
        } : {
          rotate: [0, -10, 10, -10, 0],
          scale: 1.3,
          y: -10
        }}
        transition={!isMarqueeHovered ? {
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.5, 1] },
          scaleY: { duration: 3, repeat: Infinity, times: [0, 0.4, 0.5, 0.6] },
          scaleX: { duration: 3, repeat: Infinity, times: [0, 0.4, 0.5, 0.6] }
        } : {
          rotate: { duration: 0.4, repeat: Infinity },
          scale: { type: "spring", stiffness: 300 }
        }}
        className="flex flex-col items-center"
      >
        {/* Pixel Bot SVG */}
        <svg width="32" height="32" viewBox="0 0 32 32" className="filter drop-shadow-[0_0_12px_#00ffff]">
          {/* Body */}
          <rect x="8" y="8" width="16" height="16" fill="black" stroke="#00ffff" strokeWidth="2" />
          {/* Eyes */}
          <rect x="11" y="13" width="3" height="3" fill="#00ffff" />
          <rect x="18" y="13" width="3" height="3" fill="#00ffff" />
          {/* Antenna */}
          <rect x="15" y="4" width="2" height="4" fill="#ff00ff" />
          <rect x="14" y="2" width="4" height="2" fill="#ff00ff" />
          {/* Feet */}
          <rect x="10" y="24" width="4" height="2" fill="#00ffff" />
          <rect x="18" y="24" width="4" height="2" fill="#00ffff" />
        </svg>
        <div className="mt-1 bg-cyber-cyan/20 px-1 text-[6px] font-black text-cyber-cyan border border-cyber-cyan/50 uppercase tracking-tighter">
          Bot.v1
        </div>
      </motion.div>
    </motion.div>
  );
};

export function Hero() {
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
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-background halftone-bg">
      {/* Cinematic Overlays */}
      <div className="scanlines" />
      <div className={`speed-lines-overlay transition-opacity duration-300 ${showSpeedLines ? 'opacity-100' : 'opacity-0'}`} />

      {/* Glow Orbs */}
      <div className="absolute inset-0 z-0 opacity-30">
        <motion.div 
          animate={{ x: [0, 150, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[15%] left-[10%] w-[40vw] h-[40vw] bg-cyber-cyan rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ x: [0, -150, 0], y: [0, 100, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[15%] w-[35vw] h-[35vw] bg-cyber-pink rounded-full blur-[130px]" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center flex flex-col items-center">
        
        {/* Minimalist 2D Mascot */}
        <motion.div 
          style={{ x: mascotX, y: mascotY }}
          className="absolute -right-10 top-1/4 w-48 h-48 z-10 pointer-events-none hidden lg:block"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]">
            <motion.path
              d="M40 60 L160 60 L160 140 L40 140 Z"
              fill="none"
              stroke="white"
              strokeWidth="4"
              className="border-4"
            />
            {/* Eyes */}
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
            {/* Tech detail */}
            <path d="M40 60 L20 40 M160 60 L180 40" stroke="#ff00ff" strokeWidth="2" />
          </svg>
          <div className="absolute -bottom-4 right-0 bg-cyber-cyan text-black text-[8px] font-black px-2 py-0.5 border border-black uppercase italic rotate-3">
            System.Active
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", damping: 12 }}
          className="inline-block relative z-20"
        >
          <span className="text-cyber-cyan text-sm font-black tracking-[0.5em] uppercase mb-4 block cyber-text-glow">
            ピープルファースト // PEOPLEFIRST
          </span>
          <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter mb-8 text-white uppercase relative">
            Code with <br />
            <span className="text-cyber-pink pink-text-glow">Empathy.</span>
            <div className="absolute -right-8 -top-8 text-cyber-yellow rotate-12 scale-125">
              <Zap size={64} fill="currentColor" className="filter drop-shadow-[0_0_15px_currentColor]" />
            </div>
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl md:text-2xl text-white font-black max-w-2xl mx-auto mb-12 leading-tight uppercase italic relative z-20"
        >
          Digital Architecture: Level Up Your Presence. <br />
          Bespoke engineering meets soulful design.
        </motion.p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-12 mb-24 relative z-20">
          <Magnetic strength={0.4} radius={80}>
            <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
              <Button asChild size="lg" className="relative bg-cyber-cyan text-black border-4 border-black shadow-manga hover:shadow-manga-hover rounded-none px-12 h-20 text-xl font-black uppercase group overflow-hidden">
                <Link href="#start-project">
                  <span className="flex items-center relative z-10">
                    Level Up
                    <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
                  </span>
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 4, opacity: [0, 0.5, 0] }}
                    className="absolute inset-0 bg-white rounded-full pointer-events-none"
                  />
                </Link>
              </Button>
            </motion.div>
          </Magnetic>
          
          <Magnetic strength={0.3} radius={80}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="outline" size="lg" className="rounded-none px-12 h-20 text-xl font-black border-4 border-white text-white uppercase bg-black/50 hover:bg-white hover:text-black transition-all">
                <Link href="#services">The Arsenal</Link>
              </Button>
            </motion.div>
          </Magnetic>
        </div>

        {/* Japanese Accent Labels */}
        <div className="absolute bottom-10 left-10 flex flex-col items-start gap-1">
          <span className="text-cyber-cyan font-black text-xs uppercase tracking-widest bg-black/50 px-2 py-1 border-l-4 border-cyber-cyan">アクセス許可</span>
          <span className="text-[10px] text-white/50 font-mono">STATUS: CONNECTED</span>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <motion.div 
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-cyber-cyan rounded-full"
            />
          </div>
          <span className="text-[8px] font-black uppercase text-white/40 tracking-[0.3em]">Scroll</span>
        </motion.div>

        {/* Cyber Marquee with Pixel Bot */}
        <div 
          className="relative w-full overflow-visible py-10 bg-black border-y-4 border-cyber-cyan z-20 group"
          onMouseEnter={() => setIsMarqueeHovered(true)}
          onMouseLeave={() => setIsMarqueeHovered(false)}
        >
          {/* 8-Bit Bot Balancing on the Edge */}
          <PixelBot isMarqueeHovered={isMarqueeHovered} />

          <div className="flex whitespace-nowrap animate-marquee items-center backdrop-blur-sm bg-white/5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-16 px-8 py-2">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-6"
                >
                  <span className="text-slate-100 text-2xl md:text-3xl font-black italic uppercase tracking-tighter cyber-text-glow font-industrial">
                    TRUSTED BY 20+ STARTUPS
                  </span>
                  <span className="text-cyber-cyan text-4xl animate-pulse">✦</span>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-6"
                >
                  <span className="text-white text-2xl md:text-3xl font-black italic uppercase tracking-tighter font-industrial">
                    99.9% UPTIME GUARANTEED
                  </span>
                  <span className="text-cyber-pink text-4xl animate-pulse">✦</span>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-6"
                >
                  <span className="text-slate-100 text-2xl md:text-3xl font-black italic uppercase tracking-tighter pink-text-glow font-industrial">
                    EMPATHY VISION ACTIVE
                  </span>
                  <span className="text-white text-4xl animate-pulse">✦</span>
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
          animation: marquee 25s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
