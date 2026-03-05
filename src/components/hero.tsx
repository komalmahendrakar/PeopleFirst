"use client";

import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Magnetic } from "@/components/magnetic";

export function Hero() {
  const slogan = "Code with Empathy.";
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-950">
      {/* Animated Mesh Gradient Background with Parallax */}
      <motion.div style={{ y: orbY }} className="absolute inset-0 z-0">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -45, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-[120px]" 
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div style={{ y: textY, opacity }}>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
            <span className="flex flex-wrap justify-center gap-x-4">
              {slogan.split(" ").map((word, i) => (
                <span key={word + i} className="inline-block overflow-hidden">
                  <motion.span 
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ 
                      duration: 1, 
                      delay: i * 0.2,
                      ease: [0.77, 0, 0.175, 1]
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            We build human-centric digital experiences that prioritize people over pixels. 
            Sophisticated engineering meets soulful design.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Magnetic strength={0.4}>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 h-14 text-lg font-bold group shadow-lg shadow-accent/20">
                <Link href="#start-project">
                  Work with us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </Magnetic>
            
            <Magnetic strength={0.3}>
              <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg border-primary/50 hover:bg-primary/10 backdrop-blur-sm">
                <Link href="#services">Explore Services</Link>
              </Button>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated SVG Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full leading-[0] transform rotate-180 opacity-30 pointer-events-none">
        <svg className="relative block w-[calc(100%+1.3px)] h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path 
            animate={{
              d: [
                "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z",
                "M321.39,40.44c58-10.79,114.16-15.13,172-25.86,82.39-16.72,168.19-25.73,250.45-8.39C823.78,15,906.67,56,985.66,76.83c70.05,18.48,146.53,20.09,214.34-3V0H0V11.35A600.21,600.21,0,0,0,321.39,40.44Z",
                "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            fill="hsl(var(--primary))" 
          />
        </svg>
      </div>
    </section>
  );
}
