"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReality } from "./reality-context";
import { Sword, Briefcase, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export function RealityToggle() {
  const { isAnime, toggleReality } = useReality();

  return (
    <div className="flex items-center gap-3">
      <span className={cn(
        "text-[8px] font-black uppercase tracking-widest transition-colors",
        isAnime ? "text-cyber-pink" : "text-muted-foreground"
      )}>
        Anime
      </span>
      <button
        onClick={toggleReality}
        className={cn(
          "relative w-14 h-7 rounded-full transition-all duration-300 flex items-center p-1",
          isAnime 
            ? "bg-black border-2 border-cyber-pink shadow-[0_0_10px_rgba(255,0,255,0.3)]" 
            : "bg-slate-800 border-2 border-emerald-500/50"
        )}
      >
        <motion.div
          animate={{ x: isAnime ? 0 : 28 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={cn(
            "w-5 h-5 rounded-full flex items-center justify-center shadow-lg",
            isAnime ? "bg-cyber-pink" : "bg-emerald-500"
          )}
        >
          {isAnime ? (
            <Eye className="w-3 h-3 text-white" />
          ) : (
            <Briefcase className="w-3 h-3 text-slate-900" />
          )}
        </motion.div>
      </button>
      <span className={cn(
        "text-[8px] font-black uppercase tracking-widest transition-colors",
        !isAnime ? "text-emerald-500" : "text-muted-foreground"
      )}>
        Corp
      </span>
    </div>
  );
}