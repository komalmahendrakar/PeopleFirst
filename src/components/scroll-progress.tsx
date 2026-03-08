"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReality } from "./reality-context";
import { cn } from "@/lib/utils";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { isAnime } = useReality();

  return (
    <motion.div
      className={cn(
        "fixed top-0 left-0 right-0 h-1 z-[100] origin-left",
        isAnime ? "bg-accent" : "bg-primary"
      )}
      style={{ scaleX }}
    />
  );
}
