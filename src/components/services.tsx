"use client";

import React from "react";
import { Code, Brain, Fingerprint, Zap, TrendingUp, Database, ShieldCheck } from "lucide-react";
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
      ? "Level Up Your Presence. Bespoke code that shatters limits."
      : "High-performance architectures engineered for global scalability and security.",
    icon: isAnime ? <Code className="h-8 w-8 lg:h-10 lg:w-10" /> : <Database className="h-8 w-8 lg:h-10 lg:w-10" />,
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
      ? "Merging human intuition with machine precision for the next era."
      : "Implementing proprietary AI workflows to optimize internal operational efficiency.",
    icon: isAnime ? <Brain className="h-8 w-8 lg:h-10 lg:w-10" /> : <Brain className="h-8 w-8 lg:h-10 lg:w-10" />,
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
      ? "We deconstruct friction and rebuild your user journey for impact."
      : "Data-driven UI/UX audits focused on maximizing retention and revenue metrics.",
    icon: isAnime ? <Fingerprint className="h-8 w-8 lg:h-10 lg:w-10" /> : <TrendingUp className="h-8 w-8 lg:h-10 lg:w-10" />,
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
      "py-16 lg:py-24 relative overflow-hidden",
      isAnime ? "bg-background halftone-bg" : "bg-slate-900"
    )}>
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
              isAnime ? "bg-cyber-cyan text-black border-2 border-black shadow-manga" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full"
            )}>
              {isAnime ? "System // 能力" : "OUR CAPABILITIES"}
            </span>
            <div className={cn(
              "h-0.5 flex-1",
              isAnime ? "bg-cyber-cyan border-y-2 border-black" : "bg-emerald-500/10"
            )} />
          </motion.div>
          
          <motion.h3 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={cn(
              "text-[clamp(2rem,5vw,4rem)] font-black tracking-tighter mb-4 leading-none uppercase",
              isAnime ? "text-white italic" : "text-white font-sans not-italic"
            )}
          >
            {isAnime ? (
              <>The <span className="text-cyber-cyan cyber-text-glow">Arsenal</span></>
            ) : (
              <>Strategic <span className="text-emerald-500">Solutions</span></>
            )}
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="h-full"
            >
              <Card className={cn(
                "h-full lg:aspect-[4/5] lg:max-h-[500px] flex flex-col transition-all duration-300 overflow-hidden",
                isAnime ? `manga-card ${service.color} p-1` : "bg-slate-800/50 border-emerald-500/10 hover:border-emerald-500/30 hover:bg-slate-800 rounded-xl"
              )}>
                <div className={cn(
                  "flex-1 flex flex-col justify-between p-6 lg:p-8",
                  isAnime ? "bg-white border-2 border-black" : ""
                )}>
                  <CardHeader className="p-0 space-y-4">
                    <div className="flex justify-between items-start">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: isAnime ? 15 : 0 }}
                        className={cn(
                          "p-2.5 lg:p-3",
                          isAnime ? "bg-black text-white border-2 border-black" : "bg-emerald-500/10 text-emerald-400 rounded-lg"
                        )}
                      >
                        {service.icon}
                      </motion.div>
                      <span className={cn(
                        "text-[8px] font-black uppercase opacity-50",
                        isAnime && "text-black"
                      )}>
                        {isAnime ? `Ref: 0${index + 1}` : `AREA 0${index + 1}`}
                      </span>
                    </div>
                    
                    <div className="space-y-1">
                      <CardTitle className={cn(
                        "text-xl lg:text-2xl font-black leading-none",
                        isAnime ? "italic tracking-tighter uppercase" : "not-italic font-sans tracking-tight"
                      )}>
                        {service.title}
                      </CardTitle>
                      <span className={cn(
                        "font-black text-[10px] uppercase block",
                        isAnime ? "text-cyber-pink" : "text-emerald-500 font-sans tracking-widest"
                      )}>
                        {service.japanese}
                      </span>
                    </div>

                    <CardDescription className={cn(
                      "text-[clamp(0.875rem,2vw,1.125rem)] leading-tight font-bold",
                      isAnime ? "text-black uppercase italic border-l-4 border-black pl-3" : "text-slate-400 not-italic font-sans normal-case font-medium"
                    )}>
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 pt-6">
                    <ul className="space-y-2">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className={cn(
                          "flex items-center gap-2 text-xs font-black uppercase",
                          isAnime ? "italic" : "not-italic font-sans font-medium text-slate-300"
                        )}>
                          {isAnime ? <Zap className="h-3 w-3 fill-cyber-cyan" /> : <ShieldCheck className="h-3 w-3 text-emerald-500" />}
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