"use client";

import React, { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";
import { Magnetic } from "@/components/magnetic";

export function Hero() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const [showSpeedLines, setShowSpeedLines] = useState(false);
  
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

  const mascotX = useTransform(mouseX, [0, 1920], [-20, 20]);
  const mascotY = useTransform(mouseY, [0, 1080], [-20, 20]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-background halftone-bg">
      {/* Speed Lines Overlay */}
      <div className={`speed-lines ${showSpeedLines ? 'opacity-100' : 'opacity-0'}`} />

      {/* Cyber Orbs */}
      <div className="absolute inset-0 z-0 opacity-20">
        <motion.div 
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-[20%] w-[30vw] h-[30vw] bg-cyber-cyan rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] right-[20%] w-[25vw] h-[25vw] bg-cyber-pink rounded-full blur-[100px]" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        {/* Anime Mascot / Avatar */}
        <motion.div 
          style={{ x: mascotX, y: mascotY }}
          className="absolute -top-32 right-10 w-48 h-48 hidden lg:block"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect x="50" y="50" width="100" height="100" fill="white" stroke="black" strokeWidth="6" />
            <circle cx="85" cy="100" r="10" fill="black" />
            <circle cx="115" cy="100" r="10" fill="black" />
            <motion.rect 
              animate={{ scaleY: [1, 0.1, 1] }} 
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 2 }}
              x="80" y="95" width="10" height="10" fill="white" 
            />
            <motion.rect 
              animate={{ scaleY: [1, 0.1, 1] }} 
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 2 }}
              x="110" y="95" width="10" height="10" fill="white" 
            />
            <path d="M90 130 Q100 140 110 130" stroke="black" strokeWidth="4" fill="transparent" />
          </svg>
          <div className="absolute -top-4 -right-4 bg-cyber-yellow text-black text-[10px] font-black px-2 py-1 border-2 border-black uppercase">
            System: Active
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", damping: 12 }}
          className="inline-block"
        >
          <span className="text-cyber-cyan text-sm font-black tracking-[0.4em] uppercase mb-4 block cyber-text-glow">
            ピープルファースト // PEOPLEFIRST
          </span>
          <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter mb-8 text-white uppercase relative">
            Code with <br />
            <span className="text-cyber-pink pink-text-glow">Empathy.</span>
            <div className="absolute -right-4 -top-4 text-cyber-yellow rotate-12">
              <Zap size={64} fill="currentColor" />
            </div>
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl md:text-2xl text-white font-medium max-w-2xl mx-auto mb-12 leading-tight uppercase italic"
        >
          Bespoke engineering meets soulful design. <br />
          We prioritize human experience through technical excellence.
        </motion.p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-12 mb-24">
          <Magnetic strength={0.4} radius={80}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button asChild size="lg" className="bg-cyber-cyan text-black border-4 border-black shadow-manga hover:shadow-manga-hover rounded-none px-12 h-20 text-xl font-black uppercase group">
                <Link href="#start-project">
                  <span className="flex items-center">
                    Level Up
                    <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
                  </span>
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

        {/* Cyber Marquee */}
        <div className="relative w-full overflow-hidden py-10 bg-black border-y-4 border-cyber-cyan">
          <div className="flex whitespace-nowrap animate-marquee items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-16 px-8">
                <div className="flex items-center gap-6">
                  <span className="text-cyber-cyan text-3xl font-black italic uppercase tracking-tighter">
                    TRUSTED BY 20+ STARTUPS
                  </span>
                  <span className="text-cyber-pink text-4xl">✦</span>
                </div>
                
                <div className="flex items-center gap-6">
                  <span className="text-white text-3xl font-black italic uppercase tracking-tighter">
                    99.9% UPTIME GUARANTEED
                  </span>
                  <span className="text-cyber-cyan text-4xl">✦</span>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-cyber-pink text-3xl font-black italic uppercase tracking-tighter">
                    EMPATHY VISION ACTIVE
                  </span>
                  <span className="text-white text-4xl">✦</span>
                </div>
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
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
