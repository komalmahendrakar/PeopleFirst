"use client";

import React from "react";
import { Code, Brain, Fingerprint, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const services = [
  {
    title: "Web Development",
    description: "Bespoke web applications built with performance and accessibility at the core. We use modern stacks to deliver seamless experiences.",
    icon: <Code className="h-10 w-10 text-accent" />,
    features: ["Next.js & React", "E-commerce", "Custom CMS"],
    floatDuration: 3
  },
  {
    title: "AI Integration",
    description: "Augment your business logic with intelligent automation. From LLM implementations to predictive analytics that feel human.",
    icon: <Brain className="h-10 w-10 text-primary" />,
    features: ["Generative AI", "Data Analysis", "Automated Workflows"],
    floatDuration: 4
  },
  {
    title: "UX Audit",
    description: "Scientific evaluation of your user journey. We identify friction points and optimize for empathy and conversion.",
    icon: <Fingerprint className="h-10 w-10 text-accent" />,
    features: ["User Testing", "Heuristic Analysis", "Accessibility Reviews"],
    floatDuration: 3.5
  }
];

function TiltCard({ service, index }: { service: typeof services[0], index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="h-full"
    >
      <Card className="h-full bg-slate-900/40 backdrop-blur-md border-white/10 hover:border-accent/50 transition-colors duration-500 group overflow-hidden relative shadow-xl">
        <div style={{ transform: "translateZ(50px)" }} className="relative z-10">
          <CardHeader>
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: service.floatDuration, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 transform group-hover:scale-110 transition-transform duration-300"
            >
              {service.icon}
            </motion.div>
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
        </div>
        {/* Subtle glass highlight */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      </Card>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900/50 relative overflow-hidden">
      {/* Background blobs for dynamism */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <TiltCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
