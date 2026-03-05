"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MousePointer2 } from "lucide-react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Magnetic } from "@/components/magnetic";

export function Hero() {
  const slogan = "Code with Empathy.";
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax shifts for orbs
  const orb1X = useTransform(smoothX, [0, 1920], [-100, 100]);
  const orb1Y = useTransform(smoothY, [0, 1080], [-100, 100]);
  
  const orb2X = useTransform(smoothX, [0, 1920], [100, -100]);
  const orb2Y = useTransform(smoothY, [0, 1080], [100, -100]);
  
  const orb3X = useTransform(smoothX, [0, 1920], [-50, 50]);
  const orb3Y = useTransform(smoothY, [0, 1080], [50, -50]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-slate-950">
      {/* Grainy Noise Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Kinetic Glow Orbs */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          style={{ x: orb1X, y: orb1Y }}
          animate={{
            backgroundColor: ["rgba(139, 92, 246, 0.2)", "rgba(6, 182, 212, 0.2)", "rgba(139, 92, 246, 0.2)"],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ x: orb2X, y: orb2Y }}
          animate={{
            backgroundColor: ["rgba(6, 182, 212, 0.2)", "rgba(139, 92, 246, 0.2)", "rgba(6, 182, 212, 0.2)"],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[20%] w-[35vw] h-[35vw] rounded-full blur-[100px]" 
        />
        <motion.div 
          style={{ x: orb3X, y: orb3Y }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] right-[10%] w-[25vw] h-[25vw] bg-primary/15 rounded-full blur-[80px]" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 flex flex-wrap justify-center gap-x-4"
        >
          {slogan.split(" ").map((word, i) => (
            <motion.span 
              key={i}
              whileHover={{ scale: 1.05, color: i % 2 === 0 ? "hsl(var(--primary))" : "hsl(var(--accent))" }}
              className="inline-block transition-colors duration-300"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Bespoke engineering meets soulful design. We prioritize human experience through technical excellence.
        </motion.p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-20">
          <Magnetic strength={0.3}>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-10 h-16 text-lg font-bold group shadow-2xl shadow-accent/30 relative overflow-hidden">
              <Link href="#start-project">
                <span className="relative z-10 flex items-center">
                  Work with us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Button>
          </Magnetic>
          
          <Magnetic strength={0.2}>
            <Button variant="outline" size="lg" className="rounded-full px-10 h-16 text-lg border-primary/30 hover:bg-primary/5 backdrop-blur-md transition-all">
              <Link href="#services">Explore Services</Link>
            </Button>
          </Magnetic>
        </div>

        {/* Marquee Trust Bar */}
        <div className="relative w-full max-w-4xl mx-auto overflow-hidden py-4 border-y border-white/5 backdrop-blur-sm">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap gap-12 items-center"
          >
            {[1, 2, 3, 4].map((i) => (
              <React.Fragment key={i}>
                <span className="text-muted-foreground/60 text-sm font-mono flex items-center gap-2">
                  <span className="text-accent">✦</span> Trusted by 20+ Startups
                </span>
                <span className="text-muted-foreground/60 text-sm font-mono flex items-center gap-2">
                  <span className="text-primary">✦</span> 99.9% Uptime Guaranteed
                </span>
                <span className="text-muted-foreground/60 text-sm font-mono flex items-center gap-2">
                  <span className="text-accent">✦</span> Human-Centric Design
                </span>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Kinetic Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-20"
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-accent rounded-full"
          />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground">Scroll</span>
      </motion.div>

      {/* SVG Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full leading-[0] transform rotate-180 opacity-20 pointer-events-none z-10">
        <svg className="relative block w-[calc(100%+1.3px)] h-[120px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path 
            animate={{
              d: [
                "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z",
                "M321.39,40.44c58-10.79,114.16-15.13,172-25.86,82.39-16.72,168.19-25.73,250.45-8.39C823.78,15,906.67,56,985.66,76.83c70.05,18.48,146.53,20.09,214.34-3V0H0V11.35A600.21,600.21,0,0,0,321.39,40.44Z",
                "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              ]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            fill="hsl(var(--primary))" 
          />
        </svg>
      </div>
    </section>
  );
}
