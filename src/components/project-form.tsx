"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { submitInquiry } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Bot, Sparkles, Send, Calendar as CalendarIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Magnetic } from "@/components/magnetic";

export function ProjectForm() {
  const { toast } = useToast();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [budget, setBudget] = useState([10]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const budgetDisplay = `$${budget[0]}k - ${budget[0] >= 50 ? '50k+' : budget[0] + 10 + 'k'}`;
    
    formData.set("budget", budgetDisplay);

    const res = await submitInquiry(formData);

    if (res.success) {
      const inquiryId = crypto.randomUUID();
      const inquiryData = {
        id: inquiryId,
        inquirerName: formData.get("name") as string,
        companyName: formData.get("company") as string,
        budget: budgetDisplay,
        projectBrief: formData.get("message") as string,
        submittedAt: new Date().toISOString(),
        status: "New",
        aiSummary: res.analysis?.summary || "",
        aiCategory: res.analysis?.category || "Other",
        preferredLaunchDate: formData.get("launchDate") as string || "Not specified"
      };

      const docRef = doc(db, "projectInquiries", inquiryId);
      setDocumentNonBlocking(docRef, inquiryData, { merge: true });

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
    setLoading(false);
  }

  const SuccessView = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl max-w-2xl mx-auto shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="h-32 w-32 text-accent" />
      </div>

      <div className="relative z-10 text-center space-y-8">
        <motion.div
          initial={{ rotate: -10, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
        >
          <CheckCircle2 className="h-20 w-20 text-accent mx-auto" />
        </motion.div>

        <div className="space-y-2">
          <h3 className="text-4xl font-bold tracking-tight">Project Registered</h3>
          <p className="text-muted-foreground text-lg">
            Our human-centric team (and a bit of AI) is already reviewing your vision.
          </p>
        </div>
        
        <AnimatePresence mode="wait">
          {aiResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Alert className="bg-primary/10 border-primary/30 text-left p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/20 p-2 rounded-full">
                    <Bot className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <AlertTitle className="text-primary font-bold text-lg leading-none">Smart Routing Engine</AlertTitle>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">PeopleFirst Internal Analysis</p>
                  </div>
                </div>
                <AlertDescription className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase text-muted-foreground">Category</p>
                      <p className="font-bold text-foreground">{aiResult.category}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase text-muted-foreground">Routing To</p>
                      <p className="font-bold text-foreground">{aiResult.recommendedTeam}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-primary/20">
                    <p className="text-[10px] uppercase text-muted-foreground mb-1">Strategy Summary</p>
                    <p className="text-sm italic leading-relaxed">{aiResult.rationale}</p>
                  </div>
                </AlertDescription>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        <Button 
          onClick={() => { setSubmitted(false); setAiResult(null); }} 
          variant="ghost" 
          className="text-accent hover:text-accent hover:bg-accent/10 rounded-full px-8"
        >
          Submit another request
        </Button>
      </div>
    </motion.div>
  );

  const LoadingSkeleton = () => (
    <div className="space-y-8 animate-pulse">
      <div className="flex gap-6">
        <Skeleton className="h-14 w-full rounded-xl bg-slate-800" />
        <Skeleton className="h-14 w-full rounded-xl bg-slate-800" />
      </div>
      <Skeleton className="h-24 w-full rounded-xl bg-slate-800" />
      <Skeleton className="h-40 w-full rounded-xl bg-slate-800" />
      <Skeleton className="h-14 w-full rounded-full bg-slate-800" />
    </div>
  );

  return (
    <section id="start-project" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {submitted ? (
            <SuccessView key="success" />
          ) : (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-16 space-y-4">
                <h2 className="text-5xl font-bold tracking-tight">Start Your Project</h2>
                <p className="text-xl text-muted-foreground max-w-lg mx-auto">
                  Tell us about your vision. Our AI-assisted team will route your request to the right experts.
                </p>
              </div>

              {loading ? (
                <div className="space-y-12">
                  <div className="text-center space-y-4">
                    <Loader2 className="h-10 w-10 text-accent animate-spin mx-auto" />
                    <p className="text-lg font-medium text-accent">Analyzing requirements with PeopleFirst AI...</p>
                  </div>
                  <LoadingSkeleton />
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 bg-slate-900/30 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                  
                  <div className="relative z-10 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
                        <Input id="name" name="name" placeholder="John Doe" required className="h-14 bg-slate-900/50 border-white/10 focus:border-accent text-lg rounded-xl backdrop-blur-sm" />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="company" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Company</Label>
                        <Input id="company" name="company" placeholder="Acme Corp" required className="h-14 bg-slate-900/50 border-white/10 focus:border-accent text-lg rounded-xl backdrop-blur-sm" />
                      </div>
                    </div>

                    <div className="space-y-6 pt-2">
                      <div className="flex justify-between items-end">
                        <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Estimated Budget</Label>
                        <span className="text-2xl font-bold text-accent">${budget[0]}k - {budget[0] >= 50 ? '50k+' : `$${budget[0] + 10}k`}</span>
                      </div>
                      <Slider
                        defaultValue={[10]}
                        max={50}
                        step={5}
                        onValueChange={setBudget}
                        className="py-6 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-bold px-1">
                        <span>$5k</span>
                        <span>$25k</span>
                        <span>$50k+</span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {budget[0] >= 20 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="space-y-3 overflow-hidden"
                        >
                          <Label htmlFor="launchDate" className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4 text-accent" />
                            Preferred Launch Date
                          </Label>
                          <Input 
                            id="launchDate" 
                            name="launchDate" 
                            type="date" 
                            className="h-14 bg-slate-900/50 border-accent/30 focus:border-accent text-lg rounded-xl backdrop-blur-sm" 
                          />
                          <p className="text-xs text-muted-foreground italic">As a high-priority partner, we'll aim to match your ideal timeline.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="space-y-3">
                      <Label htmlFor="message" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Project Brief</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your goals, key features, and desired timeline..."
                        required
                        className="min-h-[180px] bg-slate-900/50 border-white/10 focus:border-accent text-lg rounded-xl py-4 backdrop-blur-sm"
                      />
                    </div>

                    <Magnetic strength={0.2}>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-16 text-xl bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-black shadow-lg shadow-accent/20 transition-all group"
                      >
                        Submit Inquiry
                        <Send className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </Button>
                    </Magnetic>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
