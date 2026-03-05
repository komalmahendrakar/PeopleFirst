
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitInquiry } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Bot } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ProjectForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    
    const res = await submitInquiry(formData);
    setLoading(false);

    if (res.success) {
      setSubmitted(true);
      setAiResult(res.analysis);
      toast({
        title: "Inquiry Sent!",
        description: "We've received your details and our AI has routed it to the team.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "There was a problem submitting your inquiry.",
      });
    }
  }

  if (submitted && aiResult) {
    return (
      <div className="bg-slate-900 border border-accent/20 p-8 rounded-2xl max-w-xl mx-auto text-center space-y-6">
        <CheckCircle2 className="h-16 w-16 text-accent mx-auto" />
        <h3 className="text-3xl font-bold">Thank You!</h3>
        <p className="text-muted-foreground">
          We've received your request. Our smart routing has prioritized your project.
        </p>
        
        <Alert className="bg-primary/10 border-primary/20 text-left">
          <Bot className="h-5 w-5 text-primary" />
          <AlertTitle className="text-primary font-bold">PeopleFirst AI Assistant</AlertTitle>
          <AlertDescription className="mt-2 space-y-2">
            <p><strong>Categorized as:</strong> {aiResult.category}</p>
            <p><strong>Route to:</strong> {aiResult.recommendedTeam}</p>
            <p className="text-xs italic text-muted-foreground mt-4">{aiResult.rationale}</p>
          </AlertDescription>
        </Alert>

        <Button onClick={() => setSubmitted(false)} variant="ghost" className="text-accent hover:text-accent">
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <section id="start-project" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Start Your Project</h2>
            <p className="text-muted-foreground">
              Tell us about your vision. Our AI-assisted team will review and route your request to the right experts immediately.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required className="bg-slate-900/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-slate-900/50" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type</Label>
              <Select name="projectType">
                <SelectTrigger className="bg-slate-900/50">
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">Web Development</SelectItem>
                  <SelectItem value="ai">AI Integration</SelectItem>
                  <SelectItem value="ux">UX Audit</SelectItem>
                  <SelectItem value="other">Other Inquiry</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">How can we help?</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Briefly describe your goals, budget, and timeline..."
                required
                className="min-h-[150px] bg-slate-900/50"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-14 text-lg bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Routing Inquiries...
                </>
              ) : (
                "Launch Project Inquiry"
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
