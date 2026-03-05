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

/**
 * Terminal-style Phone Readout component
 * Features high-contrast neon glow and interactive physics.
 */
const PhoneReadout = ({ className }: { className?: string }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={cn("relative group", className)}
  >
    <a 
      href="tel:+919818339105" 
      className="flex flex-col items-center justify-center bg-black/40 backdrop-blur-xl border-2 border-cyber-cyan/50 px-4 lg:px-6 py-1 lg:py-2 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:border-cyber-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all group-hover:bg-black/60"
    >
      <span className="text-[8px] lg:text-[10px] font-black uppercase text-cyber-cyan tracking-[0.3em] leading-none mb-1">
        DIRECT PROJECT LINE
      </span>
      <span className="text-[clamp(1.125rem,2vw,1.875rem)] font-black text-cyber-cyan cyber-text-glow italic tracking-tighter leading-none">
        +91 9818 339105
      </span>
      
      {/* Decorative Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyber-cyan" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyber-cyan" />
    </a>
  </motion.div>
);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();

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
    { name: "ARSENAL", href: "/#services" },
    { name: "MISSION", href: "/#start-project" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[60] transition-all duration-300 px-6",
        scrolled 
          ? "h-20 lg:h-24 bg-black/80 backdrop-blur-xl border-b-4 border-cyber-cyan shadow-manga" 
          : "h-24 lg:h-32 bg-transparent"
      )}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between" aria-label="Main Navigation">
        {/* Brand Logo with Glitch FX */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="relative group animate-glitch"
        >
          <Link href="/" className="text-xl lg:text-3xl font-black italic tracking-tighter flex flex-col leading-none" aria-label="PeopleFirst Home">
            <span className="text-white border-b-4 border-cyber-cyan pb-1">PEOPLE</span>
            <span className="text-cyber-pink pink-text-glow">FIRST</span>
          </Link>
          <div className="absolute -top-4 -right-8 bg-cyber-yellow text-black text-[8px] font-black px-1 border border-black uppercase rotate-12">
            Ver. 2.5
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ scale: 1.1, x: 2, y: -2 }}
                className="relative"
              >
                <Link
                  href={link.href}
                  className="text-lg font-black text-white hover:text-cyber-cyan transition-colors flex flex-col items-center group"
                >
                  <span className="group-hover:cyber-text-glow uppercase italic">{link.name}</span>
                  <span className="text-[8px] text-cyber-pink opacity-0 group-hover:opacity-100 uppercase font-bold tracking-widest">アクセス</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* High-Visibility Phone Readout (Desktop) */}
          <PhoneReadout />

          {user ? (
            <div className="flex items-center gap-4">
              {adminRole && (
                <Button asChild variant="ghost" className="h-12 text-sm gap-2 bg-cyber-cyan text-black border-2 border-black shadow-manga rounded-none px-6 font-black uppercase">
                  <Link href="/admin">
                    <Terminal className="h-4 w-4" />
                    Terminal
                  </Link>
                </Button>
              )}
              <Button 
                variant="outline" 
                onClick={() => signOut(auth)}
                className="h-12 text-sm gap-2 border-2 border-white text-white bg-transparent hover:bg-white hover:text-black rounded-none px-6 font-black uppercase"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                asChild 
                className="h-12 bg-cyber-pink text-white border-2 border-black shadow-manga hover:shadow-manga-hover rounded-none px-8 text-lg font-black uppercase relative overflow-hidden group"
              >
                <Link href="/login">
                  <span className="relative z-10">Auth.Login</span>
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 4, opacity: [0, 0.4, 0] }}
                    className="absolute inset-0 bg-white rounded-full pointer-events-none"
                  />
                </Link>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Mobile Layout (Toggle + Brand + Phone) */}
        <div className="lg:hidden flex items-center gap-4">
          <PhoneReadout className="scale-75 md:scale-90" />
          <button 
            className="p-2 text-white border-2 border-white bg-black/50 hover:bg-cyber-cyan hover:text-black transition-colors" 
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
            className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b-8 border-cyber-cyan overflow-hidden"
          >
            <div className="flex flex-col gap-6 p-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-black text-white hover:text-cyber-cyan uppercase italic flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-[10px] text-cyber-pink font-bold">アクセス</span>
                </Link>
              ))}
              <div className="pt-4 border-t-2 border-white/10">
                {user ? (
                  <Button 
                    className="w-full h-16 text-xl font-black uppercase rounded-none border-4 border-white" 
                    onClick={() => { signOut(auth); setIsOpen(false); }}
                  >
                    Sign Out
                  </Button>
                ) : (
                  <Button 
                    asChild 
                    className="w-full h-16 bg-cyber-pink text-white border-4 border-black shadow-manga text-xl font-black uppercase rounded-none"
                  >
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                      Auth.Login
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
