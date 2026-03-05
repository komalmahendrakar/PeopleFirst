"use client";

import React from "react";
import { Code, Brain, Fingerprint, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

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
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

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
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl text-muted-foreground"
          >
            We provide specialized technical solutions that put human interaction first, ensuring every line of code serves a meaningful purpose.
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={item}>
              <Card className="h-full bg-slate-900/40 backdrop-blur-xl border-white/10 hover:border-accent/50 transition-all duration-500 overflow-hidden shadow-2xl group">
                <CardHeader className="relative z-10">
                  <motion.div 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    {service.icon}
                  </motion.div>
                  <CardTitle className="text-2xl mb-4">{service.title}</CardTitle>
                  <CardDescription className="text-lg text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ul className="space-y-3">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3 text-sm text-primary font-medium">
                        <div className="bg-primary/20 p-1 rounded-full">
                          <Sparkles className="h-3 w-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                {/* Decorative background element */}
                <div className={`absolute -bottom-10 -right-10 w-40 h-40 ${service.color} rounded-full blur-[80px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity`} />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
