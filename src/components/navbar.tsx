"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";
import { RealityToggle } from "./reality-toggle";
import { useReality } from "./reality-context";

/**
 * Terminal-style Phone Readout component
 * Reduced scale for better horizontal economy.
 */
const PhoneReadout = ({ className }: { className?: string }) => {
  const { isAnime } = useReality();
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn("relative group scale-[0.8]", className)}
    >
      <a 
        href="tel:+919818339105" 
        className={cn(
          "flex flex-col items-center justify-center backdrop-blur-xl border-2 px-6 py-2 transition-all",
          isAnime 
            ? "bg-black/40 border-cyber-cyan/50 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:border-cyber-cyan" 
            : "bg-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/50"
        )}
      >
        <span className={cn(
          "text-[10px] font-black uppercase tracking-[0.3em] leading-none mb-1",
          isAnime ? "text-cyber-cyan" : "text-emerald-500"
        )}>
          {isAnime ? "DIRECT PROJECT LINE" : "CONSULTATION LINE"}
        </span>
        <span className={cn(
          "text-xl font-black italic tracking-tighter leading-none text-white",
          isAnime && "cyber-text-glow"
        )}>
          +91 9818 339105
        </span>
      </a>
    </motion.div>
  );
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { isAnime } = useReality();

  const adminRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "roles_admin", user.uid);
  }, [db, user]);

  const { data: adminRole } = useDoc(adminRef);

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
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 lg:px-12",
        "h-48 lg:h-64",
        scrolled 
          ? cn("bg-black/90 backdrop-blur-xl border-b-4", isAnime ? "border-cyber-cyan shadow-manga" : "border-emerald-500/20") 
          : "bg-black/40 backdrop-blur-md"
      )}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between relative" aria-label="Main Navigation">
        
        {/* Zone 1: Brand & Obito Toggle (Fixed Left) */}
        <div className="flex flex-col gap-4 w-64 shrink-0 overflow-visible pt-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={cn("relative group w-fit", isAnime && "animate-glitch")}
          >
            <Link href="/" className="text-xl lg:text-3xl font-black italic tracking-tighter flex flex-col leading-tight" aria-label="PeopleFirst Home">
              <span className={cn("text-white", isAnime && "border-b-2 border-cyber-cyan pb-0.5")}>PEOPLE</span>
              <span className={cn(isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500")}>FIRST</span>
            </Link>
          </motion.div>

          <div className="hidden lg:block -ml-4">
            <RealityToggle />
          </div>
        </div>

        {/* Zone 2: Tactical HUD Links (Center) */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-16">
          {navLinks.map((link) => (
            <motion.div
              key={link.name}
              whileHover={{ scale: 1.1 }}
              className="relative"
            >
              <Link
                href={link.href}
                className={cn(
                  "text-lg font-black uppercase tracking-[0.4em] transition-colors flex flex-col items-center group",
                  isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-300 hover:text-emerald-400 font-sans"
                )}
              >
                <span className={cn(isAnime && "italic group-hover:cyber-text-glow")}>{link.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Zone 3: Direct Line & Auth (Fixed Right) */}
        <div className="hidden lg:flex shrink-0 items-center justify-end gap-6 w-80">
          <PhoneReadout />

          {user ? (
            <div className="flex items-center gap-4">
              {adminRole && (
                <Button asChild variant="ghost" className={cn(
                  "h-12 w-32 text-xs gap-2 px-0 font-black uppercase rounded-none",
                  isAnime ? "bg-cyber-cyan text-black border-2 border-black shadow-manga" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                )}>
                  <Link href="/admin">
                    <Terminal className="h-4 w-4" />
                    Admin
                  </Link>
                </Button>
              )}
              <Button 
                variant="outline" 
                onClick={() => signOut(auth)}
                className={cn(
                  "h-12 w-28 text-xs px-0 font-black uppercase rounded-none",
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
                "h-12 w-40 px-0 text-base font-black uppercase relative overflow-hidden group rounded-none",
                isAnime ? "bg-cyber-pink text-white border-2 border-black shadow-manga" : "bg-emerald-600 text-white"
              )}
            >
              <Link href="/login">
                {isAnime ? "Auth.Login" : "Client Portal"}
              </Link>
            </Button>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-4">
          <RealityToggle />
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
              isAnime ? "bg-black/95 border-b-8 border-cyber-cyan" : "bg-slate-900/95 border-b border-emerald-500/20"
            )}
          >
            <div className="flex flex-col gap-6 p-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-2xl font-black uppercase italic",
                    isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-300 hover:text-emerald-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
