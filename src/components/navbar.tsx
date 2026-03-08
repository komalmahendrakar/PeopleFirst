"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Terminal, Zap, RefreshCw } from "lucide-react";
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
        isAnime ? "text-cyber-cyan cyber-text-glow" : "text-primary font-serif font-bold not-italic hover:text-primary/80"
      )}
    >
      +91 9818 339105
    </motion.a>
  );
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { isAnime, toggleReality } = useReality();

  const adminRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "roles_admin", user.uid);
  }, [db, user]);

  const { data: adminRole } = useDoc(adminRef);

  // Periodically show/hide the theme hint message
  useEffect(() => {
    // Initial entrance delay
    const initialTimer = setTimeout(() => setShowMessage(true), 2000);

    // Periodically toggle visibility (show for 6s, hide for 10s)
    let isShowing = true;
    const interval = setInterval(() => {
      isShowing = !isShowing;
      setShowMessage(isShowing);
    }, isShowing ? 6000 : 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);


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
        "h-24",
        scrolled
          ? cn("backdrop-blur-xl border-b-2", isAnime ? "bg-black/95 border-cyber-cyan shadow-cyber-glow" : "bg-white/95 border-primary/20 shadow-sm")
          : cn("backdrop-blur-md border-b", isAnime ? "bg-black/60 border-white/5" : "bg-white/60 border-slate-200/50")
      )}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 relative" aria-label="Main Navigation">

        {/* Zone 1: Theme Toggle & Brand (Left) — stacked & side-by-side */}
        <div className="flex items-center gap-5 shrink-0 relative">

          {/* Toggle column — icon + label stacked */}
          <div className="relative flex flex-col items-center gap-0.5">
            <RealityToggle />

            {/* "Switch Theme" label under the toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleReality();
              }}
              aria-label="Toggle Reality Mode"
              className="focus:outline-none"
            >
              <motion.div
                animate={{
                  boxShadow: isAnime
                    ? ["0 0 0px #00ffff", "0 0 10px #00ffff", "0 0 0px #00ffff"]
                    : ["0 0 0px #10b981", "0 0 8px #10b981", "0 0 0px #10b981"],
                }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8px] font-black uppercase tracking-widest cursor-pointer transition-all hover:scale-105",
                  isAnime
                    ? "border-cyber-cyan text-cyber-cyan bg-cyan-400/5"
                    : "border-emerald-500 text-emerald-500 bg-emerald-500/5"
                )}
              >
                {isAnime ? <Zap className="h-2 w-2 fill-current" /> : <RefreshCw className="h-2 w-2" />}
                {isAnime ? "Go Professional" : "Go Cyberpunk"}
              </motion.div>
            </button>

            {/* Intermittent Floating Message Box */}
            <AnimatePresence>
              {showMessage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
                  exit={{ opacity: 0, scale: 0.8, y: -10 }}
                  transition={{
                    y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 }
                  }}
                  className="absolute top-full mt-3 left-2 z-50 pointer-events-none"
                >
                  <div className={cn(
                    "relative px-4 py-3 rounded-xl border-4 shadow-[0_0_30px_rgba(0,0,0,0.6)] backdrop-blur-xl flex items-center gap-2 whitespace-nowrap",
                    isAnime ? "bg-black border-cyber-pink" : "bg-white border-primary shadow-lg"
                  )}>
                    {/* Arrow pointing up towards the toggle, shifted left to point right at the icon */}
                    <div className={cn(
                      "absolute bottom-full left-6 border-x-[10px] border-x-transparent border-b-[14px]",
                      isAnime ? "border-b-cyber-pink" : "border-b-primary"
                    )} />

                    <span className={cn(
                      "text-[11px] font-black uppercase tracking-widest italic",
                      isAnime ? "text-white" : "text-primary not-italic font-serif"
                    )}>
                      Want a different vibe? Click here!
                    </span>

                    <div className={cn(
                      "flex items-center justify-center w-5 h-5 rounded-full shrink-0",
                      isAnime ? "bg-cyber-pink text-black" : "bg-primary text-white"
                    )}>
                      <Zap className="h-3 w-3 fill-current" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Logo text (Now on the right of the toggle) */}
          <div className="flex flex-col leading-none">
            <span className={cn(
              "text-lg lg:text-xl font-black italic tracking-tighter",
              isAnime ? "text-white" : "text-slate-900 not-italic font-serif tracking-tight"
            )}>PEOPLE</span>
            <span className={cn(
              "text-lg lg:text-xl font-black italic tracking-tighter transition-colors",
              isAnime ? "text-cyber-pink pink-text-glow" : "text-primary not-italic font-serif tracking-tight"
            )}>FIRST</span>
          </div>

        </div>

        {/* Zone 2: HUD Links (Center) */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-16">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-xs font-black uppercase tracking-[0.5em] transition-all hover:scale-110",
                isAnime ? "text-white hover:text-cyber-cyan cyber-text-glow font-black text-sm" : "text-slate-600 hover:text-primary font-serif font-bold"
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
                  isAnime ? "bg-cyber-cyan text-black border-2 border-black" : "bg-primary/10 text-primary border border-primary/20 font-serif"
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
                  isAnime ? "border-2 border-white text-white" : "border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-serif"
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
                isAnime ? "bg-cyber-pink text-white border-2 border-black" : "bg-primary text-primary-foreground font-serif shadow-sm hover:scale-105"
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
              isAnime ? "text-white border-2 border-white" : "text-slate-600 border border-slate-300 rounded"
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
              isAnime ? "bg-black/95 border-b-4 border-cyber-cyan" : "bg-white/95 border-b shadow-md border-primary/20 backdrop-blur-md"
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
                    isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-600 hover:text-primary not-italic font-serif"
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
