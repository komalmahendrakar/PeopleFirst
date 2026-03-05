"use client";

import React from "react";
import { Code, Brain, Fingerprint, Sparkles, Zap, TrendingUp, ShieldCheck, Database } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

const getServices = (isAnime: boolean) => [
  {
    id: "web-dev",
    title: isAnime ? "Digital Architecture" : "Enterprise Web Solutions",
    japanese: isAnime ? "ウェブ開発" : "Digital Transformation",
    description: isAnime 
      ? "Level Up Your Presence. ⚡ Bespoke code that shatters performance limits."
      : "High-performance architectures engineered for global scalability and security.",
    icon: isAnime ? <Code className="h-12 w-12 lg:h-16 lg:w-16" /> : <Database className="h-12 w-12 lg:h-16 lg:w-16" />,
    features: isAnime 
      ? ["Next.js & React", "Cyber Engine", "Hyper-Performance"]
      : ["Scalable Cloud Infra", "ISO Compliance", "Real-time Monitoring"],
    color: isAnime ? "bg-cyber-cyan" : "bg-emerald-950/20"
  },
  {
    id: "ai-int",
    title: isAnime ? "Cyber-Brain Sync" : "AI & Data Automation",
    japanese: isAnime ? "AI 統合" : "Machine Intelligence",
    description: isAnime 
      ? "Merging human intuition with machine precision for the next era. 🧠"
      : "Implementing proprietary AI workflows to optimize internal operational efficiency.",
    icon: isAnime ? <Brain className="h-12 w-12 lg:h-16 lg:w-16" /> : <Brain className="h-12 w-12 lg:h-16 lg:w-16" />,
    features: isAnime 
      ? ["Generative AI", "Neural Networks", "Neural Workflows"]
      : ["LLM Integration", "Automated Workflows", "Predictive Analytics"],
    color: isAnime ? "bg-cyber-pink" : "bg-emerald-950/20"
  },
  {
    id: "ux-audit",
    title: isAnime ? "Empathy Vision" : "UX & Strategy Consulting",
    japanese: isAnime ? "UX 監査" : "User Conversion Optimization",
    description: isAnime 
      ? "We deconstruct friction and rebuild your user journey for maximum impact. 👁️"
      : "Data-driven UI/UX audits focused on maximizing retention and revenue metrics.",
    icon: isAnime ? <Fingerprint className="h-12 w-12 lg:h-16 lg:w-16" /> : <TrendingUp className="h-12 w-12 lg:h-16 lg:w-16" />,
    features: isAnime 
      ? ["User Testing", "Friction Removal", "Emotional Mapping"]
      : ["A/B Performance Testing", "Funnel Optimization", "Market Strategy"],
    color: isAnime ? "bg-cyber-yellow" : "bg-emerald-950/20"
  }
];

export function Services() {
  const { isAnime } = useReality();
  const services = getServices(isAnime);

  return (
    <section id="services" className={cn(
      "py-20 lg:py-32 relative overflow-hidden",
      isAnime ? "bg-background halftone-bg" : "bg-slate-900"
    )}>
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <span className={cn(
              "px-3 lg:px-4 py-1 text-xs lg:text-sm font-black uppercase",
              isAnime ? "bg-cyber-cyan text-black border-2 border-black shadow-manga" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full"
            )}>
              {isAnime ? "System // 能力" : "OUR CAPABILITIES"}
            </span>
            <div className={cn(
              "h-1 flex-1",
              isAnime ? "bg-cyber-cyan border-y-2 border-black" : "bg-emerald-500/10"
            )} />
          </motion.div>
          
          <motion.h3 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={cn(
              "text-[clamp(2.5rem,7vw,5.5rem)] font-black tracking-tighter mb-8 leading-none uppercase",
              isAnime ? "text-white italic" : "text-white font-sans not-italic"
            )}
          >
            {isAnime ? (
              <>The <span className="text-cyber-cyan cyber-text-glow">Arsenal</span></>
            ) : (
              <>Strategic <span className="text-emerald-500">Solutions</span></>
            )}
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={cn(
              "text-lg lg:text-xl leading-tight font-bold max-w-3xl uppercase",
              isAnime ? "text-white" : "text-slate-400 font-sans not-italic normal-case font-medium"
            )}
          >
            {isAnime ? (
              <>Specialized technical solutions that prioritize human interaction. <br /> Every line of code is a strategic strike.</>
            ) : (
              <>We provide enterprise-grade digital services designed to accelerate ROI and operational efficiency through technical excellence.</>
            )}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50, rotate: isAnime ? -2 : 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", damping: 12 }}
              className="h-full"
            >
              <Card className={cn(
                "h-full transition-all duration-300",
                isAnime ? `manga-card ${service.color} p-1.5 lg:p-2` : "bg-slate-800/50 border-emerald-500/10 hover:border-emerald-500/30 hover:bg-slate-800 rounded-2xl"
              )}>
                <div className={cn(
                  "h-full p-6 lg:p-8",
                  isAnime ? "bg-white border-4 border-black" : "flex flex-col"
                )}>
                  <CardHeader className="p-0 mb-6 lg:mb-8">
                    <div className="flex justify-between items-start mb-4 lg:mb-6">
                      <motion.div 
                        whileHover={{ scale: 1.2, rotate: isAnime ? 360 : 0 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className={cn(
                          "p-3 lg:p-4",
                          isAnime ? "bg-black text-white border-4 border-black" : "bg-emerald-500/10 text-emerald-400 rounded-xl"
                        )}
                      >
                        {service.icon}
                      </motion.div>
                      <span className={cn(
                        "text-[8px] lg:text-[10px] font-black uppercase",
                        isAnime ? "border-2 border-black px-2 py-1 rotate-90 origin-right" : "text-emerald-500/50"
                      )}>
                        {isAnime ? `Ref: 00${index + 1}` : `SOLUTION AREA 0${index + 1}`}
                      </span>
                    </div>
                    <CardTitle className={cn(
                      "text-2xl lg:text-3xl mb-1 font-black leading-none",
                      isAnime ? "italic tracking-tighter uppercase" : "not-italic font-sans tracking-tight"
                    )}>
                      {service.title}
                    </CardTitle>
                    <span className={cn(
                      "font-black text-xs lg:text-sm block mb-3 lg:mb-4",
                      isAnime ? "text-cyber-pink cyber-text-glow" : "text-emerald-500 font-sans tracking-widest"
                    )}>
                      {service.japanese}
                    </span>
                    <CardDescription className={cn(
                      "text-base lg:text-lg leading-tight font-bold",
                      isAnime ? "text-black uppercase italic border-l-4 border-black pl-4" : "text-slate-400 not-italic font-sans normal-case font-medium"
                    )}>
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 mt-auto">
                    <ul className="space-y-3 lg:space-y-4">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className={cn(
                          "flex items-center gap-3 text-xs lg:text-sm font-black uppercase",
                          isAnime ? "italic" : "not-italic font-sans font-medium text-slate-300"
                        )}>
                          {isAnime ? <Zap className="h-4 w-4 fill-cyber-cyan" /> : <ShieldCheck className="h-4 w-4 text-emerald-500" />}
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}