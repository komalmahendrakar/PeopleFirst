"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { submitInquiry, reviewBriefAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Bot, Sparkles, Send, Calendar as CalendarIcon, Wand2, Terminal, Target } from "lucide-react";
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
        title: "DATA VOID",
        description: "Input required for neural processing.",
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
        title: "NEURAL ERROR",
        description: "AI processing failed. Continue manual submission.",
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
        title: "TRANSMISSION COMPLETE",
        description: "Mission data received. Initializing team routing.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "FATAL ERROR",
        description: "Signal lost. Attempt manual override.",
      });
    }
    setLoading(false);
  }

  const SuccessView = () => (
    <motion.div 
      initial={{ opacity: 0, rotate: -5 }}
      animate={{ opacity: 1, rotate: 0 }}
      className="manga-card bg-cyber-cyan p-10 max-w-2xl mx-auto text-black border-4 border-black"
    >
      <div className="bg-white border-4 border-black p-8 text-center space-y-8">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
        >
          <Target className="h-24 w-24 mx-auto text-cyber-pink" />
        </motion.div>

        <div className="space-y-2">
          <h3 className="text-5xl font-black italic tracking-tighter uppercase">MISSION LOGGED</h3>
          <p className="text-xl font-bold italic uppercase">
            Initial routing confirmed. Stand by for neural analysis.
          </p>
        </div>
        
        {aiResult && (
          <div className="bg-black text-white p-6 border-4 border-cyber-cyan text-left">
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="h-8 w-8 text-cyber-cyan" />
              <p className="font-black text-xl italic uppercase cyber-text-glow">ROUTING_LOG.EXE</p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-cyber-cyan font-black">CATEGORY</p>
                  <p className="font-black italic text-lg">{aiResult.category}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-cyber-cyan font-black">TEAM_UNIT</p>
                  <p className="font-black italic text-lg">{aiResult.recommendedTeam}</p>
                </div>
              </div>
              <div className="pt-4 border-t-2 border-white/20">
                <p className="text-sm italic font-bold leading-tight">{aiResult.rationale}</p>
              </div>
            </div>
          </div>
        )}

        <Button 
          onClick={() => { setSubmitted(false); setAiResult(null); setConfirmedReview(null); setMessage(""); }} 
          className="bg-cyber-pink text-white border-4 border-black font-black uppercase rounded-none h-16 px-12 italic"
        >
          Initialize New Mission
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section id="start-project" className="py-24 bg-background relative overflow-hidden halftone-bg">
      <div className="container mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {submitted ? (
            <SuccessView key="success" />
          ) : (
            <motion.div 
              key="form"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-16 space-y-4">
                <span className="text-cyber-pink text-sm font-black tracking-[0.4em] uppercase">MISSION START // ミッション</span>
                <h2 className="text-6xl font-black italic tracking-tighter uppercase text-white">Enter the <span className="text-cyber-cyan cyber-text-glow">Brief</span></h2>
              </div>

              {loading ? (
                <div className="space-y-12 text-center">
                  <Loader2 className="h-20 w-20 text-cyber-cyan animate-spin mx-auto" />
                  <p className="text-2xl font-black italic uppercase cyber-text-glow">INITIALIZING_NEURAL_LINK...</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="manga-card bg-cyber-cyan p-2 border-4 border-black">
                  <div className="bg-white border-4 border-black p-10 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label htmlFor="name" className="text-xs font-black uppercase italic text-black">Operator Name // 名前</Label>
                        <Input id="name" name="name" placeholder="John Doe" required className="h-16 border-4 border-black rounded-none bg-white text-black font-black italic text-xl focus:bg-cyber-yellow" />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="company" className="text-xs font-black uppercase italic text-black">Guild / Company // ギルド</Label>
                        <Input id="company" name="company" placeholder="Acme Corp" required className="h-16 border-4 border-black rounded-none bg-white text-black font-black italic text-xl focus:bg-cyber-yellow" />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex justify-between items-end">
                        <Label className="text-xs font-black uppercase italic text-black">Credits / Budget // 予算</Label>
                        <span className="text-3xl font-black text-cyber-pink italic">{budgetDisplay}</span>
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
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          className="space-y-3 overflow-hidden"
                        >
                          <Label htmlFor="launchDate" className="text-xs font-black uppercase italic text-black flex items-center gap-2">
                            <Target className="h-4 w-4 text-cyber-pink" />
                            Target Launch Date // 期限
                          </Label>
                          <Input 
                            id="launchDate" 
                            name="launchDate" 
                            type="date" 
                            className="h-16 border-4 border-black rounded-none bg-white text-black font-black italic text-xl" 
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label htmlFor="message" className="text-xs font-black uppercase italic text-black">Mission Brief // ブリーフ</Label>
                        <Button
                          type="button"
                          onClick={handleReviewWithAI}
                          disabled={reviewing || !message.trim()}
                          className="bg-black text-cyber-cyan border-2 border-black font-black uppercase text-[10px] h-8 rounded-none hover:bg-cyber-pink hover:text-white transition-all"
                        >
                          {reviewing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Wand2 className="h-3 w-3" />}
                          Neural.Audit
                        </Button>
                      </div>
                      <Textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Define your objectives operator..."
                        required
                        className="min-h-[180px] border-4 border-black rounded-none bg-white text-black font-bold italic text-xl focus:bg-cyber-yellow"
                      />
                      {confirmedReview && (
                        <p className="text-[10px] text-cyber-pink font-black flex items-center gap-1 uppercase italic">
                          <CheckCircle2 className="h-3 w-3" /> Data optimized for AI processing
                        </p>
                      )}
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-20 text-3xl bg-cyber-pink text-white border-4 border-black shadow-manga hover:shadow-manga-hover rounded-none font-black italic uppercase transition-all"
                      >
                        Transmit Inquiry
                        <Send className="ml-4 h-8 w-8" />
                      </Button>
                    </motion.div>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
        <DialogContent className="bg-white border-8 border-black max-w-2xl text-black rounded-none p-10">
          <DialogHeader className="mb-8">
            <DialogTitle className="text-4xl font-black italic uppercase flex items-center gap-4">
              <Bot className="text-cyber-pink h-12 w-12" />
              PM.Neural_Audit
            </DialogTitle>
            <DialogDescription className="text-black font-bold text-lg uppercase italic border-b-4 border-black pb-4">
              Mission parameters interpreted by Senior Tactical Intelligence.
            </DialogDescription>
          </DialogHeader>

          {aiReview && (
            <div className="space-y-8 my-6">
              <div className="grid gap-6">
                <div className="bg-cyber-cyan/10 p-6 border-4 border-black">
                  <h4 className="text-black font-black uppercase text-xs italic tracking-widest mb-2 bg-cyber-cyan inline-block px-2">Core Objective</h4>
                  <p className="text-lg font-bold italic leading-tight">{aiReview.coreObjective}</p>
                </div>
                <div className="bg-cyber-pink/10 p-6 border-4 border-black">
                  <h4 className="text-black font-black uppercase text-xs italic tracking-widest mb-2 bg-cyber-pink text-white inline-block px-2">Technical Requirements</h4>
                  <p className="text-lg font-bold italic leading-tight">{aiReview.technicalRequirements}</p>
                </div>
                <div className="bg-cyber-yellow/10 p-6 border-4 border-black">
                  <h4 className="text-black font-black uppercase text-xs italic tracking-widest mb-2 bg-cyber-yellow inline-block px-2">Value Proposition</h4>
                  <p className="text-lg font-bold italic leading-tight">{aiReview.valueProposition}</p>
                </div>
              </div>
              <p className="text-center italic text-cyber-pink font-black text-xl cyber-text-glow uppercase">{aiReview.confirmationQuestion}</p>
            </div>
          )}

          <DialogFooter className="flex flex-col sm:flex-row gap-6">
            <Button 
              variant="outline" 
              onClick={() => setIsReviewModalOpen(false)}
              className="h-16 rounded-none border-4 border-black text-black font-black uppercase italic"
            >
              Manual Edit
            </Button>
            <Button 
              onClick={() => {
                const optimized = `OBJECTIVE: ${aiReview.coreObjective}\nTECH: ${aiReview.technicalRequirements}\nVALUE: ${aiReview.valueProposition}`;
                setConfirmedReview(optimized);
                setIsReviewModalOpen(false);
                toast({
                  title: "LINK ESTABLISHED",
                  description: "Tactical brief updated.",
                });
              }}
              className="h-16 bg-cyber-cyan text-black border-4 border-black font-black uppercase italic rounded-none"
            >
              Sync & Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
