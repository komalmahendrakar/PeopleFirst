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
 * 8-Bit Guardian Bot V2 — ANIME ONLY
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
 * Kage Bunshin Smoke Effect — ANIME ONLY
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
 * Button Component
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
    <Magnetic strength={isAnime ? 0.4 : 0.2} radius={80}>
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <AnimatePresence>
          {isHovered && isAnime && (
            <>
              {showPoof && <PoofEffect />}
              <motion.div
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: -40, y: -40, opacity: 0.5 }}
                exit={{ x: 0, y: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className="absolute inset-0 z-[-1] pointer-events-none"
              >
                <div className="w-full h-full flex items-center justify-center h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase bg-cyber-cyan text-black border-4 border-black shadow-manga italic whitespace-nowrap"
                  style={glowStyle}>
                  Level Up
                </div>
              </motion.div>
              <motion.div
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: 40, y: 40, opacity: 0.5 }}
                exit={{ x: 0, y: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className="absolute inset-0 z-[-1] pointer-events-none"
              >
                <div className="w-full h-full flex items-center justify-center h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase bg-cyber-cyan text-black border-4 border-black shadow-manga italic whitespace-nowrap"
                  style={glowStyle}>
                  Level Up
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <motion.div
          animate={isHovered ? "hover" : "initial"}
          variants={vibrationVariants}
          whileHover={!isAnime ? { scale: 1.03 } : {}}
          whileTap={!isAnime ? { scale: 0.97 } : {}}
          transition={!isAnime ? { type: "spring", stiffness: 400, damping: 25 } : {}}
        >
          <Button
            asChild
            size="lg"
            className={cn(
              "relative overflow-hidden z-10 group",
              isAnime
                ? "h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase rounded-none bg-cyber-cyan text-black border-4 border-black shadow-manga"
                : "h-14 lg:h-16 px-10 lg:px-14 text-base lg:text-lg font-semibold rounded-full bg-blue-700 text-white tracking-wide shadow-[0_8px_32px_rgba(29,78,216,0.45)] hover:bg-blue-800 transition-colors duration-300 font-serif"
            )}
            style={isHovered && isAnime ? glowStyle : {}}
          >
            <Link href="#start-project">
              <span className="flex items-center gap-3 relative z-10">
                {isAnime ? "Level Up" : "Get Started"}
                <ArrowRight className={cn(
                  "transition-transform group-hover:translate-x-1",
                  isAnime ? "h-5 w-5 lg:h-6 lg:w-6" : "h-4 w-4 lg:h-5 lg:w-5"
                )} />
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
    <section
      className={cn(
        "relative min-h-screen flex flex-col items-center justify-center pt-32 lg:pt-48 overflow-hidden",
        isAnime ? "bg-background halftone-bg" : ""
      )}
      style={!isAnime ? {
        background: "linear-gradient(135deg, #060d1f 0%, #0d1f4a 30%, #1a3a8f 60%, #0d2060 80%, #060d1f 100%)",
      } : {}}
    >
      {/* Cinematic Overlays — anime only */}
      {isAnime && (
        <>
          <div className="scanlines" />
          <div className={`speed-lines-overlay transition-opacity duration-300 ${showSpeedLines ? 'opacity-100' : 'opacity-0'}`} />
        </>
      )}

      {/* Professional: animated glow blobs */}
      {!isAnime && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)" }}
          />
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -30, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 w-[50vw] h-[50vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 65%)" }}
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-20 -right-20 w-[45vw] h-[45vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(29,78,216,0.3) 0%, transparent 65%)" }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, rgba(6,13,31,0.6) 0%, transparent 40%, transparent 60%, rgba(6,13,31,0.5) 100%)" }}
          />
        </div>
      )}

      {/* Anime glow orb */}
      {isAnime && (
        <div className="absolute inset-0 z-0 opacity-20">
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[15%] left-[10%] w-[50vw] h-[50vw] rounded-full blur-[150px] bg-cyber-cyan"
          />
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">

        {/* Mascot Parallax — ANIME ONLY */}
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

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block relative z-10 w-full"
        >
          <h1 className={cn(
            "font-black tracking-tighter mb-8 uppercase relative leading-[0.9]",
            isAnime
              ? "text-[clamp(3rem,8vw,6rem)] text-white italic"
              : "text-[clamp(2.5rem,6vw,5rem)] text-white not-italic font-serif tracking-wide leading-[1.05]"
          )}>
            {isAnime ? (
              <>
                Code with <br />
                <span className="text-cyber-pink pink-text-glow">Empathy.</span>
              </>
            ) : (
              <>
                Strategic <br />
                <span className="font-serif tracking-tight" style={{ color: "rgba(147,197,253,1)" }}>
                  Engineering.
                </span>
              </>
            )}
            {isAnime && (
              <div className="absolute -right-4 lg:-right-8 -top-4 lg:-top-8 text-cyber-yellow rotate-12 scale-100 lg:scale-125">
                <Zap fill="currentColor" className="w-12 h-12 lg:w-16 lg:h-16 filter drop-shadow-[0_0_15px_currentColor]" />
              </div>
            )}
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className={cn(
            "max-w-2xl mx-auto mb-10 lg:mb-12 leading-relaxed relative z-10",
            isAnime
              ? "text-base lg:text-[clamp(1rem,2vw,1.125rem)] font-black uppercase italic text-white"
              : "text-base lg:text-lg font-normal text-blue-100/80 not-italic normal-case font-serif tracking-wide"
          )}
        >
          {isAnime ? (
            <>Digital Architecture: Level Up Your Presence. <br /> Bespoke engineering meets soulful design.</>
          ) : (
            <>Bespoke enterprise solutions for high-growth startups. <br /> High-performance systems architected for scale.</>
          )}
        </motion.p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 mb-16 lg:mb-24 relative z-10">
          <LevelUpButton isAnime={isAnime} />

          <Magnetic strength={isAnime ? 0.3 : 0.15} radius={80}>
            <motion.div
              whileHover={!isAnime ? { scale: 1.03 } : { scale: 1.05 }}
              whileTap={!isAnime ? { scale: 0.97 } : { scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  "transition-all",
                  isAnime
                    ? "h-16 lg:h-20 px-8 lg:px-12 text-lg lg:text-xl font-black uppercase rounded-none border-4 border-white text-white bg-black/50 hover:bg-white hover:text-black"
                    : "h-14 lg:h-16 px-10 lg:px-14 text-base lg:text-lg font-semibold rounded-full border border-white/30 text-white/90 bg-white/5 hover:bg-white/10 hover:border-white/50 backdrop-blur-sm tracking-wide font-serif transition-all duration-300"
                )}
              >
                <Link href="#services">{isAnime ? "The Arsenal" : "View Services"}</Link>
              </Button>
            </motion.div>
          </Magnetic>
        </div>

      </div>

      {/*
        ── MARQUEE ──
        Outer wrapper: overflow-VISIBLE so PixelBot (absolutely positioned
        above the bar) is never clipped. The bot lives here.
        Inner div: overflow-hidden clips only the scrolling text strip.
      */}
      <div
        className={cn(
          "relative w-full overflow-visible py-6 lg:py-10 z-10 group transition-all mt-auto",
          isAnime
            ? "bg-black border-y-4 border-cyber-cyan"
            : "border-y border-white/10 bg-white/5 backdrop-blur-md"
        )}
        onMouseEnter={() => setIsMarqueeHovered(true)}
        onMouseLeave={() => setIsMarqueeHovered(false)}
      >
        {/* Bot sits above the bar — needs overflow-visible on parent to show */}
        {isAnime && <PixelBot isMarqueeHovered={isMarqueeHovered} />}

        {/* This inner div clips the scrolling text only */}
        <div className="overflow-hidden flex">
          <motion.div
            className="flex whitespace-nowrap items-center py-2"
            animate={isMarqueeHovered ? { x: undefined } : { x: ["0%", "-50%"] }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            style={{ animationPlayState: isMarqueeHovered ? 'paused' : 'running' }}
          >
            {[...marqueeUVPs, ...marqueeUVPs, ...marqueeUVPs, ...marqueeUVPs].map((item, i) => (
              <div key={i} className="flex items-center gap-8 lg:gap-16 px-4 lg:px-8">
                <div className="flex items-center gap-6 lg:gap-8">
                  <span
                    className={cn(
                      "transition-all duration-300",
                      isAnime
                        ? "text-xl lg:text-3xl font-black italic uppercase tracking-[0.5em] text-cyber-cyan"
                        : "text-sm lg:text-base font-medium tracking-[0.35em] uppercase text-white/60 font-serif"
                    )}
                    style={isAnime ? {
                      textShadow: '0 0 8px rgba(0, 255, 255, 0.9), 0 0 16px rgba(0, 255, 255, 0.4)'
                    } : {}}
                  >
                    {item.text.includes("99.9%") ? (
                      <>
                        <span className={cn("font-black", isAnime ? "text-white" : "text-blue-300 font-semibold")}>
                          99.9%
                        </span>
                        {isAnime ? " SYSTEM UPTIME GUARANTEED" : " system uptime guaranteed"}
                      </>
                    ) : isAnime ? item.text : item.text.toLowerCase()}
                  </span>
                  <span className={cn(
                    "animate-pulse shrink-0 transition-all",
                    isAnime
                      ? "text-2xl lg:text-4xl text-cyber-cyan drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]"
                      : "text-white/30 text-lg lg:text-xl"
                  )}>
                    {item.emoji}
                  </span>
                </div>
                <span className={cn(
                  "shrink-0 transition-all",
                  isAnime
                    ? "text-2xl lg:text-4xl text-cyber-cyan drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]"
                    : "text-white/20 text-sm"
                )}>✦</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
}