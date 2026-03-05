"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface RealityContextType {
  isAnime: boolean;
  toggleReality: () => void;
}

const RealityContext = createContext<RealityContextType | undefined>(undefined);

export function RealityProvider({ children }: { children: ReactNode }) {
  const [isAnime, setIsAnime] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("reality-mode");
    if (saved !== null) {
      setIsAnime(saved === "anime");
    }
  }, []);

  const toggleReality = () => {
    setIsAnime((prev) => {
      const next = !prev;
      localStorage.setItem("reality-mode", next ? "anime" : "corporate");
      return next;
    });
  };

  return (
    <RealityContext.Provider value={{ isAnime, toggleReality }}>
      <div className={!isAnime ? "corporate" : ""}>
        {children}
      </div>
    </RealityContext.Provider>
  );
}

export function useReality() {
  const context = useContext(RealityContext);
  if (context === undefined) {
    throw new Error("useReality must be used within a RealityProvider");
  }
  return context;
}