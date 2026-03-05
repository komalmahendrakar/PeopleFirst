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
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        "h-20",
        scrolled 
          ? cn("bg-black/95 backdrop-blur-xl border-b-2", isAnime ? "border-cyber-cyan shadow-cyber-glow" : "border-emerald-500/20") 
          : "bg-black/70 backdrop-blur-md border-b border-white/5"
      )}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 relative" aria-label="Main Navigation">
        
        {/* Zone 1: Brand & Toggle (Left Vertical Stack) */}
        <div className="flex items-start gap-10 shrink-0 h-full pt-4 overflow-visible">
          <div className="flex flex-col gap-2">
            <Link 
              href="/" 
              className="flex flex-col leading-none transition-transform hover:scale-105" 
              aria-label="PeopleFirst Home"
            >
              <span className="text-xl lg:text-2xl font-black italic tracking-tighter text-white">PEOPLE</span>
              <span className={cn(
                "text-xl lg:text-2xl font-black italic tracking-tighter",
                isAnime ? "text-cyber-pink pink-text-glow" : "text-emerald-500"
              )}>FIRST</span>
            </Link>
            <div className="hidden lg:block -ml-2">
              <RealityToggle />
            </div>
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
