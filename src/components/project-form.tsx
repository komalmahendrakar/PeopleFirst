
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { submitInquiry, reviewBriefAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Bot, Sparkles, Send, Calendar as CalendarIcon, Wand2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export function ProjectForm() {
  const { toast } = useToast();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [aiReview, setAiReview] = useState<any>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [confirmedReview, setConfirmedReview] = useState<string | null>(null);
  const [budget, setBudget] = useState([10]);
  const [message, setMessage] = useState("");

  const budgetDisplay = `$${budget[0]}k - ${budget[0] >= 50 ? '50k+' : budget[0] + 10 + 'k'}`;

  async function handleReviewWithAI() {
    if (!message.trim()) {
      toast({
        variant: "destructive",
        title: "Brief is empty",
        description: "Please tell us a bit about your project before reviewing with AI.",
      });
      return;
    }

    setReviewing(true);
    const res = await reviewBriefAction({
      projectBrief: message,
      budget: budgetDisplay
    });

    if (res.success) {
      setAiReview(res.review);
      setIsReviewModalOpen(true);
    } else {
      toast({
        variant: "destructive",
        title: "Review Failed",
        description: "We couldn't process your brief right now. Feel free to submit directly.",
      });
    }
    setReviewing(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    formData.set("budget", budgetDisplay);
    formData.set("message", message);

    const res = await submitInquiry(formData);

    if (res.success) {
      const inquiryId = crypto.randomUUID();
      const inquiryData = {
        id: inquiryId,
        inquirerName: formData.get("name") as string,
        companyName: formData.get("company") as string,
        budget: budgetDisplay,
        projectBrief: message,
        submittedAt: new Date().toISOString(),
        status: "New",
        aiSummary: res.analysis?.summary || "",
        aiCategory: res.analysis?.category || "Other",
        aiOptimizedSummary: confirmedReview || "",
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
        
        {aiResult && (
          <Alert className="bg-primary/10 border-primary/30 text-left p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-primary/20 p-2 rounded-full">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <AlertTitle className="text-primary font-bold text-lg">Smart Routing Engine</AlertTitle>
            </div>
            <AlertDescription className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-muted-foreground">Category</p>
                  <p className="font-bold">{aiResult.category}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-muted-foreground">Routing To</p>
                  <p className="font-bold">{aiResult.recommendedTeam}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-primary/20">
                <p className="text-sm italic leading-relaxed">{aiResult.rationale}</p>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <Button 
          onClick={() => { setSubmitted(false); setAiResult(null); setConfirmedReview(null); setMessage(""); }} 
          variant="ghost" 
          className="text-accent hover:text-accent hover:bg-accent/10 rounded-full px-8"
        >
          Submit another request
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section id="start-project" className="py-24 bg-background relative overflow-hidden">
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
                    <p className="text-lg font-medium text-accent">Analyzing requirements with AI...</p>
                  </div>
                  <div className="space-y-8 animate-pulse">
                    <div className="flex gap-6">
                      <Skeleton className="h-14 w-full rounded-xl bg-slate-800" />
                      <Skeleton className="h-14 w-full rounded-xl bg-slate-800" />
                    </div>
                    <Skeleton className="h-40 w-full rounded-xl bg-slate-800" />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 bg-slate-900/30 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
                      <Input id="name" name="name" placeholder="John Doe" required className="h-14 bg-slate-900/50 border-white/10 focus:border-accent text-lg rounded-xl" />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="company" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Company</Label>
                      <Input id="company" name="company" placeholder="Acme Corp" required className="h-14 bg-slate-900/50 border-white/10 focus:border-accent text-lg rounded-xl" />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Estimated Budget</Label>
                      <span className="text-2xl font-bold text-accent">{budgetDisplay}</span>
                    </div>
                    <Slider
                      defaultValue={[10]}
                      max={50}
                      step={5}
                      onValueChange={setBudget}
                      className="py-6 cursor-pointer"
                    />
                  </div>

                  <AnimatePresence>
                    {budget[0] >= 20 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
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
                          className="h-14 bg-slate-900/50 border-accent/30 focus:border-accent text-lg rounded-xl" 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="message" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Project Brief</Label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleReviewWithAI}
                        disabled={reviewing || !message.trim()}
                        className="text-accent hover:text-accent hover:bg-accent/10 gap-2 h-8"
                      >
                        {reviewing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Wand2 className="h-3 w-3" />}
                        Review with AI
                      </Button>
                    </div>
                    <Textarea
                      id="message"
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your goals..."
                      required
                      className="min-h-[180px] bg-slate-900/50 border-white/10 focus:border-accent text-lg rounded-xl"
                    />
                    {confirmedReview && (
                      <p className="text-[10px] text-accent font-medium flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> AI Summary Optimized
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-16 text-xl bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-black shadow-lg shadow-accent/20 transition-all"
                  >
                    Submit Inquiry
                    <Send className="ml-3 h-5 w-5" />
                  </Button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
        <DialogContent className="bg-slate-900/80 backdrop-blur-2xl border-white/10 max-w-2xl text-foreground">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold flex items-center gap-3">
              <Bot className="text-accent h-8 w-8" />
              Senior PM Analysis
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-lg">
              Here is how we've interpreted your vision into our professional pillars.
            </DialogDescription>
          </DialogHeader>

          {aiReview && (
            <div className="space-y-6 my-6">
              <div className="grid gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <h4 className="text-accent font-bold uppercase text-xs tracking-widest mb-2">Core Objective</h4>
                  <p className="text-sm leading-relaxed">{aiReview.coreObjective}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <h4 className="text-accent font-bold uppercase text-xs tracking-widest mb-2">Technical Requirements</h4>
                  <p className="text-sm leading-relaxed">{aiReview.technicalRequirements}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <h4 className="text-accent font-bold uppercase text-xs tracking-widest mb-2">Value Proposition</h4>
                  <p className="text-sm leading-relaxed">{aiReview.valueProposition}</p>
                </div>
              </div>
              <p className="text-center italic text-primary font-medium">{aiReview.confirmationQuestion}</p>
            </div>
          )}

          <DialogFooter className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="outline" 
              onClick={() => setIsReviewModalOpen(false)}
              className="rounded-full border-white/10 hover:bg-white/5"
            >
              Edit Brief
            </Button>
            <Button 
              onClick={() => {
                const optimized = `OBJECTIVE: ${aiReview.coreObjective}\nTECH: ${aiReview.technicalRequirements}\nVALUE: ${aiReview.valueProposition}`;
                setConfirmedReview(optimized);
                setIsReviewModalOpen(false);
                toast({
                  title: "Analysis Confirmed",
                  description: "Your brief will be submitted with this professional interpretation.",
                });
              }}
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
            >
              Confirm & Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
