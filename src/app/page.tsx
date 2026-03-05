import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { ProjectForm } from "@/components/project-form";
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from "@/components/scroll-progress";
import { Github, Twitter, Linkedin } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Services />
      
      {/* Visual Break */}
      <section className="py-20 border-y border-primary/10">
        <div className="container mx-auto px-6 text-center">
          <blockquote className="text-3xl md:text-4xl italic font-serif text-muted-foreground max-w-4xl mx-auto">
            "Design is not just what it looks like and feels like. Design is how it works... and who it works for."
          </blockquote>
        </div>
      </section>

      <ProjectForm />

      <footer className="py-12 border-t border-primary/10 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <div className="text-2xl font-bold flex items-center gap-2 mb-4">
                <span className="text-primary">People</span>
                <span className="text-accent">First</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Building a better web, one empathetic project at a time.
              </p>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Github className="h-5 w-5" /></a>
            </div>

            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} PeopleFirst Studio. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
      <Toaster />
    </main>
  );
}
