"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { submitInquiry, reviewBriefAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Bot, Send, Target, Zap, Terminal, Wand2 } from "lucide-react";
import { useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

type Currency = 'USD' | 'INR';

/**
 * Manga Impact Frame Component
 * Creates a brief full-screen high-contrast flash with radial lines.
 */
const ImpactFrame = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-white pointer-events-none flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)] opacity-20" />
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="scale-125 lg:scale-150">
          {[...Array(36)].map((_, i) => (
            <line 
              key={i}
              x1="500" y1="500" 
              x2={500 + Math.cos((i * 10) * Math.PI / 180) * 1000} 
              y2={500 + Math.sin((i * 10) * Math.PI / 180) * 1000} 
              stroke="black" 
              strokeWidth="4" 
            />
          ))}
        </svg>
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.5, opacity: 1 }}
          className="text-7xl lg:text-9xl font-black italic uppercase text-black z-10 font-industrial tracking-tighter"
        >
          IMPACT!!
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export function ProjectForm() {
  const { toast } = useToast();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [aiReview, setAiReview] = useState<any>(null);
  const [confirmedReview, setConfirmedReview] = useState<string | null>(null);
  
  // Currency and Budget State
  const [currency, setCurrency] = useState<Currency>('USD');
  const [budget, setBudget] = useState([10]);
  const [isGlitched, setIsGlitched] = useState(false);
  const [flashKatakana, setFlashKatakana] = useState(false);
  
  const [message, setMessage] = useState("");
  const [showImpact, setShowImpact] = useState(false);

  // Dynamic budget display logic with specific step mapping
  const getBudgetDisplay = () => {
    const val = budget[0];
    if (currency === 'USD') {
      return val >= 100 ? '$100k+' : `$${val}k - $${val + 10}k`;
    } else {
      // Step-by-Step INR Logic
      const inrSteps = [
        '₹0 - 50K',
        '₹50K - 1L',
        '₹1L - 3L',
        '₹3L - 5L',
        '₹5L - 10L',
        '₹10L - 20L',
        '₹20L+'
      ];
      return inrSteps[Math.min(val, inrSteps.length - 1)];
    }
  };

  const budgetDisplay = getBudgetDisplay();

  const handleCurrencyToggle = (newCurrency: Currency) => {
    if (currency === newCurrency) return;
    
    setIsGlitched(true);
    setFlashKatakana(true);
    setCurrency(newCurrency);
    
    // Reset budget slider to the start of the steps
    setBudget([0]);
    
    setTimeout(() => setIsGlitched(false), 200);
    setTimeout(() => setFlashKatakana(false), 800);
  };

  /**
   * Renders the budget text with professional typographic hierarchy.
   * Symbols and units (K/L) are smaller than numbers.
   */
  const renderBudgetWithHierarchy = (text: string) => {
    return (
      <span className="inline-flex items-center justify-center font-industrial tabular-nums">
        {text.split('').map((char, i) => {
          if (char === '₹' || char === '$') {
            return <span key={i} className="text-[0.5em] align-top mt-2 md:mt-4 mr-1">{char}</span>;
          }
          if (char === 'K' || char === 'L' || char === '+') {
            return <span key={i} className="text-[0.6em] ml-0.5">{char}</span>;
          }
          if (char === ' ' || char === '-') {
            return <span key={i} className="mx-1 opacity-50">{char}</span>;
          }
          return <span key={i}>{char}</span>;
        })}
      </span>
    );
  };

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
    
    setShowImpact(true);
    setTimeout(() => setShowImpact(false), 600);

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
        currency: currency,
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
      className="manga-card bg-cyber-cyan p-6 lg:p-10 max-w-2xl mx-auto text-black border-[6px] border-black shadow-[12px_12px_0px_0px_rgba(236,72,153,1)]"
    >
      <div className="bg-white border-4 border-black p-6 lg:p-8 text-center space-y-6 lg:space-y-8 relative overflow-hidden halftone-bg">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
        >
          <Target className="h-16 w-16 lg:h-24 lg:w-24 mx-auto text-cyber-pink" />
        </motion.div>

        <div className="space-y-2">
          <h3 className="text-3xl lg:text-5xl font-black italic tracking-tighter uppercase font-industrial">MISSION LOGGED</h3>
          <p className="text-base lg:text-xl font-bold italic uppercase">
            Initial routing confirmed. Stand by for neural analysis.
          </p>
        </div>
        
        {aiResult && (
          <div className="bg-black text-white p-4 lg:p-6 border-4 border-cyber-cyan text-left">
            <div className="flex items-center gap-2 lg:gap-3 mb-4">
              <Terminal className="h-6 w-6 lg:h-8 lg:w-8 text-cyber-cyan" />
              <p className="font-black text-lg lg:text-xl italic uppercase cyber-text-glow font-industrial">ROUTING_LOG.EXE</p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[8px] lg:text-[10px] uppercase text-cyber-cyan font-black">CATEGORY</p>
                  <p className="font-black italic text-base lg:text-lg">{aiResult.category}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[8px] lg:text-[10px] uppercase text-cyber-cyan font-black">TEAM_UNIT</p>
                  <p className="font-black italic text-base lg:text-lg">{aiResult.recommendedTeam}</p>
                </div>
              </div>
              <div className="pt-2 lg:pt-4 border-t-2 border-white/20">
                <p className="text-xs lg:text-sm italic font-bold leading-tight">{aiResult.rationale}</p>
              </div>
            </div>
          </div>
        )}

        <Button 
          onClick={() => { setSubmitted(false); setAiResult(null); setConfirmedReview(null); setMessage(""); }} 
          className="bg-cyber-pink text-white border-4 border-black font-black uppercase rounded-none h-14 lg:h-16 px-8 lg:px-12 italic hover:animate-glitch"
        >
          Initialize New Mission
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section id="start-project" className="py-16 lg:py-24 bg-background relative overflow-hidden halftone-bg">
      <ImpactFrame active={showImpact} />
      
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {submitted ? (
            <SuccessView key="success" />
          ) : (
            <motion.div 
              key="form"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-5xl mx-auto"
            >
              <div className="text-center mb-10 lg:mb-12 space-y-4">
                <span className="text-cyber-pink text-xs lg:text-sm font-black tracking-[0.4em] uppercase">MISSION START // ミッション</span>
                <h2 className="text-[clamp(2.5rem,7vw,4.5rem)] font-black italic tracking-tighter uppercase text-white font-industrial cyber-text-glow [text-shadow:4px_4px_0px_#000]">
                  Enter the <span className="text-cyber-cyan">Brief</span>
                </h2>
              </div>

              {loading ? (
                <div className="space-y-8 text-center py-16 lg:py-20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader2 className="h-20 w-20 lg:h-32 lg:w-32 text-cyber-cyan mx-auto" />
                  </motion.div>
                  <p className="text-2xl lg:text-4xl font-black italic uppercase cyber-text-glow font-industrial">INITIALIZING_NEURAL_LINK...</p>
                </div>
              ) : (
                <div className="relative group">
                  <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden border-[6px] border-black opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
                  </div>
                  
                  <form 
                    onSubmit={handleSubmit} 
                    className="manga-card bg-cyber-cyan p-0.5 lg:p-1 border-[4px] lg:border-[6px] border-black shadow-[8px_8px_0px_0px_rgba(236,72,153,1)] lg:shadow-[12px_12px_0px_0px_rgba(236,72,153,1)] overflow-hidden relative"
                  >
                    <div className="bg-white border-4 border-black p-6 lg:p-10 halftone-bg relative z-10 max-h-[85vh] overflow-y-auto">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-8 lg:gap-y-10">
                        {/* Left Column */}
                        <div className="space-y-6 lg:space-y-8">
                          <div className="space-y-3 lg:space-y-4">
                            <div className="flex items-center gap-2 lg:gap-3">
                              <Label htmlFor="name" className="text-lg lg:text-xl font-black uppercase italic text-black">Operator Name</Label>
                              <span className="text-[8px] lg:text-[10px] font-black text-destructive animate-pulse cyber-text-glow uppercase">名前 // NAME</span>
                            </div>
                            <Input 
                              id="name" 
                              name="name" 
                              placeholder="OPERATOR_01" 
                              required 
                              className="h-12 lg:h-16 border-2 lg:border-4 border-black rounded-none bg-white text-black font-black italic text-lg lg:text-xl focus:border-cyber-cyan focus:ring-0 transition-all focus:bg-cyber-yellow placeholder:text-black/20" 
                            />
                          </div>

                          <div className="space-y-3 lg:space-y-4">
                            <div className="flex items-center gap-2 lg:gap-3">
                              <Label htmlFor="company" className="text-lg lg:text-xl font-black uppercase italic text-black">Guild / Company</Label>
                              <span className="text-[8px] lg:text-[10px] font-black text-destructive animate-pulse cyber-text-glow uppercase">ギルド // GUILD</span>
                            </div>
                            <Input 
                              id="company" 
                              name="company" 
                              placeholder="CORP_ENT_01" 
                              required 
                              className="h-12 lg:h-16 border-2 lg:border-4 border-black rounded-none bg-white text-black font-black italic text-lg lg:text-xl focus:border-cyber-cyan focus:ring-0 transition-all focus:bg-cyber-yellow placeholder:text-black/20" 
                            />
                          </div>

                          <div className="space-y-5 lg:space-y-6 relative w-full px-2">
                            <div className="flex flex-col items-center gap-3 lg:gap-4">
                              <div className="flex justify-between items-center w-full">
                                <div className="flex items-center gap-2 lg:gap-3">
                                  <Label className="text-lg lg:text-xl font-black uppercase italic text-black">Credits / Budget</Label>
                                  <span className={cn(
                                    "text-[8px] lg:text-[10px] font-black text-destructive uppercase tracking-widest transition-all cyber-text-glow",
                                    flashKatakana ? "animate-glitch text-cyber-cyan" : "animate-pulse"
                                  )}>
                                    {flashKatakana ? "通貨 // CURRENCY" : "予算 // BUDGET"}
                                  </span>
                                </div>
                                
                                {/* Currency Toggle */}
                                <div className="flex border-2 border-black">
                                  {(['USD', 'INR'] as Currency[]).map((cur) => (
                                    <button
                                      key={cur}
                                      type="button"
                                      onClick={() => handleCurrencyToggle(cur)}
                                      className={cn(
                                        "px-3 py-1 text-[10px] font-black tracking-tighter transition-all",
                                        currency === cur 
                                          ? "bg-black text-cyber-pink shadow-[0_0_10px_rgba(255,0,255,0.4)]" 
                                          : "bg-white text-black hover:bg-black/5"
                                      )}
                                    >
                                      {cur}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              
                              {/* Budget Display with Typographic Hierarchy & Glow */}
                              <div className="relative z-30 w-full text-center h-16 lg:h-24 flex items-center justify-center overflow-hidden">
                                <motion.div 
                                  animate={isGlitched ? { 
                                    x: [-3, 3, -3, 0],
                                    filter: [
                                      "drop-shadow(0 0 5px #ff00ff) hue-rotate(90deg)", 
                                      "drop-shadow(0 0 15px #ff00ff) hue-rotate(-90deg)", 
                                      "drop-shadow(0 0 10px #ff00ff) hue-rotate(0deg)"
                                    ]
                                  } : { 
                                    scale: currency === 'USD' 
                                      ? Math.min(1.1, (budget[0] / 100) + 0.9)
                                      : 1 // Fixed scale for discrete INR steps
                                  }}
                                  transition={isGlitched ? { duration: 0.2 } : { type: "spring", stiffness: 300, damping: 20 }}
                                  style={{ 
                                    filter: 'drop-shadow(0 0 5px #ff00ff) drop-shadow(0 0 15px #ff00ff) drop-shadow(0 0 10px rgba(255, 0, 255, 0.5))' 
                                  }}
                                  className="inline-block text-4xl lg:text-[clamp(2.5rem,5vw,5rem)] font-black text-cyber-pink italic uppercase leading-none whitespace-nowrap"
                                >
                                  {renderBudgetWithHierarchy(budgetDisplay)}
                                </motion.div>
                              </div>
                            </div>
                            <Slider
                              value={budget}
                              max={currency === 'USD' ? 100 : 6}
                              step={currency === 'USD' ? 10 : 1}
                              onValueChange={setBudget}
                              className="py-4 cursor-pointer relative z-30"
                            />
                          </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6 lg:space-y-8 flex flex-col h-full">
                          <AnimatePresence>
                            {(currency === 'USD' ? budget[0] >= 20 : budget[0] >= 2) && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                className="space-y-3 lg:space-y-4 overflow-hidden"
                              >
                                <div className="flex items-center gap-2 lg:gap-3">
                                  <Label htmlFor="launchDate" className="text-lg lg:text-xl font-black uppercase italic text-black flex items-center gap-2">
                                    <Target className="h-4 w-4 lg:h-5 lg:w-5 text-cyber-pink" />
                                    Target Launch Date
                                  </Label>
                                  <span className="text-[8px] lg:text-[10px] font-black text-destructive animate-pulse cyber-text-glow uppercase">期限 // DEADLINE</span>
                                </div>
                                <Input 
                                  id="launchDate" 
                                  name="launchDate" 
                                  type="date" 
                                  className="h-12 lg:h-16 border-2 lg:border-4 border-black rounded-none bg-white text-black font-black italic text-lg lg:text-xl focus:border-cyber-cyan focus:bg-cyber-yellow" 
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <div className="space-y-3 lg:space-y-4 flex-grow flex flex-col">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2 lg:gap-3">
                                <Label htmlFor="message" className="text-lg lg:text-xl font-black uppercase italic text-black">Mission Brief</Label>
                                <span className="text-[8px] lg:text-[10px] font-black text-destructive animate-pulse cyber-text-glow uppercase">ブリーフ // BRIEF</span>
                              </div>
                              <Button
                                type="button"
                                onClick={handleReviewWithAI}
                                disabled={reviewing || !message.trim()}
                                className="bg-black text-cyber-cyan border-2 lg:border-4 border-black font-black uppercase text-[8px] lg:text-[10px] h-8 lg:h-9 rounded-none hover:bg-cyber-pink hover:text-white transition-all shadow-manga"
                              >
                                {reviewing ? <Loader2 className="h-3 w-3 lg:h-4 lg:w-4 animate-spin" /> : <Wand2 className="h-3 w-3 lg:h-4 lg:w-4" />}
                                NEURAL.AUDIT
                              </Button>
                            </div>
                            <Textarea
                              id="message"
                              name="message"
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder="DEFINE_OBJECTIVES_OPERATOR..."
                              required
                              rows={5}
                              className="flex-grow border-2 lg:border-4 border-black rounded-none bg-white text-black font-bold italic text-lg lg:text-xl focus:border-cyber-cyan focus:ring-0 transition-all focus:bg-cyber-yellow placeholder:text-black/10 min-h-[120px] lg:min-h-[160px]"
                            />
                            {confirmedReview && (
                              <motion.p 
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                className="text-[8px] lg:text-[10px] text-cyber-pink font-black flex items-center gap-2 uppercase italic cyber-text-glow mt-2"
                              >
                                <CheckCircle2 className="h-3 w-3 lg:h-4 lg:w-4" /> DATA_OPTIMIZED_FOR_AI_PROCESSING
                              </motion.p>
                            )}
                          </div>
                        </div>

                        {/* Bottom Full-Width CTA */}
                        <div className="col-span-full pt-4">
                          <motion.div 
                            whileHover={{ scale: 1.01 }} 
                            whileTap={{ scale: 0.98 }}
                            className="relative group/btn"
                          >
                            <Button
                              type="submit"
                              disabled={loading}
                              className="w-full h-16 lg:h-24 text-xl lg:text-3xl bg-cyber-pink text-white border-[4px] lg:border-[6px] border-black shadow-manga hover:shadow-manga-hover rounded-none font-black italic uppercase transition-all group-hover/btn:animate-glitch font-industrial relative overflow-hidden"
                            >
                              <span className="relative z-10 flex items-center justify-center gap-4 lg:gap-6">
                                TRANSMIT INQUIRY
                                <Send className="h-6 w-6 lg:h-10 lg:w-10" />
                              </span>
                              <motion.div 
                                className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" 
                              />
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
        <DialogContent className="bg-white border-[6px] lg:border-[8px] border-black max-w-2xl text-black rounded-none p-6 lg:p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <DialogHeader className="mb-6 lg:mb-8">
            <DialogTitle className="text-3xl lg:text-5xl font-black italic uppercase flex items-center gap-3 lg:gap-4 font-industrial">
              <Bot className="text-cyber-pink h-12 w-12 lg:h-16 lg:w-16" />
              PM.Neural_Audit
            </DialogTitle>
            <DialogDescription className="text-black font-bold text-lg lg:text-xl uppercase italic border-b-2 lg:border-b-4 border-black pb-2 lg:pb-4">
              MISSION_PARAMETERS_INTERPRETED_BY_CENTRAL_INTEL.
            </DialogDescription>
          </DialogHeader>

          {aiReview && (
            <div className="space-y-4 lg:space-y-8 my-4 lg:my-6">
              <div className="grid gap-4 lg:gap-6">
                <div className="bg-cyber-cyan/10 p-4 lg:p-6 border-2 lg:border-4 border-black relative">
                  <h4 className="text-black font-black uppercase text-[8px] lg:text-xs italic tracking-widest mb-1 lg:mb-2 bg-cyber-cyan inline-block px-2 border border-black">Core Objective</h4>
                  <p className="text-lg lg:text-xl font-bold italic leading-tight">{aiReview.coreObjective}</p>
                </div>
                <div className="bg-cyber-pink/10 p-4 lg:p-6 border-2 lg:border-4 border-black relative">
                  <h4 className="text-black font-black uppercase text-[8px] lg:text-xs italic tracking-widest mb-1 lg:mb-2 bg-cyber-pink text-white inline-block px-2 border border-black">Technical Requirements</h4>
                  <p className="text-lg lg:text-xl font-bold italic leading-tight">{aiReview.technicalRequirements}</p>
                </div>
                <div className="bg-cyber-yellow/10 p-4 lg:p-6 border-2 lg:border-4 border-black relative">
                  <h4 className="text-black font-black uppercase text-[8px] lg:text-xs italic tracking-widest mb-1 lg:mb-2 bg-cyber-yellow inline-block px-2 border border-black">Value Proposition</h4>
                  <p className="text-lg lg:text-xl font-bold italic leading-tight">{aiReview.valueProposition}</p>
                </div>
              </div>
              <motion.p 
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-center italic text-cyber-pink font-black text-xl lg:text-2xl cyber-text-glow uppercase font-industrial"
              >
                {aiReview.confirmationQuestion}
              </motion.p>
            </div>
          )}

          <DialogFooter className="flex flex-col sm:flex-row gap-4 lg:gap-6">
            <Button 
              variant="outline" 
              onClick={() => setIsReviewModalOpen(false)}
              className="h-14 lg:h-20 flex-1 rounded-none border-2 lg:border-4 border-black text-black font-black uppercase italic text-lg lg:text-xl hover:bg-black hover:text-white transition-all"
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
              className="h-14 lg:h-20 flex-1 bg-cyber-cyan text-black border-2 lg:border-4 border-black font-black uppercase italic text-lg lg:text-xl hover:bg-cyber-pink hover:text-white transition-all shadow-manga"
            >
              Sync & Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
