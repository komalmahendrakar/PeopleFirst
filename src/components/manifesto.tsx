"use client";

import React, { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * Manifesto Component
 * Both anime + professional use true scroll-linked character reveal.
 * - Scroll down → chars type in with original colors
 * - Stop → pauses
 * - Scroll up → chars go back to ghosted
 */
export function Manifesto() {
  const { isAnime } = useReality();
  const containerRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => { setMounted(true); }, []);

  // ── Sentences ──
  const animeSentences = [
    "Design is not just what it looks like and feels like.",
    "Design is how it works...",
    "...and who it works for.",
  ];

  const corpSentences = [
    "Excellence in Engineering is the standard.",
    "Data-Driven Architecture is the catalyst...",
    "...and User ROI is the definitive metric.",
    "— Strategic Operations Division",
  ];

  const activeSentences = isAnime ? animeSentences : corpSentences;
  const totalChars = activeSentences.reduce((acc, s) => acc + s.length, 0);

  // ── Shared scroll-linked reveal (both modes) ──
  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowH = window.innerHeight;
      const midScreen = windowH / 2;

      // Start ONLY when section top hits the middle of the screen
      // Finish when section top reaches the top of the screen
      const start = midScreen;
      const end = -rect.height * 0.5;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setRevealedCount(Math.floor(progress * totalChars));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [totalChars]);

  // Reset revealedCount when mode switches
  useEffect(() => { setRevealedCount(0); }, [isAnime]);

  // Get flat global char index across all sentences
  const getGlobalIndex = (sentenceIdx: number, charIdx: number) => {
    let count = 0;
    for (let i = 0; i < sentenceIdx; i++) count += activeSentences[i].length;
    return count + charIdx;
  };

  // Color helpers
  const getRevealedColor = (sIdx: number) => {
    if (!isAnime) return "rgba(255,255,255,1)";
    // Anime: first sentence white, rest cyan glow
    return sIdx === 0
      ? "rgba(255,255,255,1)"
      : "rgba(0,255,255,1)";
  };

  const getGhostedColor = () =>
    isAnime
      ? "rgba(255,255,255,0.12)"       // dark ghost on black bg
      : "rgba(186,230,253,0.28)";       // pale sky-blue ghost on blue bg

  return (
    <section
      ref={containerRef}
      className={cn(
        "py-32 lg:py-64 relative overflow-hidden flex items-center justify-center min-h-[100vh] lg:min-h-[140vh]",
        isAnime ? "bg-black" : "bg-blue-700"
      )}
    >
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] opacity-50",
          isAnime
            ? "bg-[radial-gradient(circle,rgba(0,255,255,0.06)_0%,transparent_70%)]"
            : "bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,transparent_70%)]"
        )} />
      </div>

      {/* Anime Speed Lines */}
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
                  x2={(500 + Math.cos((i * 15 * Math.PI) / 180) * 800).toFixed(2)}
                  y2={(500 + Math.sin((i * 15 * Math.PI) / 180) * 800).toFixed(2)}
                  stroke="white" strokeWidth="1" strokeDasharray="5,15"
                />
              ))}
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container max-w-4xl mx-auto px-6 relative z-10">

        {/* Side label */}
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 hidden xl:block">
          <span className={cn(
            "text-[8px] font-black uppercase tracking-[0.6em] whitespace-nowrap",
            isAnime ? "text-cyber-cyan cyber-text-glow" : "text-blue-200 opacity-60 font-serif"
          )}>
            {isAnime ? "OUR PHILOSOPHY // 哲学" : "STRATEGIC VISION"}
          </span>
        </div>

        {/* Opening quote */}
        <div className={cn(
          "absolute -top-6 lg:-top-12 left-1/2 -translate-x-[150px] lg:-translate-x-[200px] opacity-10 lg:opacity-20",
          isAnime ? "text-cyber-pink" : "text-blue-200"
        )}>
          <Quote className="h-32 w-32 lg:h-48 lg:w-48 rotate-180" />
        </div>

        {/* ── ANIME MODE: scroll-linked, original anime colors ── */}
        {isAnime && (
          <div className="text-center space-y-8 lg:space-y-12 max-w-2xl mx-auto">
            {animeSentences.map((sentence, sIdx) => (
              <div key={sIdx} className="relative">
                <h2 className="text-[clamp(1.5rem,3.5vw,2.75rem)] font-black italic tracking-tighter uppercase font-playfair drop-shadow-[0_0_15px_rgba(0,255,255,0.4)] leading-tight lg:leading-tight">
                  {sentence.split("").map((char, cIdx) => {
                    const isRevealed = getGlobalIndex(sIdx, cIdx) < revealedCount;
                    return (
                      <span
                        key={cIdx}
                        style={{
                          color: isRevealed ? getRevealedColor(sIdx) : getGhostedColor(),
                          transition: "color 0.06s linear",
                        }}
                      >
                        {char}
                      </span>
                    );
                  })}
                </h2>
              </div>
            ))}
          </div>
        )}

        {/* ── PROFESSIONAL MODE: centered cinematic uniform layout ── */}
        {!isAnime && (
          <div className="w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-8 lg:gap-12">

            {/* Lines 1–3 */}
            {corpSentences.slice(0, 3).map((sentence, sIdx) => (
              <h2
                key={sIdx}
                className="font-playfair font-bold tracking-tight leading-[1.2] text-[clamp(2.2rem,5.5vw,4.5rem)] w-full"
              >
                {sentence.split("").map((char, cIdx) => {
                  const isRevealed = getGlobalIndex(sIdx, cIdx) < revealedCount;
                  return (
                    <span
                      key={cIdx}
                      style={{
                        color: isRevealed ? "rgba(255,255,255,1)" : getGhostedColor(),
                        transition: "color 0.06s linear",
                      }}
                    >
                      {char}
                    </span>
                  );
                })}
              </h2>
            ))}

            {/* Thin divider */}
            <div
              className="w-24 h-px"
              style={{
                background: revealedCount > corpSentences.slice(0, 2).reduce((a, s) => a + s.length, 0)
                  ? "rgba(255,255,255,0.4)"
                  : "rgba(186,230,253,0.1)",
                transition: "background 0.5s linear",
              }}
            />

            {/* Line 4: attribution */}
            <p className="font-caveat text-[clamp(1.1rem,2.2vw,1.8rem)] tracking-[0.3em] uppercase">
              {corpSentences[3].split("").map((char, cIdx) => {
                const isRevealed = getGlobalIndex(3, cIdx) < revealedCount;
                return (
                  <span
                    key={cIdx}
                    style={{
                      color: isRevealed ? "rgba(255,255,255,0.9)" : getGhostedColor(),
                      transition: "color 0.06s linear",
                    }}
                  >
                    {char}
                  </span>
                );
              })}
            </p>

          </div>
        )}

        {/* Closing quote */}
        <div className={cn(
          "absolute -bottom-6 lg:-bottom-12 left-1/2 translate-x-[100px] lg:translate-x-[150px] opacity-10 lg:opacity-20",
          isAnime ? "text-cyber-pink" : "text-blue-200"
        )}>
          <Quote className="h-32 w-32 lg:h-48 lg:w-48" />
        </div>

      </div>
    </section>
  );
}