"use client";

import React from "react";
import { Code, Brain, Fingerprint, Sparkles, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    id: "web-dev",
    title: "Digital Architecture",
    japanese: "ウェブ開発",
    description: "Level Up Your Presence. ⚡ Bespoke code that shatters performance limits.",
    icon: <Code className="h-12 w-12 lg:h-16 lg:w-16" />,
    features: ["Next.js & React", "Cyber Engine", "Hyper-Performance"],
    color: "bg-cyber-cyan"
  },
  {
    id: "ai-int",
    title: "Cyber-Brain Sync",
    japanese: "AI 統合",
    description: "Merging human intuition with machine precision for the next era. 🧠",
    icon: <Brain className="h-12 w-12 lg:h-16 lg:w-16" />,
    features: ["Generative AI", "Neural Networks", "Neural Workflows"],
    color: "bg-cyber-pink"
  },
  {
    id: "ux-audit",
    title: "Empathy Vision",
    japanese: "UX 監査",
    description: "We deconstruct friction and rebuild your user journey for maximum impact. 👁️",
    icon: <Fingerprint className="h-12 w-12 lg:h-16 lg:w-16" />,
    features: ["User Testing", "Friction Removal", "Emotional Mapping"],
    color: "bg-cyber-yellow"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background relative overflow-hidden halftone-bg">
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="bg-cyber-cyan text-black px-3 lg:px-4 py-1 text-xs lg:text-sm font-black uppercase border-2 border-black shadow-manga">
              System // 能力
            </span>
            <div className="h-1 flex-1 bg-cyber-cyan border-y-2 border-black" />
          </motion.div>
          
          <motion.h3 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-[clamp(2.5rem,7vw,5.5rem)] font-black tracking-tighter mb-8 leading-none text-white uppercase italic"
          >
            The <span className="text-cyber-cyan cyber-text-glow">Arsenal</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg lg:text-xl text-white leading-tight font-bold max-w-3xl uppercase"
          >
            Specialized technical solutions that prioritize human interaction. <br />
            Every line of code is a strategic strike.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", damping: 12 }}
              className="h-full"
            >
              <Card className={`h-full manga-card ${service.color} text-black p-1.5 lg:p-2`}>
                <div className="bg-white border-4 border-black p-6 lg:p-8 h-full">
                  <CardHeader className="p-0 mb-6 lg:mb-8">
                    <div className="flex justify-between items-start mb-4 lg:mb-6">
                      <motion.div 
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="bg-black text-white p-3 lg:p-4 border-4 border-black"
                      >
                        {service.icon}
                      </motion.div>
                      <span className="text-[8px] lg:text-[10px] font-black uppercase border-2 border-black px-2 py-1 rotate-90 origin-right">
                        Ref: 00{index + 1}
                      </span>
                    </div>
                    <CardTitle className="text-2xl lg:text-3xl mb-1 font-black tracking-tighter uppercase italic leading-none">
                      {service.title}
                    </CardTitle>
                    <span className="text-cyber-pink font-black text-xs lg:text-sm block mb-3 lg:mb-4 cyber-text-glow">
                      {service.japanese}
                    </span>
                    <CardDescription className="text-base lg:text-lg text-black leading-tight font-bold uppercase italic border-l-4 border-black pl-4">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ul className="space-y-3 lg:space-y-4">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-3 text-xs lg:text-sm font-black uppercase italic">
                          <Zap className="h-4 w-4 fill-cyber-cyan" />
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
