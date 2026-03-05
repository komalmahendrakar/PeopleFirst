
"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { submitInquiry, reviewBriefAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Bot, Send, Target, Zap, Terminal, Wand2, Shield, Calendar as CalendarIcon, Check } from "lucide-react";
import { useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReality } from "./reality-context";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Currency = 'USD' | 'INR';

/**
 * Manga Impact Frame Component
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
  const { isAnime } = useReality();
  const { toast } = useToast();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  
  const [currency, setCurrency] = useState<Currency>('USD');
  const [budget, setBudget] = useState([10]);
  const [isGlitched, setIsGlitched] = useState(false);
  const [flashKatakana, setFlashKatakana] = useState(false);
  
  const [message, setMessage] = useState("");
  const [showImpact, setShowImpact] = useState(false);
  const [date, setDate] = useState<Date | undefined>();
  const [showCheck, setShowCheck] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const getBudgetDisplay = () => {
    const val = budget[0];
    if (currency === 'USD') {
      return val >= 100 ? '$100k+' : `$${val}k - $${val + 10}k`;
    } else {
      const inrSteps = ['₹0 - 50K', '₹50K - 1L', '₹1L - 3L', '₹3L - 5L', '₹5L - 10L', '₹10L - 20L', '₹20L+'];
      return inrSteps[Math.min(val, inrSteps.length - 1)];
    }
  };

  const budgetDisplay = getBudgetDisplay();

  const handleCurrencyToggle = (newCurrency: Currency) => {
    if (currency === newCurrency) return;
    setIsGlitched(true);
    setFlashKatakana(true);
    setCurrency(newCurrency);
    setBudget([0]);
    setTimeout(() => setIsGlitched(false), 200);
    setTimeout(() => setFlashKatakana(false), 800);
  };

  const renderBudgetWithHierarchy = (text: string) => {
    return (
      <span className="inline-flex items-center justify-center font-industrial tabular-nums">
        {text.split('').map((char, i) => {
          if (char === '₹' || char === '$') return <span key={i} className="text-[0.5em] align-top mt-2 md:mt-4 mr-1">{char}</span>;
          if (char === 'K' || char === 'L' || char === '+') return <span key={i} className="text-[0.6em] ml-0.5">{char}</span>;
          if (char === ' ' || char === '-') return <span key={i} className="mx-1 opacity-50">{char}</span>;
          return <span key={i}>{char}</span>;
        })}
      </span>
    );
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isAnime) {
      setShowImpact(true);
      setTimeout(() => setShowImpact(false), 600);
    }
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    formData.set("budget", budgetDisplay);
    formData.set("message", message);
    formData.set("launchDate", date ? format(date, "yyyy-MM-dd") : "Not specified");
    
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
        preferredLaunchDate: formData.get("launchDate") as string
      };
      const docRef = doc(db, "projectInquiries", inquiryId);
      setDocumentNonBlocking(docRef, inquiryData, { merge: true });
      setSubmitted(true);
      setAiResult(res.analysis);
      toast({ title: isAnime ? "TRANSMISSION COMPLETE" : "REQUEST RECEIVED", description: "Our team will review your requirements shortly." });
    } else {
      toast({ variant: "destructive", title: "ERROR", description: "Please try again." });
    }
    setLoading(false);
  }

  const SuccessView = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "max-w-2xl mx-auto p-6 lg:p-10",
        isAnime ? "manga-card bg-cyber-cyan border-[6px] border-black shadow-[12px_12px_0px_0px_rgba(236,72,153,1)]" : "bg-slate-800 border border-emerald-500/20 rounded-2xl"
      )}
    >
      <div className={cn(
        "p-6 lg:p-8 text-center space-y-6 lg:space-y-8 relative overflow-hidden",
        isAnime ? "bg-white border-4 border-black halftone-bg" : ""
      )}>
        <motion.div animate={isAnime ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}>
          <Target className={cn("h-16 w-16 lg:h-24 lg:w-24 mx-auto", isAnime ? "text-cyber-pink" : "text-emerald-500")} />
        </motion.div>
        <div className="space-y-2">
          <h3 className={cn("text-3xl lg:text-5xl font-black uppercase font-industrial", !isAnime && "font-sans tracking-tight")}>
            {isAnime ? "MISSION LOGGED" : "PROJECT INITIATED"}
          </h3>
          <p className={cn("text-base lg:text-xl font-bold uppercase", isAnime ? "italic" : "font-sans normal-case text-slate-400")}>
            {isAnime ? "Initial routing confirmed." : "Your request has been prioritized for technical review."}
          </p>
        </div>
        {aiResult && (
          <div className={cn("p-4 lg:p-6 text-left", isAnime ? "bg-black text-white border-4 border-cyber-cyan" : "bg-slate-900 border border-emerald-500/10 rounded-xl")}>
            <div className="flex items-center gap-2 lg:gap-3 mb-4">
              {isAnime ? <Terminal className="h-6 w-6 text-cyber-cyan" /> : <Bot className="h-6 w-6 text-emerald-500" />}
              <p className={cn("font-black text-lg italic uppercase font-industrial", !isAnime && "font-sans not-italic text-emerald-500")}>
                {isAnime ? "ROUTING_LOG.EXE" : "AI ANALYSIS"}
              </p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className={cn("text-[8px] lg:text-[10px] uppercase font-black", isAnime ? "text-cyber-cyan" : "text-emerald-500")}>CATEGORY</p>
                  <p className={cn("font-black text-base lg:text-lg", isAnime ? "italic" : "font-sans")}>{aiResult.category}</p>
                </div>
                <div className="space-y-1">
                  <p className={cn("text-[8px] lg:text-[10px] uppercase font-black", isAnime ? "text-cyber-cyan" : "text-emerald-500")}>TEAM_UNIT</p>
                  <p className={cn("font-black text-base lg:text-lg", isAnime ? "italic" : "font-sans")}>{aiResult.recommendedTeam}</p>
                </div>
              </div>
            </div>
          </div>
        )}
        <Button onClick={() => setSubmitted(false)} className={cn("rounded-none font-black uppercase h-14 px-8", isAnime ? "bg-cyber-pink text-white border-4 border-black italic" : "bg-emerald-600 text-white font-sans")}>
          {isAnime ? "Initialize New Mission" : "Submit Another Request"}
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section id="start-project" className={cn("py-16 lg:py-24 relative overflow-hidden", isAnime ? "bg-background halftone-bg" : "bg-slate-900")}>
      <ImpactFrame active={showImpact} />
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {submitted ? <SuccessView key="success" /> : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto">
              <div className="text-center mb-10 lg:mb-12 space-y-4">
                <span className={cn("text-xs lg:text-sm font-black tracking-[0.4em] uppercase", isAnime ? "text-cyber-pink" : "text-emerald-500 font-sans")}>
                  {isAnime ? "MISSION START // ミッション" : "STRATEGIC PARTNERSHIP"}
                </span>
                <h2 className={cn("text-[clamp(2.5rem,7vw,4.5rem)] font-black italic tracking-tighter uppercase text-white font-industrial [text-shadow:4px_4px_0px_#000]", !isAnime && "font-sans not-italic [text-shadow:none]")}>
                  {isAnime ? <>Enter the <span className="text-cyber-cyan">Brief</span></> : <>Submit Your <span className="text-emerald-500">Proposal</span></>}
                </h2>
              </div>
              <form onSubmit={handleSubmit} className={cn("relative transition-all duration-500", isAnime ? "manga-card bg-cyber-cyan p-0.5 lg:p-1 border-[6px] border-black shadow-[12px_12px_0px_0px_rgba(236,72,153,1)]" : "bg-slate-800 border border-emerald-500/10 rounded-2xl p-8")}>
                <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10", isAnime ? "bg-white border-4 border-black p-6 lg:p-10 halftone-bg" : "")}>
                  {/* Left Column */}
                  <div className="space-y-6 lg:space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Label className={cn("text-xl font-black uppercase italic", !isAnime && "text-white not-italic font-sans text-sm")}>
                          {isAnime ? "Operator Name" : "Point of Contact"}
                        </Label>
                        {isAnime && <span className="text-[10px] font-black text-destructive animate-pulse uppercase">名前 // NAME</span>}
                      </div>
                      <Input name="name" required className={cn("h-16 rounded-none", isAnime ? "border-4 border-black bg-white text-black font-black italic text-xl focus:bg-cyber-yellow" : "bg-slate-900 border-slate-700 text-white rounded-lg")} />
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Label className={cn("text-xl font-black uppercase italic", !isAnime && "text-white not-italic font-sans text-sm")}>
                          {isAnime ? "Guild / Company" : "Organization"}
                        </Label>
                        {isAnime && <span className="text-[10px] font-black text-destructive animate-pulse uppercase">ギルド // GUILD</span>}
                      </div>
                      <Input name="company" required className={cn("h-16 rounded-none", isAnime ? "border-4 border-black bg-white text-black font-black italic text-xl focus:bg-cyber-yellow" : "bg-slate-900 border-slate-700 text-white rounded-lg")} />
                    </div>
                    <div className="space-y-6">
                      <div className="flex justify-between items-center w-full">
                        <div className="flex items-center gap-3">
                          <Label className={cn("text-xl font-black uppercase italic", !isAnime && "text-white not-italic font-sans text-sm")}>
                            {isAnime ? "Credits / Budget" : "Investment Range"}
                          </Label>
                          {isAnime && (
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black text-destructive uppercase tracking-widest animate-pulse">
                                {flashKatakana ? "通貨" : "予算"} // {flashKatakana ? "CURRENCY" : "BUDGET"}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className={cn("flex border-2", isAnime ? "border-black" : "border-slate-700 rounded-lg overflow-hidden")}>
                          {(['USD', 'INR'] as Currency[]).map((cur) => (
                            <button key={cur} type="button" onClick={() => handleCurrencyToggle(cur)} className={cn("px-3 py-1 text-[10px] font-black transition-all", currency === cur ? (isAnime ? "bg-black text-cyber-pink shadow-[0_0_10px_rgba(255,0,255,0.4)]" : "bg-emerald-600 text-white") : "bg-transparent text-slate-400")}>{cur}</button>
                          ))}
                        </div>
                      </div>
                      <div className="text-center h-24 flex items-center justify-center">
                        <motion.div animate={isGlitched ? { x: [-3, 3, 0] } : {}} className={cn("text-4xl lg:text-6xl font-black italic leading-none", isAnime ? "text-cyber-pink pink-text-glow" : "text-white not-italic font-sans")}>
                          {renderBudgetWithHierarchy(budgetDisplay)}
                        </motion.div>
                      </div>
                      <Slider value={budget} max={currency === 'USD' ? 100 : 6} step={currency === 'USD' ? 10 : 1} onValueChange={setBudget} className="py-4" />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-8 flex flex-col h-full">
                    {/* Tactical Calendar Field */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Label className={cn("text-xl font-black uppercase italic", !isAnime && "text-white not-italic font-sans text-sm")}>
                          {isAnime ? "Target Launch" : "Launch Timeline"}
                        </Label>
                        {isAnime && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-destructive animate-pulse uppercase">開始日 // START DATE</span>
                            <AnimatePresence>
                              {showCheck && (
                                <motion.span
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1.2, opacity: 1 }}
                                  exit={{ scale: 0, opacity: 0 }}
                                  className="text-emerald-500 cyber-text-glow"
                                >
                                  <Check className="h-4 w-4" />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>
                      <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full h-16 rounded-none justify-start text-left font-black italic text-xl px-4",
                              isAnime 
                                ? "border-4 border-black bg-white text-black hover:bg-cyber-yellow" 
                                : "bg-slate-900 border-slate-700 text-white rounded-lg hover:bg-slate-800",
                              !date && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-3 h-5 w-5" />
                            {date ? format(date, "PPP") : (isAnime ? "SELECT TIMELINE" : "Pick a date")}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent 
                          className={cn(
                            "w-auto p-0 z-50 backdrop-blur-md",
                            isAnime ? "border-4 border-black rounded-none shadow-manga bg-white" : "rounded-xl border border-emerald-500/20 bg-slate-900"
                          )} 
                          align="start"
                        >
                          <div className="p-4 flex flex-col items-center">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={(newDate) => {
                                if (newDate) {
                                  setDate(newDate);
                                  setShowCheck(true);
                                  setTimeout(() => setShowCheck(false), 2000);
                                }
                              }}
                              initialFocus
                              className={cn(isAnime ? "text-black" : "text-white")}
                            />
                            <Button 
                              onClick={() => setIsCalendarOpen(false)}
                              className={cn(
                                "mt-4 w-full rounded-none font-black uppercase italic",
                                isAnime ? "bg-black text-cyber-cyan border-2 border-black hover:bg-cyber-cyan hover:text-black" : "bg-emerald-600 text-white"
                              )}
                            >
                              Confirm Timeline
                            </Button>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-4 flex-grow flex flex-col">
                      <div className="flex items-center gap-3">
                        <Label className={cn("text-xl font-black uppercase italic", !isAnime && "text-white not-italic font-sans text-sm")}>
                          {isAnime ? "Mission Brief" : "Project Requirements"}
                        </Label>
                        {isAnime && <span className="text-[10px] font-black text-destructive animate-pulse uppercase">ブリーフ // BRIEF</span>}
                      </div>
                      <Textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} className={cn("flex-grow rounded-none min-h-[150px]", isAnime ? "border-4 border-black bg-white text-black font-bold italic text-xl focus:bg-cyber-yellow" : "bg-slate-900 border-slate-700 text-white rounded-lg")} />
                    </div>

                    <div className="col-span-full pt-4">
                      <Button type="submit" disabled={loading} className={cn("w-full h-16 lg:h-24 text-xl lg:text-3xl font-black italic uppercase transition-all rounded-none font-industrial relative overflow-hidden", isAnime ? "bg-cyber-pink text-white border-[6px] border-black shadow-manga hover:shadow-manga-hover animate-glitch" : "bg-emerald-600 text-white font-sans not-italic hover:bg-emerald-500")}>
                        <span className="relative z-10 flex items-center justify-center gap-4">
                          {isAnime ? "TRANSMIT INQUIRY" : "SUBMIT PROPOSAL"}
                          <Send className="h-6 w-6 lg:h-10 lg:w-10" />
                        </span>
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
