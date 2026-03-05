import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { ProjectForm } from "@/components/project-form";
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from "@/components/scroll-progress";
import { SecurityAudit } from "@/components/security-audit";
import { Manifesto } from "@/components/manifesto";
import { Footer } from "@/components/footer";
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
        
        <Manifesto />

        <ProjectForm />

        <Footer />
        
        <SecurityAudit />
        <Toaster />
      </main>
    </>
  );
}
