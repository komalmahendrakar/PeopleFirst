
"use client";

import React from "react";
import { Code, Brain, Fingerprint, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

const getServices = (isAnime: boolean) => [
  {
    id: "web-dev",
    serial: "[ SRV-001 ]",
    title: isAnime ? "Digital Architecture" : "Enterprise Web Solutions",
    japanese: "ウェブ開発",
    description: isAnime
      ? "Level Up Your Presence. Bespoke code that shatters limits."
      : "High-performance architectures engineered for global scalability and security.",
    icon: <Code className="h-8 w-8 lg:h-10 lg:w-10" />,
    features: isAnime
      ? ["Next.js & React", "Cyber Engine", "Hyper-Performance"]
      : ["Scalable Cloud Infra", "ISO Compliance", "Real-time Monitoring"],
    color: "bg-cyber-cyan",
    shadow: "shadow-[8px_8px_0px_0px_rgba(0,255,255,1)]",
    hoverGlow: "rgba(0, 255, 255, 0.05)"
  },
  {
    id: "ai-int",
    serial: "[ SRV-002 ]",
    title: isAnime ? "Cyber-Brain Sync" : "AI & Data Automation",
    japanese: "人工知能",
    description: isAnime
      ? "Merging human intuition with machine precision for the next era."
      : "Implementing proprietary AI workflows to optimize internal operational efficiency.",
    icon: <Brain className="h-8 w-8 lg:h-10 lg:w-10" />,
    features: isAnime
      ? ["Generative AI", "Neural Networks", "Neural Workflows"]
      : ["LLM Integration", "Automated Workflows", "Predictive Analytics"],
    color: "bg-cyber-pink",
    shadow: "shadow-[8px_8px_0px_0px_rgba(255,0,255,1)]",
    hoverGlow: "rgba(255, 0, 255, 0.05)"
  },
  {
    id: "ux-audit",
    serial: "[ SRV-003 ]",
    title: isAnime ? "Empathy Vision" : "UX & Strategy Consulting",
    japanese: "設計監査",
    description: isAnime
      ? "We deconstruct friction and rebuild your user journey for impact."
      : "Data-driven UI/UX audits focused on maximizing retention and revenue metrics.",
    icon: <Fingerprint className="h-8 w-8 lg:h-10 lg:w-10" />,
    features: isAnime
      ? ["User Testing", "Friction Removal", "Emotional Mapping"]
      : ["A/B Performance Testing", "Funnel Optimization", "Market Strategy"],
    color: "bg-cyber-yellow",
    shadow: "shadow-[8px_8px_0px_0px_rgba(240,240,0,1)]",
    hoverGlow: "rgba(240, 240, 0, 0.05)"
  }
];

const ServiceCard = ({ service, index, isAnime }: { service: any, index: number, isAnime: boolean }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  // Manga Corner Cut Clip Path
  const clipPath = "polygon(0 0, 85% 0, 100% 15%, 100% 100%, 0 100%)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group h-full"
    >
      {/* 3D Offset Shadow Background */}
      <div
        className={cn(
          "absolute inset-0 transition-transform duration-200",
          isHovered ? "translate-x-3 translate-y-3" : "translate-x-2 translate-y-2",
          service.color,
          !isAnime && "hidden"
        )}
        style={{ clipPath }}
      />

      {/* Main Card Chassis */}
      <Card
        className={cn(
          "relative h-full lg:aspect-[4/5] lg:max-h-[500px] flex flex-col transition-all duration-300 overflow-hidden rounded-none border-4 border-black z-10",
          isAnime ? "bg-white" : "bg-white border text-slate-900 border-primary/20 hover:border-primary/40 hover:bg-slate-50 rounded-xl shadow-md hover:shadow-xl"
        )}
        style={{
          clipPath: isAnime ? clipPath : undefined,
          backgroundColor: isHovered && isAnime ? service.hoverGlow : undefined
        }}
      >
        {/* Manga Halftone Overlay */}
        {isAnime && (
          <div
            className={cn(
              "absolute inset-0 pointer-events-none transition-opacity duration-300",
              isHovered ? "opacity-10" : "opacity-0"
            )}
            style={{
              backgroundImage: 'radial-gradient(black 1px, transparent 0)',
              backgroundSize: '8px 8px'
            }}
          />
        )}

        {/* Laser Scan Line */}
        {isAnime && (
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-cyber-cyan/30 z-20 pointer-events-none"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Japanese Side Label */}
        {isAnime && (
          <div className="absolute -left-1 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] text-black font-black text-[10px] uppercase tracking-[0.4em] opacity-30 select-none">
            {service.japanese}
          </div>
        )}

        <div className="flex-1 flex flex-col justify-between p-6 lg:p-8 relative z-30">
          <CardHeader className="p-0 space-y-4">
            <div className="flex justify-between items-start">
              {/* Glitch Icon */}
              <motion.div
                animate={isHovered && isAnime ? {
                  x: [-1, 1, -1],
                  filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"]
                } : {}}
                transition={{ repeat: Infinity, duration: 0.1 }}
                className={cn(
                  "p-2 lg:p-3 transition-colors",
                  isAnime ? "bg-black text-white border-2 border-black" : "bg-primary/10 text-primary rounded-lg"
                )}
              >
                {service.icon}
              </motion.div>

              {/* Serial HUD Label */}
              <span className={cn(
                "text-[8px] font-mono font-black uppercase",
                isAnime ? "text-cyber-pink bg-black px-2 py-0.5" : "text-primary opacity-60 font-serif font-bold"
              )}>
                {service.serial}
              </span>
            </div>

            <div className="space-y-1">
              <CardTitle className={cn(
                "text-lg lg:text-xl font-black leading-none",
                isAnime ? "italic tracking-tighter uppercase text-black" : "not-italic font-serif tracking-tight text-slate-900 font-bold"
              )}>
                {service.title}
              </CardTitle>
              <span className={cn(
                "font-black text-[10px] uppercase block",
                isAnime ? "text-cyber-pink" : "text-primary font-serif font-bold tracking-widest"
              )}>
                {service.japanese}
              </span>
            </div>

            <CardDescription className={cn(
              "text-[clamp(0.75rem,1.5vw,1rem)] leading-tight font-bold",
              isAnime ? "text-black uppercase italic border-l-4 border-black pl-3" : "text-slate-600 not-italic font-serif normal-case"
            )}>
              {service.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="p-0 pt-6">
            <ul className="space-y-2">
              {service.features.map((feature: string, fIndex: number) => (
                <li key={fIndex} className={cn(
                  "flex items-center gap-2 text-xs font-black uppercase",
                  isAnime ? "italic text-black" : "not-italic font-serif font-bold text-slate-700"
                )}>
                  {isAnime ? <Zap className="h-3 w-3 fill-cyber-cyan text-black" /> : <Code className="h-3 w-3 text-primary" />}
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
};

export function Services() {
  const { isAnime } = useReality();
  const services = getServices(isAnime);

  return (
    <section id="services" className={cn(
      "py-16 lg:py-24 relative overflow-hidden",
      isAnime ? "bg-background halftone-bg" : "bg-slate-50"
    )}>
      {/* Background Anime Speed Lines Overlay (Vertical) */}
      {isAnime && (
        <div className="absolute inset-0 pointer-events-none opacity-5 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.05)_50%,transparent_100%)] bg-[length:4px_100%]" />
        </div>
      )}

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-4"
          >
            <span className={cn(
              "px-3 py-0.5 text-[10px] lg:text-xs font-black uppercase",
              isAnime ? "bg-cyber-cyan text-black border-2 border-black shadow-manga" : "bg-primary/10 text-primary border border-primary/20 rounded-full font-serif font-bold"
            )}>
              {isAnime ? "System // 能力" : "OUR CAPABILITIES"}
            </span>
            <div className={cn(
              "h-0.5 flex-1",
              isAnime ? "bg-cyber-cyan border-y-2 border-black" : "bg-primary/20"
            )} />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={cn(
              "text-[clamp(1.75rem,4vw,3.25rem)] font-black tracking-tighter mb-4 leading-none uppercase",
              isAnime ? "text-white italic" : "text-slate-900 font-serif font-bold not-italic"
            )}
          >
            {isAnime ? (
              <>The <span className="text-cyber-cyan cyber-text-glow">Arsenal</span></>
            ) : (
              <>Strategic <span className="text-primary">Solutions</span></>
            )}
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} isAnime={isAnime} />
          ))}
        </div>
      </div>
    </section>
  );
}
