"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, CheckCircle } from "lucide-react";

/**
 * Manifesto Component
 * A high-impact, cinematic anime-style quote section.
 */
export function Manifesto() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sentences = [
    "Design is not just what it looks like and feels like.",
    "Design is how it works...",
    "...and who it works for."
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.8,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 1.5,
      y: 50,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        damping: 12, 
        stiffness: 100 
      }
    },
  };

  const shakeVariants = {
    visible: {
      x: [0, -10, 10, -5, 5, 0],
      transition: { duration: 0.4 }
    }
  };

  return (
    <section 
      ref={containerRef}
      className="py-48 relative overflow-hidden bg-black flex items-center justify-center min-h-[70vh]"
    >
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-[radial-gradient(circle,rgba(0,255,255,0.08)_0%,transparent_70%)] opacity-50" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(at_top_left,rgba(255,0,255,0.05)_0%,transparent_50%)]" />
      </div>

      {/* Speed Line Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10 flex items-center justify-center overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="scale-150 rotate-12">
          <defs>
            <pattern id="katakana-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <text x="10" y="30" fontSize="12" fill="white" className="font-bold opacity-30">システム</text>
              <text x="110" y="80" fontSize="14" fill="white" className="font-bold opacity-40">起動</text>
              <text x="40" y="150" fontSize="10" fill="white" className="font-bold opacity-20">設計</text>
              <text x="150" y="180" fontSize="16" fill="white" className="font-bold opacity-50">共感</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#katakana-pattern)" />
          {/* Burst Speed Lines - Rendered only on client to avoid hydration mismatch */}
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
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Philosphy Label */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 -rotate-90 hidden lg:block">
          <span className="text-[10px] font-black uppercase tracking-[0.8em] text-cyber-cyan cyber-text-glow whitespace-nowrap">
            OUR PHILOSOPHY // 哲学
          </span>
        </div>

        {/* Large Neon Quotes */}
        <div className="absolute -top-12 left-1/2 -translate-x-[200px] text-cyber-pink opacity-20">
          <Quote className="h-48 w-48 rotate-180" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center space-y-8"
        >
          {sentences.map((sentence, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative"
            >
              <motion.h2
                variants={shakeVariants}
                className="text-4xl md:text-7xl lg:text-8xl font-black italic tracking-tighter text-white uppercase font-playfair drop-shadow-[0_0_15px_rgba(0,255,255,0.4)] leading-none"
              >
                {sentence}
              </motion.h2>
            </motion.div>
          ))}

          {/* Signature and Stamp */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 2.8, duration: 1 }}
            className="flex flex-col items-end mt-16 max-w-4xl mx-auto pr-8"
          >
            <div className="relative group">
              <p className="font-caveat text-4xl md:text-5xl text-cyber-cyan pink-text-glow -rotate-3">
                - The PeopleFirst Way
              </p>
              
              {/* Verified Stamp */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={isInView ? { scale: 1, rotate: -15 } : {}}
                transition={{ delay: 3.5, type: "spring" }}
                className="absolute -right-12 -top-8 border-4 border-cyber-pink text-cyber-pink p-1 rounded-sm flex flex-col items-center justify-center opacity-80"
              >
                <CheckCircle className="h-4 w-4" />
                <span className="text-[8px] font-black uppercase tracking-tighter">Verified</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Closing Neon Quotes */}
        <div className="absolute -bottom-12 left-1/2 translate-x-[150px] text-cyber-pink opacity-20">
          <Quote className="h-48 w-48" />
        </div>
      </div>
    </section>
  );
}
