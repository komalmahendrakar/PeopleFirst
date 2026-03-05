import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { ProjectForm } from "@/components/project-form";
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from "@/components/scroll-progress";
import { SecurityAudit } from "@/components/security-audit";
import { Github, Twitter, Linkedin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'PeopleFirst | Human-Centric Web Development Agency',
  description: 'High-performance web applications built with empathy. We specialize in AI integration and UX audits.',
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "PeopleFirst Studio",
    "image": "https://picsum.photos/seed/peoplefirst-og/1200/630",
    "url": "https://peoplefirst.studio",
    "telephone": "+1-555-PEOPLE",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "addressCountry": "US"
    },
    "description": "Human-centric web development agency specializing in AI and UX.",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <ScrollProgress />
        <Hero />
        <Services />
        
        <section className="py-32 border-y border-primary/10 relative overflow-hidden bg-slate-950/50">
          <div className="container mx-auto px-6 text-center relative z-10">
            <blockquote className="text-3xl md:text-5xl italic font-serif text-muted-foreground max-w-5xl mx-auto leading-tight">
              "Design is not just what it looks like and feels like. Design is how it works... and who it works for."
            </blockquote>
          </div>
        </section>

        <ProjectForm />

        <footer className="py-16 border-t border-primary/10 bg-slate-900 relative z-10">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
              <div>
                <div className="text-3xl font-bold flex items-center gap-2 mb-4">
                  <span className="text-primary">People</span>
                  <span className="text-accent">First</span>
                </div>
                <p className="text-muted-foreground">
                  Building a better web, one empathetic project at a time.
                </p>
              </div>
              
              <nav className="flex gap-8" aria-label="Social links">
                <a href="#" className="text-muted-foreground hover:text-accent transition-all hover:scale-110" aria-label="Twitter"><Twitter className="h-6 w-6" /></a>
                <a href="#" className="text-muted-foreground hover:text-accent transition-all hover:scale-110" aria-label="LinkedIn"><Linkedin className="h-6 w-6" /></a>
                <a href="#" className="text-muted-foreground hover:text-accent transition-all hover:scale-110" aria-label="GitHub"><Github className="h-6 w-6" /></a>
              </nav>

              <div className="text-sm text-muted-foreground font-mono">
                © {new Date().getFullYear()} PeopleFirst Studio. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
        
        <SecurityAudit />
        <Toaster />
      </main>
    </>
  );
}
