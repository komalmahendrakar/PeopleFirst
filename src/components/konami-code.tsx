"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Konami Code Sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A
 */
const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function KonamiCode() {
  const [input, setInput] = useState<string[]>([]);
  const [isActivated, setIsActivated] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in a form field
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const nextInput = [...input, e.key];
      
      // Check if current input matches the start of Konami code
      const isMatch = nextInput.every((key, index) => key === KONAMI_CODE[index]);

      if (isMatch) {
        if (nextInput.length === KONAMI_CODE.length) {
          triggerSecret();
          setInput([]);
        } else {
          setInput(nextInput);
        }
      } else {
        // Reset if no match, but check if the current key is the first key of the code
        if (e.key === KONAMI_CODE[0]) {
          setInput([KONAMI_CODE[0]]);
        } else {
          setInput([]);
        }
      }
    };

    const triggerSecret = () => {
      setIsActivated(true);
      // Auto-deactivate after 2 seconds
      setTimeout(() => setIsActivated(false), 2000);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input]);

  return (
    <AnimatePresence>
      {isActivated && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            transition: { duration: 0.1 }
          }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Intense Glitch Background */}
          <motion.div
            animate={{
              x: [-20, 20, -10, 10, 0],
              y: [10, -10, 20, -20, 0],
              filter: [
                "hue-rotate(0deg) contrast(200%) invert(0)",
                "hue-rotate(180deg) contrast(400%) invert(1)",
                "hue-rotate(360deg) contrast(200%) invert(0)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 0.05 }}
            className="absolute inset-0 bg-slate-900 opacity-40 mix-blend-screen"
          />

          {/* Secret Message Container */}
          <motion.div
            initial={{ scale: 0.2, rotate: -20, opacity: 0 }}
            animate={{ 
              scale: [0.8, 1.2, 1],
              rotate: [0, -5, 5, -2, 2, 0],
              opacity: 1,
            }}
            transition={{ duration: 0.3, type: "spring" }}
            className="relative z-20 text-center px-6"
          >
            <motion.h1 
              animate={{
                textShadow: [
                  "0 0 20px #ffd700",
                  "0 0 60px #ffd700",
                  "0 0 20px #ffd700"
                ],
                x: [-2, 2, -1, 1, 0]
              }}
              transition={{ repeat: Infinity, duration: 0.1 }}
              className="text-5xl md:text-9xl font-black italic uppercase text-yellow-500 tracking-tighter mb-8 font-industrial drop-shadow-[8px_8px_0px_rgba(0,0,0,1)]"
            >
              SECRET AGENT ACCESSED
            </motion.h1>
            
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="space-y-4"
            >
              <p className="text-sm font-mono font-black uppercase tracking-[1em] text-white/60 mb-2">
                [ DIRECT_LINE_ESTABLISHED ]
              </p>
              <p className="text-4xl md:text-8xl font-mono font-black text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.9)] bg-black/40 px-8 py-4 border-y-4 border-yellow-500/50 italic">
                +91 9818339105
              </p>
            </motion.div>
          </motion.div>

          {/* CRT Scanline Distortion */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.8)_50%)] bg-[length:100%_8px] z-30" />
          
          <motion.div 
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              y: ["0%", "100%", "0%"]
            }}
            transition={{ duration: 0.1, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 z-40 bg-white/5 pointer-events-none h-32"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
