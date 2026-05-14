"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface HeroContentProps {
  children: ReactNode;
}

export default function HeroContent({ children }: HeroContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      style={{ position: "relative", zIndex: 1, maxWidth: "56rem", margin: "0 auto" }}
    >
      {children}
    </motion.div>
  );
}
