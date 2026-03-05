
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const slogan = "Code with Empathy.";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-[128px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
          {mounted ? (
            <span className="flex flex-wrap justify-center gap-x-4">
              {slogan.split(" ").map((word, i) => (
                <span key={i} className="animate-reveal">
                  <span style={{ animationDelay: `${i * 0.2}s` }}>{word}</span>
                </span>
              ))}
            </span>
          ) : (
            slogan
          )}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          We build human-centric digital experiences that prioritize people over pixels. 
          Sophisticated engineering meet soulful design.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 h-14 text-lg font-bold group">
            <Link href="#start-project">
              Work with us
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg border-primary/50 hover:bg-primary/10">
            <Link href="#services">Explore Services</Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-1 h-12 bg-gradient-to-b from-accent to-transparent rounded-full" />
      </div>
    </section>
  );
}
