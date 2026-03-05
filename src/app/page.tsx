import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { ProjectForm } from "@/components/project-form";
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from "@/components/scroll-progress";
import { SecurityAudit } from "@/components/security-audit";
import { Github, Twitter, Linkedin } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Services />
      
      {/* Visual Break with Quote */}
      <section className="py-32 border-y border-primary/10 relative overflow-hidden bg-slate-950/50">
        <div className="container mx-auto px-6 text-center relative z-10">
          <p className="text-3xl md:text-5xl italic font-serif text-muted-foreground max-w-5xl mx-auto leading-tight">
            "Design is not just what it looks like and feels like. Design is how it works... and who it works for."
          </p>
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
            
            <div className="flex gap-8">
              <a href="#" className="text-muted-foreground hover:text-accent transition-all hover:scale-110"><Twitter className="h-6 w-6" /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-all hover:scale-110"><Linkedin className="h-6 w-6" /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-all hover:scale-110"><Github className="h-6 w-6" /></a>
            </div>

            <div className="text-sm text-muted-foreground font-mono">
              © {new Date().getFullYear()} PeopleFirst Studio. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
      
      {/* Infrastructure Audit Tool - Visible only when logged out */}
      <SecurityAudit />
      
      <Toaster />
    </main>
  );
}
