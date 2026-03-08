"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useFirestore, useUser } from "@/firebase";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { ShieldCheck, Lock, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { motion, AnimatePresence } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

/**
 * @fileOverview SecurityAudit component
 * Provides a temporary debug tool to verify that Firestore Security Rules 
 * are correctly blocking unauthorized read access to the projectInquiries collection.
 */
export function SecurityAudit() {
  const { user, isUserLoading } = useUser();
  const { isAnime } = useReality();
  const db = useFirestore();
  const [status, setStatus] = useState<"idle" | "testing" | "verified" | "failed">("idle");

  const runAudit = async () => {
    if (user) return; // Audit is designed for unauthenticated state verification

    setStatus("testing");

    try {
      // Attempt a restricted read operation
      const q = query(collection(db, "projectInquiries"), limit(1));
      await getDocs(q);

      // If we reach here while logged out, it means the rules didn't block us
      setStatus("failed");
    } catch (e: any) {
      // We expect a 'permission-denied' error (code 403 / permission-denied)
      // Check for code 'permission-denied' or the standard message
      if (e.code === "permission-denied" || e.message?.toLowerCase().includes("insufficient permissions")) {
        setStatus("verified");
      } else {
        console.error("Audit encountered an unexpected error:", e);
        setStatus("failed");
      }
    }
  };

  // Do not show the audit tool if user is already authenticated or still loading
  if (isUserLoading || user) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence mode="wait">
        {status === "verified" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            key="verified"
          >
            <Alert className={cn(
              "w-72 shadow-2xl backdrop-blur-xl rounded-2xl",
              isAnime ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : "bg-white border-primary/20 text-slate-900"
            )}>
              <ShieldCheck className={cn("h-5 w-5", !isAnime && "text-primary")} />
              <AlertTitle className={cn("font-bold tracking-tight", !isAnime && "font-serif")}>Shield Verified</AlertTitle>
              <AlertDescription className={cn("text-xs opacity-80", !isAnime && "font-serif")}>
                Infrastructure Audit Passed: Unauthorized read attempts are correctly denied by RBAC rules.
              </AlertDescription>
            </Alert>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key="button"
          >
            <Button
              onClick={runAudit}
              disabled={status === "testing"}
              variant="outline"
              className={cn(
                "gap-2 rounded-full h-12 px-6 shadow-xl backdrop-blur-md group transition-all",
                isAnime ? "bg-slate-900/80 border-primary/30 text-primary-foreground hover:bg-slate-800" : "bg-white border-primary/20 text-slate-900 hover:bg-slate-50 font-serif"
              )}
            >
              {status === "testing" ? (
                <>
                  <Loader2 className={cn("h-4 w-4 animate-spin", isAnime ? "text-accent" : "text-primary")} />
                  <span>Auditing...</span>
                </>
              ) : (
                <>
                  <Lock className={cn("h-4 w-4 transition-colors", isAnime ? "text-primary group-hover:text-accent" : "text-primary")} />
                  <span className={cn("font-bold uppercase text-[10px] tracking-widest", !isAnime && "normal-case text-xs")}>
                    {isAnime ? "Run Security Audit" : "System Security Audit"}
                  </span>
                </>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
