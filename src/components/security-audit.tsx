"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useFirestore, useUser } from "@/firebase";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { ShieldCheck, Lock, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { motion, AnimatePresence } from "framer-motion";

/**
 * @fileOverview SecurityAudit component
 * Provides a temporary debug tool to verify that Firestore Security Rules 
 * are correctly blocking unauthorized read access to the projectInquiries collection.
 */
export function SecurityAudit() {
  const { user, isUserLoading } = useUser();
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
            <Alert className="bg-emerald-500/20 border-emerald-500/50 text-emerald-400 w-72 shadow-2xl backdrop-blur-xl rounded-2xl">
              <ShieldCheck className="h-5 w-5" />
              <AlertTitle className="font-bold tracking-tight">Shield Verified</AlertTitle>
              <AlertDescription className="text-xs opacity-80">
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
              className="bg-slate-900/80 border-primary/30 text-primary-foreground hover:bg-slate-800 gap-2 rounded-full h-12 px-6 shadow-xl backdrop-blur-md group"
            >
              {status === "testing" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                  <span>Auditing...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 text-primary group-hover:text-accent transition-colors" />
                  <span className="font-bold uppercase text-[10px] tracking-widest">Run Security Audit</span>
                </>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
