"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.1)" } : undefined}
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-card ${className}`}
    >
      {children}
    </motion.div>
  );
}
