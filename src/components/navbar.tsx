"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, LayoutDashboard, Terminal, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";
import { RealityToggle } from "./reality-toggle";
import { useReality } from "./reality-context";

/**
 * Terminal-style Phone Readout component
 * Features high-contrast neon glow and interactive physics.
 */
const PhoneReadout = ({ className }: { className?: string }) => {
  const { isAnime } = useReality();
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn("relative group", className)}
    >
      <a 
        href="tel:+919818339105" 
        className={cn(
          "flex flex-col items-center justify-center backdrop-blur-xl border-2 px-4 lg:px-6 py-1 lg:py-2 transition-all",
          isAnime 
            ? "bg-black/40 border-cyber-cyan/50 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:border-cyber-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.4)]" 
            : "bg-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/50 hover:bg-emerald-500/10"
        )}
      >
        <span className={cn(
          "text-[8px] lg:text-[10px] font-black uppercase tracking-[0.3em] leading-none mb-1",
          isAnime ? "text-cyber-cyan" : "text-emerald-500"
        )}>
          {isAnime ? "DIRECT PROJECT LINE" : "CONSULTATION LINE"}
        </span>
        <span className={cn(
          "text-[clamp(1rem,1.5vw,1.5rem)] font-black italic tracking-tighter leading-none",
          isAnime ? "text-cyber-cyan cyber-text-glow" : "text-white"
        )}>
          +91 9818 339105
        </span>
        
        {isAnime && (
          <>
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyber-cyan" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyber-cyan" />
          </>
        )}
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
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6",
        scrolled 
          ? cn("h-32 lg:h-44 bg-black/80 backdrop-blur-xl border-b-4", isAnime ? "border-cyber-cyan shadow-manga" : "border-emerald-500/20") 
          : "h-40 lg:h-56 bg-transparent"
      )}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between relative" aria-label="Main Navigation">
        {/* Brand Logo stack with Obito Command Toggle beneath */}
        <div className="flex flex-col gap-4 shrink-0 pt-4">
          <motion.div
            whileHover={{ scale: 1.02, rotate: isAnime ? -1 : 0 }}
            className={cn("relative group", isAnime && "animate-glitch")}
          >
            <Link href="/" className="text-xl lg:text-3xl font-black italic tracking-tighter flex flex-col leading-none" aria-label="PeopleFirst Home">
              <span className={cn("text-white", isAnime && "border-b-4 border-cyber-cyan pb-1")}>PEOPLE</span>
              <span className={cn(isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500")}>FIRST</span>
            </Link>
            {isAnime && (
              <div className="absolute -top-4 -right-8 bg-cyber-yellow text-black text-[8px] font-black px-1 border border-black uppercase rotate-12">
                Ver. 2.5
              </div>
            )}
          </motion.div>

          {/* Obito Mask Reality Control Flank */}
          <div className="hidden lg:block">
            <RealityToggle />
          </div>
        </div>

        {/* Right Side Controls */}
        <div className="hidden lg:flex flex-1 justify-end items-center gap-8">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ scale: 1.1, x: 2, y: -2 }}
                className="relative"
              >
                <Link
                  href={link.href}
                  className={cn(
                    "text-lg font-black transition-colors flex flex-col items-center group",
                    isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-300 hover:text-emerald-400"
                  )}
                >
                  <span className={cn(isAnime && "group-hover:cyber-text-glow uppercase italic")}>{link.name}</span>
                  {isAnime && <span className="text-[8px] text-cyber-pink opacity-0 group-hover:opacity-100 uppercase font-bold tracking-widest">アクセス</span>}
                </Link>
              </motion.div>
            ))}
          </div>

          <PhoneReadout />

          {user ? (
            <div className="flex items-center gap-4">
              {adminRole && (
                <Button asChild variant="ghost" className={cn(
                  "h-12 text-sm gap-2 px-6 font-black uppercase rounded-none",
                  isAnime ? "bg-cyber-cyan text-black border-2 border-black shadow-manga" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                )}>
                  <Link href="/admin">
                    <Terminal className="h-4 w-4" />
                    Terminal
                  </Link>
                </Button>
              )}
              <Button 
                variant="outline" 
                onClick={() => signOut(auth)}
                className={cn(
                  "h-12 text-sm gap-2 px-6 font-black uppercase rounded-none",
                  isAnime ? "border-2 border-white text-white bg-transparent hover:bg-white hover:text-black" : "border-slate-700 text-slate-300 hover:bg-slate-800"
                )}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                asChild 
                className={cn(
                  "h-12 px-8 text-lg font-black uppercase relative overflow-hidden group rounded-none",
                  isAnime ? "bg-cyber-pink text-white border-2 border-black shadow-manga hover:shadow-manga-hover" : "bg-emerald-600 text-white hover:bg-emerald-500"
                )}
              >
                <Link href="/login">
                  <span className="relative z-10">{isAnime ? "Auth.Login" : "Client Portal"}</span>
                  {isAnime && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 4, opacity: [0, 0.4, 0] }}
                      className="absolute inset-0 bg-white rounded-full pointer-events-none"
                    />
                  )}
                </Link>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Mobile Layout (Toggle + Brand + Phone) */}
        <div className="lg:hidden flex flex-1 justify-end items-center gap-4">
          <RealityToggle />
          <button 
            className={cn(
              "p-2 transition-colors",
              isAnime ? "text-white border-2 border-white bg-black/50 hover:bg-cyber-cyan hover:text-black" : "text-slate-300 border border-slate-700"
            )} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={cn(
              "lg:hidden absolute top-full left-0 right-0 overflow-hidden",
              isAnime ? "bg-black/95 backdrop-blur-2xl border-b-8 border-cyber-cyan" : "bg-slate-900/95 border-b border-emerald-500/20"
            )}
          >
            <div className="flex flex-col gap-6 p-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-2xl font-black uppercase italic flex items-center justify-between",
                    isAnime ? "text-white hover:text-cyber-cyan" : "text-slate-300 hover:text-emerald-400"
                  )}
                >
                  <span>{link.name}</span>
                  {isAnime && <span className="text-[10px] text-cyber-pink font-bold">アクセス</span>}
                </Link>
              ))}
              <div className={cn("pt-4 border-t-2", isAnime ? "border-white/10" : "border-emerald-500/10")}>
                {user ? (
                  <Button 
                    className={cn(
                      "w-full h-16 text-xl font-black uppercase rounded-none",
                      isAnime ? "border-4 border-white" : "border border-slate-700"
                    )} 
                    onClick={() => { signOut(auth); setIsOpen(false); }}
                  >
                    Sign Out
                  </Button>
                ) : (
                  <Button 
                    asChild 
                    className={cn(
                      "w-full h-16 text-xl font-black uppercase rounded-none",
                      isAnime ? "bg-cyber-pink text-white border-4 border-black shadow-manga" : "bg-emerald-600 text-white"
                    )}
                  >
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                      {isAnime ? "Auth.Login" : "Client Portal"}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
