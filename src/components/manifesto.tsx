"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote, CheckCircle, Shield } from "lucide-react";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * Manifesto Component
 * A high-impact, cinematic anime-style quote section.
 */
export function Manifesto() {
  const { isAnime } = useReality();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animeSentences = [
    "Design is not just what it looks like and feels like.",
    "Design is how it works...",
    "...and who it works for."
  ];

  const corpSentences = [
    "Excellence in Engineering is the standard.",
    "Data-Driven Architecture is the catalyst...",
    "...and User ROI is the definitive metric."
  ];

  const sentences = isAnime ? animeSentences : corpSentences;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 1.2,
      y: 30,
      filter: "blur(8px)"
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        damping: 15, 
        stiffness: 100 
      }
    },
  };

  const shakeVariants = {
    visible: {
      x: isAnime ? [0, -5, 5, -3, 3, 0] : [0],
      transition: { duration: 0.3 }
    }
  };

  return (
    <section 
      ref={containerRef}
      className={cn(
        "py-24 lg:py-48 relative overflow-hidden flex items-center justify-center min-h-[60vh] lg:min-h-[70vh]",
        isAnime ? "bg-black" : "bg-slate-950"
      )}
    >
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] opacity-50",
          isAnime ? "bg-[radial-gradient(circle,rgba(0,255,255,0.06)_0%,transparent_70%)]" : "bg-[radial-gradient(circle,rgba(16,185,129,0.05)_0%,transparent_70%)]"
        )} />
      </div>

      {/* Anime Speed Line Background Pattern */}
      <AnimatePresence>
        {isAnime && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none opacity-10 flex items-center justify-center overflow-hidden"
          >
            <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="scale-125 lg:scale-150 rotate-12">
              <defs>
                <pattern id="katakana-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                  <text x="10" y="30" fontSize="12" fill="white" className="font-bold opacity-30">システム</text>
                  <text x="110" y="80" fontSize="14" fill="white" className="font-bold opacity-40">起動</text>
                  <text x="40" y="150" fontSize="10" fill="white" className="font-bold opacity-20">設計</text>
                  <text x="150" y="180" fontSize="16" fill="white" className="font-bold opacity-50">共感</text>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#katakana-pattern)" />
              {mounted && [...Array(24)].map((_, i) => (
                <line 
                  key={i}
                  x1="500" y1="500" 
                  x2={(500 + Math.cos((i * 15) * Math.PI / 180) * 800).toFixed(2)} 
                  y2={(500 + Math.sin((i * 15) * Math.PI / 180) * 800).toFixed(2)} 
                  stroke="white" 
                  strokeWidth="1" 
                  strokeDasharray="5,15"
                />
              ))}
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        {/* Philosphy Label */}
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 hidden xl:block">
          <span className={cn(
            "text-[8px] font-black uppercase tracking-[0.6em] whitespace-nowrap",
            isAnime ? "text-cyber-cyan cyber-text-glow" : "text-emerald-500 opacity-50"
          )}>
            {isAnime ? "OUR PHILOSOPHY // 哲学" : "STRATEGIC VISION"}
          </span>
        </div>

        {/* Large Neon Quotes */}
        <div className={cn(
          "absolute -top-6 lg:-top-12 left-1/2 -translate-x-[150px] lg:-translate-x-[200px] opacity-10 lg:opacity-20",
          isAnime ? "text-cyber-pink" : "text-emerald-500"
        )}>
          <Quote className="h-32 w-32 lg:h-48 lg:w-48 rotate-180" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center space-y-4 lg:space-y-8"
        >
          {sentences.map((sentence, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative"
            >
              <motion.h2
                variants={shakeVariants}
                className={cn(
                  "text-[clamp(1.75rem,5vw,5.5rem)] font-black italic tracking-tighter text-white uppercase font-playfair drop-shadow-[0_0_15px_rgba(0,255,255,0.4)] leading-tight lg:leading-none",
                  !isAnime && "not-italic font-sans tracking-tight drop-shadow-none"
                )}
              >
                {sentence}
              </motion.h2>
            </motion.div>
          ))}

          {/* Signature and Stamp */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 2.2, duration: 1 }}
            className="flex flex-col items-end mt-10 lg:mt-16 max-w-4xl mx-auto pr-4 lg:pr-8"
          >
            <div className="relative group">
              <p className={cn(
                "font-caveat text-3xl lg:text-5xl -rotate-3",
                isAnime ? "text-cyber-cyan pink-text-glow" : "text-emerald-500 font-sans not-italic font-bold rotate-0 text-2xl"
              )}>
                {isAnime ? "- The PeopleFirst Way" : "— Strategic Operations Division"}
              </p>
              
              {/* Verified Stamp */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={isInView ? { scale: 1, rotate: -15 } : {}}
                transition={{ delay: 3, type: "spring" }}
                className={cn(
                  "absolute -right-8 -top-6 p-0.5 lg:p-1 rounded-sm flex flex-col items-center justify-center opacity-80",
                  isAnime ? "border-2 lg:border-4 border-cyber-pink text-cyber-pink" : "border border-emerald-500 text-emerald-500"
                )}
              >
                {isAnime ? <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4" /> : <Shield className="h-3 w-3 lg:h-4 lg:w-4" />}
                <span className="text-[6px] lg:text-[8px] font-black uppercase tracking-tighter">Verified</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Closing Neon Quotes */}
        <div className={cn(
          "absolute -bottom-6 lg:-bottom-12 left-1/2 translate-x-[100px] lg:translate-x-[150px] opacity-10 lg:opacity-20",
          isAnime ? "text-cyber-pink" : "text-emerald-500"
        )}>
          <Quote className="h-32 w-32 lg:h-48 lg:w-48" />
        </div>
      </div>
    </section>
  );
}