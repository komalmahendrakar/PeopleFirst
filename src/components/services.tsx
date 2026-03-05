"use client";

import React from "react";
import { Code, Brain, Fingerprint, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Scalable Digital Foundations. We don't just build sites; we build high-performance assets that convert visitors into loyal users.",
    icon: <Code className="h-16 w-16 text-accent" />,
    features: ["Next.js & React", "E-commerce", "Custom CMS"],
    color: "bg-accent/10"
  },
  {
    id: "ai-int",
    title: "AI Integration",
    description: "Human-Centric Intelligence. We bridge the gap between complex LLMs and intuitive user experiences to automate your growth.",
    icon: <Brain className="h-16 w-16 text-primary" />,
    features: ["Generative AI", "Data Analysis", "Automated Workflows"],
    color: "bg-primary/10"
  },
  {
    id: "ux-audit",
    title: "UX Audit",
    description: "Psychology-Driven Design. We use data and empathy to identify friction points, increasing your retention by up to 40%.",
    icon: <Fingerprint className="h-16 w-16 text-accent" />,
    features: ["User Testing", "Heuristic Analysis", "Accessibility Reviews"],
    color: "bg-accent/10"
  }
];

export function Services() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 100 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15
      }
    }
  };

  return (
    <section id="services" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-24">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-6"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-none text-slate-100"
          >
            Service Offerings
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl"
          >
            We provide specialized technical solutions that put human interaction first, ensuring every line of code serves a meaningful purpose.
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={item} className="h-full">
              <Card className="h-full bg-white/5 backdrop-blur-2xl border-white/10 hover:border-accent/50 transition-all duration-500 overflow-hidden shadow-2xl group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
                
                <CardHeader className="relative z-10 pt-12 pb-8">
                  <motion.div 
                    whileHover={{ 
                      scale: 1.1,
                      filter: "drop-shadow(0 0 20px rgba(6, 182, 212, 0.6))"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    className={`w-24 h-24 rounded-[2rem] ${service.color} flex items-center justify-center mb-10 group-hover:scale-105 transition-transform duration-500 border border-white/5 shadow-inner`}
                  >
                    {service.icon}
                  </motion.div>
                  <CardTitle className="text-3xl mb-6 font-bold tracking-tight text-slate-100">{service.title}</CardTitle>
                  <CardDescription className="text-xl text-slate-200 leading-relaxed font-medium">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10 pb-12">
                  <ul className="space-y-4">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-4 text-sm text-primary-foreground/80 font-semibold uppercase tracking-wider">
                        <div className="bg-primary/30 p-1.5 rounded-full border border-primary/20">
                          <Sparkles className="h-4 w-4 text-accent" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                {/* Dynamic hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                  <div className="absolute -inset-2 bg-gradient-to-r from-accent/10 via-transparent to-primary/10 blur-3xl" />
                </div>
                
                {/* Decorative background element */}
                <div className={`absolute -bottom-10 -right-10 w-48 h-48 ${service.color} rounded-full blur-[100px] opacity-10 pointer-events-none group-hover:opacity-30 transition-opacity duration-700`} />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
