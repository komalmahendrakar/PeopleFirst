"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { motion } from "framer-motion";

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
    { name: "Services", href: "/#services" },
    { name: "Start Project", href: "/#start-project" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-8 md:px-12",
        scrolled 
          ? "h-24 bg-slate-950/80 backdrop-blur-2xl border-b border-white/10 shadow-2xl" 
          : "h-32 bg-transparent"
      )}
    >
      <nav className="h-full max-w-[1600px] mx-auto flex items-center justify-between" aria-label="Main Navigation">
        {/* Brand Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative group"
        >
          <Link href="/" className="text-3xl md:text-4xl font-bold tracking-tighter flex items-center gap-1" aria-label="PeopleFirst Home">
            <span className="text-primary font-bold transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]">People</span>
            <span className="text-accent font-medium transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]">First</span>
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12 lg:gap-16">
          <div className="flex items-center gap-10 lg:gap-12">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link
                  href={link.href}
                  className="text-xl font-medium text-foreground/80 hover:text-accent transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-1 bg-accent transition-all duration-300 group-hover:w-full rounded-full" />
                </Link>
              </motion.div>
            ))}
          </div>

          {user ? (
            <div className="flex items-center gap-6">
              {adminRole && (
                <Button asChild variant="ghost" size="lg" className="text-lg gap-3 hover:bg-white/5 px-6 rounded-full">
                  <Link href="/admin">
                    <LayoutDashboard className="h-5 w-5" />
                    Dashboard
                  </Link>
                </Button>
              )}
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => signOut(auth)}
                className="text-lg gap-3 rounded-full border-primary/50 hover:bg-primary/10 px-8 h-14"
              >
                <LogOut className="h-5 w-5" />
                Sign Out
              </Button>
            </div>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                asChild 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-10 h-16 text-lg font-bold shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all duration-500"
              >
                <Link href="/login">Admin Login</Link>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-3 text-foreground" 
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-white/10 transition-all duration-500 ease-in-out overflow-hidden",
          isOpen ? "max-h-[500px] py-10 px-8 shadow-2xl" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-semibold hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          {user && adminRole && (
            <Link 
              href="/admin" 
              onClick={() => setIsOpen(false)} 
              className="text-2xl font-semibold hover:text-accent transition-colors"
            >
              Admin Dashboard
            </Link>
          )}
          {user ? (
            <Button 
              variant="outline" 
              size="lg"
              className="rounded-full h-16 text-xl" 
              onClick={() => { signOut(auth); setIsOpen(false); }}
            >
              Sign Out
            </Button>
          ) : (
            <Button 
              asChild 
              size="lg"
              className="bg-accent text-accent-foreground w-full rounded-full h-16 text-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              <Link href="/login" onClick={() => setIsOpen(false)}>
                Admin Login
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
