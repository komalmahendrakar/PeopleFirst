"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { submitInquiry } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, Target, Zap, Terminal, AlertTriangle, RefreshCcw, Calendar as CalendarIcon, ShieldCheck } from "lucide-react";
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
 * Manga Impact Frame Component - Radial black/white flash
 */
const ImpactFrame = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1000] bg-white pointer-events-none flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)] opacity-30" />
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="scale-150">
          {[...Array(24)].map((_, i) => (
            <line
              key={i}
              x1="500" y1="500"
              x2={500 + Math.cos((i * 15) * Math.PI / 180) * 1200}
              y2={500 + Math.sin((i * 15) * Math.PI / 180) * 1200}
              stroke="black"
              strokeWidth="10"
            />
          ))}
        </svg>
        <motion.div
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: 2, opacity: 1 }}
          className="text-8xl lg:text-[12rem] font-black italic uppercase text-black z-10 font-industrial tracking-tighter"
        >
          SEND!!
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
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [aiResult, setAiResult] = useState<any>(null);
  const [errorDetails, setErrorDetails] = useState<{ message: string; code: string } | null>(null);

  const [currency, setCurrency] = useState<Currency>('USD');
  const [budget, setBudget] = useState([10]);
  const [message, setMessage] = useState("");
  const [showImpact, setShowImpact] = useState(false);
  const [date, setDate] = useState<Date | undefined>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const getBudgetDisplay = () => {
    const val = budget[0];
    if (currency === 'USD') {
      return val >= 100 ? '$100k+' : `$${val}k - $${val + 10}k`;
    } else {
      const inrSteps = ['₹0-50K', '₹50K-1L', '₹1L-3L', '₹3L-5L', '₹5L-10L', '₹10L-20L', '₹20L+'];
      return inrSteps[Math.min(val, inrSteps.length - 1)];
    }
  };

  const budgetDisplay = getBudgetDisplay();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isAnime) {
      setShowImpact(true);
      setTimeout(() => setShowImpact(false), 200);
    }
    setLoading(true);
    setStatus("idle");
    setErrorDetails(null);

    const formData = new FormData(event.currentTarget);
    formData.set("budget", budgetDisplay);
    formData.set("message", message);

    // Format launch date precisely for Firestore
    const formattedDate = date ? format(date, "yyyy-MM-dd") : "Not specified";
    formData.set("launchDate", formattedDate);

    try {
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
          preferredLaunchDate: formattedDate
        };

        // Collection Name Verification: 'projectInquiries' matches backend.json
        const docRef = doc(db, "projectInquiries", inquiryId);

        // Using setDocumentNonBlocking to avoid UI thread blocking while surfacing permission errors
        setDocumentNonBlocking(docRef, inquiryData, { merge: true });

        setStatus("success");
        setAiResult(res.analysis);
        toast({ title: isAnime ? "TRANSMISSION COMPLETE" : "REQUEST RECEIVED" });
      } else {
        setStatus("error");
        setErrorDetails({
          message: res.error || "Mission uplink failed.",
          code: String(res.code || "SYSTEM_ABORT")
        });
      }
    } catch (e: any) {
      console.error("Critical Submission Error:", e);
      setStatus("error");
      setErrorDetails({
        message: e.message || "Unknown terminal error.",
        code: "UNCAUGHT_EXCEPTION"
      });
    } finally {
      setLoading(false);
    }
  }

  const SuccessView = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "max-w-2xl mx-auto p-6 lg:p-10",
        isAnime ? "border-[6px] border-black bg-cyber-cyan shadow-[12px_12px_0px_0px_rgba(236,72,153,1)]" : "bg-white border border-primary/20 rounded-2xl shadow-xl"
      )}
    >
      <div className={cn(
        "p-8 text-center space-y-8 relative overflow-hidden",
        isAnime ? "bg-white border-4 border-black halftone-bg" : ""
      )}>
        <Target className={cn("h-16 w-16 lg:h-24 lg:w-24 mx-auto", isAnime ? "text-cyber-pink" : "text-emerald-500")} />
        <div className="space-y-2">
          <h3 className={cn("text-3xl lg:text-5xl font-black uppercase font-industrial", !isAnime && "font-serif tracking-tight text-slate-900")}>
            {isAnime ? "MISSION LOGGED" : "PROJECT INITIATED"}
          </h3>
          <p className={cn("text-base lg:text-xl font-bold uppercase italic", !isAnime && "font-serif normal-case text-slate-600 not-italic")}>
            Initial routing confirmed.
          </p>
        </div>
        {aiResult && (
          <div className={cn("p-6 text-left", isAnime ? "bg-black text-white border-4 border-cyber-cyan" : "bg-slate-50 border border-primary/10 rounded-xl")}>
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="h-6 w-6 text-cyber-cyan" />
              <p className="font-black text-lg italic uppercase font-industrial">ROUTING_LOG.EXE</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-cyber-cyan">CATEGORY</p>
                <p className="font-black text-lg italic">{aiResult.category}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-cyber-cyan">TEAM_UNIT</p>
                <p className="font-black text-lg italic">{aiResult.recommendedTeam}</p>
              </div>
            </div>
          </div>
        )}
        <Button onClick={() => setStatus("idle")} className={cn("rounded-none font-black uppercase h-14 px-8", isAnime ? "bg-cyber-pink text-white border-4 border-black italic" : "bg-primary text-white font-serif hover:bg-primary/90 transition-all")}>
          New Mission
        </Button>
      </div>
    </motion.div>
  );

  const FailureView = () => (
    <motion.div
      initial={{ opacity: 0, x: [-10, 10, -5, 5, 0] }}
      animate={{ opacity: 1 }}
      className={cn(
        "max-w-2xl mx-auto p-6 lg:p-10",
        isAnime ? "border-[6px] border-black bg-destructive shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]" : "bg-destructive/10 border border-destructive/50 rounded-2xl"
      )}
    >
      <div className={cn(
        "p-8 text-center space-y-6 relative overflow-hidden",
        isAnime ? "bg-black text-white border-4 border-white animate-glitch" : ""
      )}>
        <AlertTriangle className="h-16 w-16 mx-auto text-destructive" />
        <div className="space-y-2">
          <h3 className="text-3xl font-black uppercase italic font-industrial text-destructive">MISSION ABORTED</h3>
          <p className="text-sm font-mono opacity-70">CRITICAL_SYSTEM_FAILURE // 致命的なエラー</p>
        </div>

        <div className="p-4 bg-white/5 border-l-4 border-destructive text-left font-mono">
          <p className="text-[10px] uppercase text-destructive font-black mb-1">ERROR_CODE: {errorDetails?.code}</p>
          <p className="text-sm leading-tight italic">{errorDetails?.message}</p>
        </div>

        <Button
          onClick={() => setStatus("idle")}
          className={cn(
            "w-full rounded-none font-black uppercase h-14 flex items-center gap-2",
            isAnime ? "bg-white text-black border-4 border-black hover:bg-destructive hover:text-white" : "bg-destructive text-white"
          )}
        >
          <RefreshCcw className="h-4 w-4" />
          RETRY TRANSMISSION
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section id="start-project" className={cn("py-16 lg:py-24 relative overflow-hidden", isAnime ? "bg-background halftone-bg" : "bg-white")}>
      <ImpactFrame active={showImpact} />
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {status === "success" ? <SuccessView key="success" /> :
            status === "error" ? <FailureView key="failure" /> : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto">
                <div className="text-center mb-10 space-y-4">
                  <span className={cn("text-xs font-black tracking-[0.4em] uppercase", isAnime ? "text-cyber-pink" : "text-primary font-serif font-bold")}>
                    MISSION START // ミッション
                  </span>
                  <h2 className={cn("text-[clamp(2.25rem,6vw,3.75rem)] font-black italic tracking-tighter uppercase text-white font-industrial [text-shadow:4px_4px_0px_#000]", !isAnime && "[text-shadow:none] not-italic text-slate-900 font-serif font-bold tracking-tight")}>
                    {isAnime ? <>Enter the <span className="text-cyber-cyan">Brief</span></> : <>Submit Your <span className="text-primary">Proposal</span></>}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className={cn(
                  "relative max-h-[750px] lg:max-h-[650px] overflow-hidden group",
                  isAnime ? "border-[6px] border-black bg-white shadow-[12px_12px_0px_0px_rgba(236,72,153,1)] halftone-bg" : "bg-white border border-primary/20 rounded-2xl p-8 shadow-2xl"
                )}>
                  {/* HUD Scanline Overlay */}
                  {isAnime && (
                    <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.03]">
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] animate-pulse" />
                    </div>
                  )}

                  <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10", isAnime ? "p-6 lg:p-8" : "")}>
                    {/* Left Column */}
                    <div className="space-y-4 lg:space-y-6">
                      <div className="space-y-2">
                        <Label className={cn("text-sm font-black uppercase italic flex items-center gap-2", !isAnime && "not-italic text-slate-400")}>
                          {isAnime && <Terminal className="h-3 w-3 text-cyber-cyan" />}
                          {isAnime ? "Operator Name" : "Point of Contact"}
                        </Label>
                        <Input name="name" required placeholder="J. DOE" className={cn(
                          "h-12 rounded-none transition-all",
                          isAnime ? "border-4 border-black bg-white text-black font-black italic text-lg focus:border-cyber-cyan focus:bg-cyber-cyan/5" : "bg-slate-50 border-slate-200 text-slate-900 font-serif focus:border-primary/50 focus:bg-white"
                        )} />
                      </div>
                      <div className="space-y-2">
                        <Label className={cn("text-sm font-black uppercase italic flex items-center gap-2", !isAnime && "not-italic text-slate-400")}>
                          {isAnime && <Terminal className="h-3 w-3 text-cyber-cyan" />}
                          {isAnime ? "Guild / Company" : "Organization"}
                        </Label>
                        <Input name="company" required placeholder="GUILD_V1" className={cn(
                          "h-12 rounded-none transition-all",
                          isAnime ? "border-4 border-black bg-white text-black font-black italic text-lg focus:border-cyber-cyan focus:bg-cyber-cyan/5" : "bg-slate-50 border-slate-200 text-slate-900 font-serif focus:border-primary/50 focus:bg-white"
                        )} />
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <Label className={cn("text-sm font-black uppercase italic flex flex-col", !isAnime && "not-italic text-slate-400")}>
                            {isAnime && <span className="text-[8px] text-destructive mb-1">[ ESTIMATED CREDITS ]</span>}
                            <span>{isAnime ? "Credits / Budget" : "Investment Range"}</span>
                          </Label>
                          <div className={cn("flex border-2", isAnime ? "border-black" : "border-slate-200 rounded-lg overflow-hidden")}>
                            {(['USD', 'INR'] as Currency[]).map((cur) => (
                              <button key={cur} type="button" onClick={() => setCurrency(cur)} className={cn("px-2 py-0.5 text-[10px] font-black", currency === cur ? (isAnime ? "bg-black text-cyber-pink" : "bg-primary text-white") : "bg-transparent text-slate-400 font-serif")}>{cur}</button>
                            ))}
                          </div>
                        </div>
                        <div className="text-center h-16 flex flex-col items-center justify-center">
                          <div className={cn("text-[clamp(1.5rem,4vw,3rem)] font-black italic leading-none", isAnime ? "text-cyber-pink pink-text-glow" : "text-white not-italic font-sans")}>
                            {budgetDisplay}
                          </div>
                        </div>
                        <Slider value={budget} max={currency === 'USD' ? 100 : 6} step={currency === 'USD' ? 10 : 1} onValueChange={setBudget} className="py-2" />
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4 lg:space-y-6 flex flex-col h-full">
                      <div className="space-y-2">
                        <Label className={cn("text-sm font-black uppercase italic flex items-center gap-2", !isAnime && "not-italic text-slate-400")}>
                          {isAnime && <Terminal className="h-3 w-3 text-cyber-cyan" />}
                          {isAnime ? "Target Launch" : "Launch Timeline"}
                        </Label>
                        <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className={cn(
                              "w-full h-12 rounded-none justify-start text-left font-black italic text-lg px-4",
                              isAnime ? "border-4 border-black bg-white text-black hover:bg-cyber-cyan/10" : "bg-slate-50 border-slate-200 text-slate-900 font-serif not-italic hover:bg-white"
                            )}>
                              <CalendarIcon className="mr-3 h-4 w-4" />
                              {date ? format(date, "PPP") : "SELECT TIMELINE"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className={cn(
                            "w-auto p-0 z-[100] backdrop-blur-2xl rounded-none shadow-2xl",
                            isAnime ? "bg-black/90 border-4 border-cyber-pink shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]" : "bg-white border border-primary/20"
                          )}>
                            <div className="flex flex-col">
                              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                              <div className={cn("p-4 border-t", isAnime ? "border-white/10 bg-black/40" : "border-slate-100 bg-slate-50")}>
                                <Button
                                  onClick={() => setIsCalendarOpen(false)}
                                  className={cn(
                                    "w-full h-12 font-black uppercase italic rounded-none transition-all group overflow-hidden",
                                    isAnime
                                      ? "bg-[#39FF14] text-black border-4 border-black hover:animate-[wiggle_0.1s_infinite] shadow-manga"
                                      : "bg-primary text-white font-serif not-italic font-bold"
                                  )}
                                >
                                  <span className="relative z-10 flex items-center gap-2">
                                    LOCK IN TIMELINE
                                    <ShieldCheck className="h-5 w-5" />
                                  </span>
                                </Button>
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2 flex-grow flex flex-col">
                        <Label className={cn("text-sm font-black uppercase italic flex items-center gap-2", !isAnime && "not-italic text-slate-400")}>
                          {isAnime && <Terminal className="h-3 w-3 text-cyber-cyan" />}
                          {isAnime ? "Mission Brief" : "Project Requirements"}
                        </Label>
                        <Textarea value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="DESCRIBE_OBJECTIVES..." className={cn(
                          "flex-grow rounded-none min-h-[100px] lg:min-h-[120px] resize-none transition-all",
                          isAnime ? "border-4 border-black bg-white text-black font-bold italic text-lg focus:border-cyber-cyan focus:bg-cyber-cyan/5" : "bg-slate-50 border-slate-200 text-slate-900 font-serif focus:border-primary/50 focus:bg-white"
                        )} />
                      </div>

                      <Button type="submit" disabled={loading} className={cn(
                        "w-full h-14 lg:h-16 text-xl font-black italic uppercase transition-all rounded-none relative overflow-hidden group/btn",
                        isAnime ? "bg-cyber-pink text-white border-4 border-black shadow-manga animate-glitch hover:bg-cyber-pink/90" : "bg-primary text-white font-serif not-italic font-bold shadow-lg hover:bg-primary/90 hover:scale-[1.02]"
                      )}>
                        {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                          <span className="flex items-center gap-3">
                            {isAnime ? "TRANSMIT INQUIRY" : "SUBMIT PROPOSAL"}
                            <Send className="h-5 w-5" />
                          </span>
                        )}
                      </Button>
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
