
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, Terminal, Zap, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";
import { RealityToggle } from "./reality-toggle";
import { useReality } from "./reality-context";

/**
 * High-Visibility Project Line COORDINATES
 */
const PhoneReadout = () => {
  const { isAnime } = useReality();
  return (
    <motion.a 
      href="tel:+919818339105" 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "text-2xl lg:text-3xl font-black italic tracking-tighter transition-all",
        isAnime ? "text-cyber-cyan cyber-text-glow" : "text-emerald-500 font-sans not-italic"
      )}
    >
      +91 9818 339105
    </motion.a>
  );
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { isAnime, toggleReality } = useReality();

  const adminRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "roles_admin", user.uid);
  }, [db, user]);

  const { data: adminRole } = useDoc(adminRef);

  // Tooltip Logic: Show only on first visit, auto-dismiss after 5s or on click
  useEffect(() => {
    const hasSeen = localStorage.getItem("has-seen-theme-tooltip");
    if (!hasSeen) {
      const timer = setTimeout(() => setShowTooltip(true), 1500); // Slight delay for entrance impact
      const autoDismiss = setTimeout(() => {
        setShowTooltip(false);
        localStorage.setItem("has-seen-theme-tooltip", "true");
      }, 6500);
      return () => {
        clearTimeout(timer);
        clearTimeout(autoDismiss);
      };
    }
  }, []);

  useEffect(() => {
    if (showTooltip) {
      const handleGlobalClick = () => {
        setShowTooltip(false);
        localStorage.setItem("has-seen-theme-tooltip", "true");
      };
      window.addEventListener("click", handleGlobalClick);
      return () => window.removeEventListener("click", handleGlobalClick);
    }
  }, [showTooltip]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: isAnime ? "ARSENAL" : "SERVICES", href: "/#services" },
    { name: isAnime ? "MISSION" : "STRATEGY", href: "/#start-project" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        "h-20",
        scrolled 
          ? cn("bg-black/95 backdrop-blur-xl border-b-2", isAnime ? "border-cyber-cyan shadow-cyber-glow" : "border-emerald-500/20") 
          : "bg-black/60 backdrop-blur-md border-b border-white/5"
      )}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 relative" aria-label="Main Navigation">
        
        {/* Zone 1: Brand & Integrated Toggle (Left) */}
        <div className="flex items-center gap-4 shrink-0 relative">
          <RealityToggle />
          
          <div className="relative flex items-center">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleReality();
              }}
              className="flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 group text-left"
              aria-label="Toggle Reality Mode"
            >
              <div className="flex flex-col leading-none">
                <span className="text-xl lg:text-2xl font-black italic tracking-tighter text-white">PEOPLE</span>
                <span className={cn(
                  "text-xl lg:text-2xl font-black italic tracking-tighter transition-colors",
                  isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500"
                )}>FIRST</span>
              </div>

              {/* Pulsing Badge (Permanent Hint) */}
              <motion.div
                animate={{
                  boxShadow: isAnime 
                    ? ["0 0 0px #00ffff", "0 0 15px #00ffff", "0 0 0px #00ffff"]
                    : ["0 0 0px #10b981", "0 0 12px #10b981", "0 0 0px #10b981"],
                  scale: [1, 1.05, 1]
                }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className={cn(
                  "hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border-2 text-[9px] font-black uppercase tracking-widest transition-all",
                  isAnime 
                    ? "border-cyber-cyan text-cyber-cyan bg-cyan-400/5" 
                    : "border-emerald-500 text-emerald-500 bg-emerald-500/5"
                )}
              >
                {isAnime ? <Zap className="h-2.5 w-2.5 fill-current" /> : <RefreshCw className="h-2.5 w-2.5" />}
                {isAnime ? "PRO MODE" : "CYBER MODE"}
              </motion.div>
            </button>

            {/* First-Time Tooltip Arrow */}
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, x: 30, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  className="absolute left-full ml-6 z-50 pointer-events-none"
                >
                  <div className={cn(
                    "relative px-4 py-3 rounded-xl border-4 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl flex items-center gap-3 whitespace-nowrap",
                    isAnime ? "bg-black border-cyber-pink" : "bg-slate-900 border-emerald-500"
                  )}>
                    {/* Tooltip Arrow */}
                    <div className={cn(
                      "absolute right-full top-1/2 -translate-y-1/2 border-y-[10px] border-y-transparent border-r-[14px]",
                      isAnime ? "border-r-cyber-pink" : "border-r-emerald-500"
                    )} />
                    
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-[0.2em] italic",
                      isAnime ? "text-white" : "text-emerald-400"
                    )}>
                      New here? Click the logo to explore our {isAnime ? 'Professional' : 'Cyberpunk'} UI!
                    </span>
                    
                    <div className={cn(
                      "flex items-center justify-center w-5 h-5 rounded-full",
                      isAnime ? "bg-cyber-pink text-black" : "bg-emerald-500 text-black"
                    )}>
                      <Zap className="h-3 w-3 fill-current" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Zone 2: HUD Links (Center) */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-16">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-black uppercase tracking-[0.5em] transition-all hover:scale-110",
                isAnime ? "text-white hover:text-cyber-cyan cyber-text-glow" : "text-slate-300 hover:text-emerald-400 font-sans"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Zone 3: Direct Line & Auth (Right) */}
        <div className="hidden lg:flex shrink-0 items-center gap-8">
          <PhoneReadout />

          {user ? (
            <div className="flex items-center gap-4">
              {adminRole && (
                <Button asChild variant="ghost" className={cn(
                  "h-10 px-4 text-[10px] gap-2 font-black uppercase rounded-none",
                  isAnime ? "bg-cyber-cyan text-black border-2 border-black" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                )}>
                  <Link href="/admin">
                    <Terminal className="h-3 w-3" />
                    Admin
                  </Link>
                </Button>
              )}
              <Button 
                variant="outline" 
                onClick={() => signOut(auth)}
                className={cn(
                  "h-10 px-4 text-[10px] font-black uppercase rounded-none",
                  isAnime ? "border-2 border-white text-white" : "border-slate-700 text-slate-300"
                )}
              >
                Logout
              </Button>
            </div>
          ) : (
            <Button 
              asChild 
              className={cn(
                "h-10 px-6 text-xs font-black uppercase relative overflow-hidden group rounded-none min-w-[120px]",
                isAnime ? "bg-cyber-pink text-white border-2 border-black" : "bg-emerald-600 text-white"
              )}
            >
              <Link href="/login">
                {isAnime ? "Auth.Login" : "Portal"}
              </Link>
            </Button>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-4">
          <button 
            className={cn(
              "p-2",
              isAnime ? "text-white border-2 border-white" : "text-slate-300 border border-slate-700"
            )} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={cn(
              "lg:hidden absolute top-full left-0 right-0 overflow-hidden",
              isAnime ? "bg-black/95 border-b-4 border-cyber-cyan" : "bg-slate-900/95 border-b border-emerald-500/20"
            )}
          >
            <div className="flex flex-col gap-6 p-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-xl font-black uppercase italic",
                    isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-300 hover:text-emerald-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <PhoneReadout />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
