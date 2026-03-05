"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, LayoutDashboard, Terminal } from "lucide-react";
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
    { name: "ARSENAL", href: "/#services" },
    { name: "MISSION", href: "/#start-project" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6",
        scrolled 
          ? "h-24 bg-black border-b-4 border-cyber-cyan shadow-manga" 
          : "h-32 bg-transparent"
      )}
    >
      <nav className="h-full max-w-[1400px] mx-auto flex items-center justify-between" aria-label="Main Navigation">
        {/* Brand Logo */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="relative group"
        >
          <Link href="/" className="text-3xl md:text-5xl font-black italic tracking-tighter flex flex-col leading-none" aria-label="PeopleFirst Home">
            <span className="text-white border-b-4 border-cyber-cyan pb-1">PEOPLE</span>
            <span className="text-cyber-pink">FIRST</span>
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ scale: 1.2, x: 5 }}
                className="relative"
              >
                <Link
                  href={link.href}
                  className="text-xl font-black text-white hover:text-cyber-cyan transition-colors flex flex-col items-center group"
                >
                  <span className="group-hover:cyber-text-glow">{link.name}</span>
                  <span className="text-[10px] text-cyber-pink opacity-0 group-hover:opacity-100 uppercase">アクセス</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {user ? (
            <div className="flex items-center gap-6">
              {adminRole && (
                <Button asChild variant="ghost" className="h-16 text-lg gap-3 bg-cyber-cyan text-black border-4 border-black shadow-manga rounded-none px-8 font-black uppercase">
                  <Link href="/admin">
                    <Terminal className="h-5 w-5" />
                    Terminal
                  </Link>
                </Button>
              )}
              <Button 
                variant="outline" 
                onClick={() => signOut(auth)}
                className="h-16 text-lg gap-3 border-4 border-white text-white bg-transparent hover:bg-white hover:text-black rounded-none px-8 font-black uppercase"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </Button>
            </div>
          ) : (
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button 
                asChild 
                className="h-16 bg-cyber-pink text-white border-4 border-black shadow-manga hover:shadow-manga-hover rounded-none px-10 text-xl font-black uppercase"
              >
                <Link href="/login">Auth.Login</Link>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-3 text-white border-4 border-white" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-black border-b-8 border-cyber-cyan transition-all duration-300 overflow-hidden",
          isOpen ? "max-h-screen py-10 px-8" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-4xl font-black text-white hover:text-cyber-cyan uppercase italic"
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <Button 
              className="h-20 text-2xl font-black uppercase rounded-none border-4 border-white" 
              onClick={() => { signOut(auth); setIsOpen(false); }}
            >
              Sign Out
            </Button>
          ) : (
            <Button 
              asChild 
              className="h-20 bg-cyber-pink text-white border-4 border-black shadow-manga text-2xl font-black uppercase rounded-none"
            >
              <Link href="/login" onClick={() => setIsOpen(false)}>
                Auth.Login
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
