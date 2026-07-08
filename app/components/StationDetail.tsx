"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Station {
  name: string;
  ridership: string;
  lines: string[];
  nextArrivals: string[];
  capacity: number; // 0-100%
}

interface StationDetailProps {
  station: Station | null;
  onClose: () => void;
}

export function StationDetail({ station, onClose }: StationDetailProps) {
  if (!station) return null;

  const getCapacityColor = (capacity: number) => {
    if (capacity < 40) return "#22c55e";
    if (capacity < 70) return "#f59e0b";
    return "#ef4444";
  };

  const getCapacityLabel = (capacity: number) => {
    if (capacity < 40) return "Light";
    if (capacity < 70) return "Moderate";
    return "Heavy";
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-zinc-900 rounded-2xl p-8 max-w-md w-full border border-white/10 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">{station.name}</h2>
              <p className="text-sm text-zinc-400 mt-1">
                Click outside to close
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white text-2xl transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Lines */}
          <div className="mb-6">
            <p className="text-sm text-zinc-400 mb-2">🚇 Lines</p>
            <div className="flex flex-wrap gap-2">
              {station.lines.map((line) => (
                <span
                  key={line}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-white border border-white/10"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>

          {/* Ridership */}
          <div className="mb-6">
            <p className="text-sm text-zinc-400 mb-1">👥 Daily Ridership</p>
            <p className="text-2xl font-bold text-white">{station.ridership}</p>
          </div>

          {/* Capacity */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-zinc-400">Capacity</span>
              <span style={{ color: getCapacityColor(station.capacity) }}>
                {getCapacityLabel(station.capacity)}
              </span>
            </div>
            <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${station.capacity}%`,
                  backgroundColor: getCapacityColor(station.capacity),
                }}
              />
            </div>
          </div>

          {/* Next Arrivals */}
          <div>
            <p className="text-sm text-zinc-400 mb-2">⏰ Next Arrivals</p>
            <div className="flex gap-2">
              {station.nextArrivals.map((time, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white/5 rounded-lg text-white text-sm font-mono border border-white/5"
                >
                  {time}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
