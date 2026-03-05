
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";
import { Magnetic } from "@/components/magnetic";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const [showSpeedLines, setShowSpeedLines] = useState(false);
  
  const mouseX = useSpring(0, { damping: 30, stiffness: 200 });
  const mouseY = useSpring(0, { damping: 30, stiffness: 200 });

  const jinwooImg = PlaceHolderImages.find(img => img.id === 'anime-jinwoo');
  const luffyImg = PlaceHolderImages.find(img => img.id === 'anime-luffy');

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

  // Parallax: Character moves opposite to mouse
  const charX = useTransform(mouseX, [0, 1920], [20, -20]);
  const charY = useTransform(mouseY, [0, 1080], [10, -10]);
  
  // Gaze: Rotate toward center based on mouse X
  // Jinwoo is on the right, so if mouse is at 0 (left), he rotates right.
  const jinwooRotate = useTransform(mouseX, [0, 1920], [8, -8]);
  // Luffy is near center-left, he rotates slightly too
  const luffyRotate = useTransform(mouseX, [0, 1920], [10, -10]);

  // Scroll effects
  const jinwooOpacity = useTransform(scrollY, [0, 500], [0.8, 0]);
  const luffyImpactScale = useTransform(scrollY, [0, 100, 300], [1, 1.3, 1]);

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
        
        {/* Jinwoo: Shadow Monarch Render */}
        <motion.div 
          style={{ 
            x: charX, 
            y: charY, 
            rotateY: jinwooRotate,
            opacity: jinwooOpacity
          }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 bottom-0 w-[50vw] h-[95vh] z-10 pointer-events-none hidden lg:block"
        >
          {jinwooImg && (
            <div className="relative w-full h-full">
               <Image 
                src={jinwooImg.imageUrl} 
                alt={jinwooImg.description}
                fill
                className="object-contain object-bottom filter drop-shadow-[0_0_30px_rgba(139,92,246,0.6)]"
                data-ai-hint={jinwooImg.imageHint}
              />
              {/* Floating Japanese Label near Jinwoo */}
              <motion.div 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/3 left-10 bg-black/80 border-2 border-cyber-pink text-cyber-pink px-2 py-4 flex flex-col items-center gap-1 shadow-[0_0_15px_rgba(255,0,255,0.4)]"
              >
                <span className="text-[10px] font-black [writing-mode:vertical-rl]">影の君主</span>
              </motion.div>
            </div>
          )}
        </motion.div>

        {/* Luffy: Sun God Icon near CTA */}
        <motion.div
          style={{ 
            rotateY: luffyRotate,
            scale: luffyImpactScale
          }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[15%] bottom-[25%] w-32 h-32 z-30 pointer-events-none hidden md:block"
        >
          {luffyImg && (
            <div className="relative w-full h-full">
              <Image 
                src={luffyImg.imageUrl} 
                alt={luffyImg.description}
                fill
                className="object-contain animate-pulse filter drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                data-ai-hint={luffyImg.imageHint}
              />
               <div className="absolute -top-4 -left-4 bg-cyber-yellow text-black text-[8px] font-black px-1 border border-black rotate-[-12deg] uppercase">
                解放のドラム
              </div>
            </div>
          )}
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

        {/* Japanese Accent Label near buttons */}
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

        {/* Cyber Marquee */}
        <div className="relative w-full overflow-hidden py-10 bg-black border-y-4 border-cyber-cyan z-20">
          <div className="flex whitespace-nowrap animate-marquee items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-16 px-8">
                <div className="flex items-center gap-6">
                  <span className="text-cyber-cyan text-3xl font-black italic uppercase tracking-tighter cyber-text-glow">
                    TRUSTED BY 20+ STARTUPS
                  </span>
                  <span className="text-cyber-pink text-4xl animate-pulse">✦</span>
                </div>
                
                <div className="flex items-center gap-6">
                  <span className="text-white text-3xl font-black italic uppercase tracking-tighter">
                    99.9% UPTIME GUARANTEED
                  </span>
                  <span className="text-cyber-cyan text-4xl animate-pulse">✦</span>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-cyber-pink text-3xl font-black italic uppercase tracking-tighter pink-text-glow">
                    EMPATHY VISION ACTIVE
                  </span>
                  <span className="text-white text-4xl animate-pulse">✦</span>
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
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
