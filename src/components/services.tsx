"use client";

import React, { useState } from "react";
import { Code, Brain, Fingerprint, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { RevealText } from "@/components/reveal-text";

const services = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Bespoke web applications built with performance and accessibility at the core. We use modern stacks to deliver seamless experiences.",
    icon: <Code className="h-10 w-10 text-accent" />,
    features: ["Next.js & React", "E-commerce", "Custom CMS"],
    color: "bg-accent/10"
  },
  {
    id: "ai-int",
    title: "AI Integration",
    description: "Augment your business logic with intelligent automation. From LLM implementations to predictive analytics that feel human.",
    icon: <Brain className="h-10 w-10 text-primary" />,
    features: ["Generative AI", "Data Analysis", "Automated Workflows"],
    color: "bg-primary/10"
  },
  {
    id: "ux-audit",
    title: "UX Audit",
    description: "Scientific evaluation of your user journey. We identify friction points and optimize for empathy and conversion.",
    icon: <Fingerprint className="h-10 w-10 text-accent" />,
    features: ["User Testing", "Heuristic Analysis", "Accessibility Reviews"],
    color: "bg-accent/10"
  }
];

export function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="services" className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold tracking-widest uppercase text-sm mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Service Offerings
          </motion.h3>
          <RevealText 
            text="We provide specialized technical solutions that put human interaction first, ensuring every line of code serves a meaningful purpose."
            className="text-xl text-muted-foreground"
          />
        </div>

        {/* Bento Grid with Layout Animations */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[500px]"
        >
          {services.map((service, index) => {
            const isHovered = hoveredId === service.id;
            const isAnyHovered = hoveredId !== null;

            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 50, rotateX: 5 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  layout: { duration: 0.4, ease: "circOut" }
                }}
                onHoverStart={() => setHoveredId(service.id)}
                onHoverEnd={() => setHoveredId(null)}
                className={`relative md:col-span-${isHovered ? '6' : (isAnyHovered ? '3' : '4')} cursor-pointer`}
              >
                <Card className={`h-full bg-slate-900/40 backdrop-blur-xl border-white/10 hover:border-accent/50 transition-all duration-500 overflow-hidden shadow-2xl ${isHovered ? 'ring-2 ring-accent/20' : ''}`}>
                  <CardHeader className="relative z-10">
                    <motion.div 
                      layout
                      className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6`}
                    >
                      {service.icon}
                    </motion.div>
                    <CardTitle className="text-3xl mb-4">{service.title}</CardTitle>
                    <AnimatePresence mode="wait">
                      {(isHovered || !isAnyHovered) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <CardDescription className="text-lg text-muted-foreground leading-relaxed">
                            {service.description}
                          </CardDescription>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <ul className="space-y-3">
                      {service.features.map((feature, fIndex) => (
                        <motion.li 
                          layout
                          key={fIndex} 
                          className="flex items-center gap-3 text-sm text-primary font-medium"
                        >
                          <div className="bg-primary/20 p-1 rounded-full">
                            <Sparkles className="h-3 w-3" />
                          </div>
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                  
                  {/* Decorative background element */}
                  <div className={`absolute -bottom-10 -right-10 w-40 h-40 ${service.color} rounded-full blur-[80px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity`} />
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
