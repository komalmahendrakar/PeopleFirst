
"use client";

import React from "react";
import { Code, Brain, Fingerprint, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    title: "Web Development",
    description: "Bespoke web applications built with performance and accessibility at the core. We use modern stacks to deliver seamless experiences.",
    icon: <Code className="h-10 w-10 text-accent" />,
    features: ["Next.js & React", "E-commerce", "Custom CMS"]
  },
  {
    title: "AI Integration",
    description: "Augment your business logic with intelligent automation. From LLM implementations to predictive analytics that feel human.",
    icon: <Brain className="h-10 w-10 text-primary" />,
    features: ["Generative AI", "Data Analysis", "Automated Workflows"]
  },
  {
    title: "UX Audit",
    description: "Scientific evaluation of your user journey. We identify friction points and optimize for empathy and conversion.",
    icon: <Fingerprint className="h-10 w-10 text-accent" />,
    features: ["User Testing", "Heuristic Analysis", "Accessibility Reviews"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Service Offerings</h3>
          <p className="text-xl text-muted-foreground">
            We provide specialized technical solutions that put human interaction first, 
            ensuring every line of code serves a meaningful purpose.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-slate-900/80 border-primary/20 hover:border-accent/50 transition-all duration-300 group overflow-hidden">
                <CardHeader>
                  <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm text-primary">
                        <Sparkles className="h-3 w-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
