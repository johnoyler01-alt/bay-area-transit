"use client";

import { useState } from "react";
import { StatusCard } from "./components/StatusCard";
import { Charts } from "./components/Charts";
import { StationDetail } from "./components/StationDetail";
import { motion } from "framer-motion";

// Real station data
const stationsData = [
  {
    name: "Montgomery St",
    ridership: "12.4K",
    lines: ["BART", "MUNI"],
    nextArrivals: ["2 min", "5 min", "8 min"],
    capacity: 65,
  },
  {
    name: "Embarcadero",
    ridership: "11.8K",
    lines: ["BART", "MUNI", "Caltrain"],
    nextArrivals: ["3 min", "7 min", "12 min"],
    capacity: 72,
  },
  {
    name: "Powell St",
    ridership: "10.2K",
    lines: ["BART", "MUNI"],
    nextArrivals: ["1 min", "6 min", "9 min"],
    capacity: 58,
  },
  {
    name: "Civic Center",
    ridership: "8.7K",
    lines: ["BART", "MUNI"],
    nextArrivals: ["4 min", "8 min", "14 min"],
    capacity: 45,
  },
];

export default function Home() {
  const [selectedStation, setSelectedStation] = useState<any>(null);

  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Bay Area <span className="text-zinc-500">Transit</span>
          </h1>
          <p className="text-zinc-400 mt-2">
            Click any station for real-time info
          </p>
        </motion.div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatusCard
            title="System Status"
            value="Operational"
            color="#22c55e"
            delay={0.1}
          />
          <StatusCard
            title="Active Trains"
            value="142"
            subtitle="in service"
            color="#3b82f6"
            delay={0.2}
          />
          <StatusCard
            title="Ridership Today"
            value="847K"
            subtitle="estimated"
            color="#f59e0b"
            delay={0.3}
          />
          <StatusCard
            title="Delay Alerts"
            value="3"
            subtitle="minor delays"
            color="#ef4444"
            delay={0.4}
          />
        </div>

        {/* Charts */}
        <Charts />

        {/* Interactive Stations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8"
        >
          <h3 className="text-lg font-semibold mb-4">
            📍 Click a Station for Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stationsData.map((station) => (
              <button
                key={station.name}
                onClick={() => setSelectedStation(station)}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all text-left group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-medium group-hover:text-orange-400 transition-colors">
                      {station.name}
                    </p>
                    <p className="text-sm text-zinc-400">
                      {station.ridership} riders
                    </p>
                  </div>
                  <span className="text-zinc-500 group-hover:text-white transition-colors">
                    →
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {station.lines.map((line) => (
                    <span
                      key={line}
                      className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-zinc-400"
                    >
                      {line}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Route Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4">Route Status</h3>
            <div className="space-y-3">
              {[
                { name: "BART", status: "On time", color: "#f97316" },
                { name: "MUNI", status: "Delays", color: "#ef4444" },
                { name: "Caltrain", status: "On time", color: "#3b82f6" },
                { name: "VTA", status: "On time", color: "#22c55e" },
              ].map((route) => (
                <div
                  key={route.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: route.color }}
                    />
                    <span className="text-white">{route.name}</span>
                  </div>
                  <span
                    className={`text-sm ${route.status === "On time" ? "text-green-400" : "text-red-400"}`}
                  >
                    {route.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4">System Summary</h3>
            <div className="space-y-2 text-sm text-zinc-400">
              <div className="flex justify-between">
                <span>Total stations</span>
                <span className="text-white">48</span>
              </div>
              <div className="flex justify-between">
                <span>Total lines</span>
                <span className="text-white">6</span>
              </div>
              <div className="flex justify-between">
                <span>Daily average</span>
                <span className="text-white">1.2M riders</span>
              </div>
              <div className="flex justify-between">
                <span>On-time rate</span>
                <span className="text-green-400">94%</span>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-16 pt-6 border-t border-white/5 text-center text-sm text-zinc-500">
          Built with Next.js · Click any station for real-time info · Data
          simulated
          <div className="mt-2 text-xs text-zinc-600">
            Click a station card to see capacity, lines, and next arrivals
          </div>
        </footer>
      </div>

      {/* Station Detail Modal */}
      <StationDetail
        station={selectedStation}
        onClose={() => setSelectedStation(null)}
      />
    </main>
  );
}
