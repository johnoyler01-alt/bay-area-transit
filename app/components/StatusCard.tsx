"use client";

import { motion } from "framer-motion";

interface StatusCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: string;
  delay?: number;
}

export function StatusCard({
  title,
  value,
  subtitle,
  color = "#22c55e",
  delay = 0,
}: StatusCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-400">{title}</span>
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <div className="mt-2">
        <span className="text-3xl font-bold text-white">{value}</span>
        {subtitle && (
          <span className="ml-2 text-sm text-zinc-400">{subtitle}</span>
        )}
      </div>
    </motion.div>
  );
}
