"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const ridershipData = [
  { day: "Mon", riders: 820000 },
  { day: "Tue", riders: 850000 },
  { day: "Wed", riders: 880000 },
  { day: "Thu", riders: 920000 },
  { day: "Fri", riders: 960000 },
  { day: "Sat", riders: 780000 },
  { day: "Sun", riders: 650000 },
];

const delayData = [
  { route: "MUNI", delays: 12 },
  { route: "BART", delays: 5 },
  { route: "Caltrain", delays: 3 },
  { route: "VTA", delays: 2 },
  { route: "AC Transit", delays: 8 },
];

const modeShareData = [
  { name: "BART", value: 45 },
  { name: "MUNI", value: 30 },
  { name: "Caltrain", value: 15 },
  { name: "VTA", value: 10 },
];

const COLORS = ["#f97316", "#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

export function Charts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8"
    >
      {/* Ridership Trend */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-4">
          Ridership Trend
        </h3>
        <p className="text-sm text-zinc-400 mb-4">Last 7 days</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ridershipData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="day" stroke="#71717a" fontSize={12} />
              <YAxis stroke="#71717a" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #333",
                }}
                labelStyle={{ color: "white" }}
              />
              <Line
                type="monotone"
                dataKey="riders"
                stroke="#f97316"
                strokeWidth={2}
                dot={{ fill: "#f97316", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Delays by Route */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-4">
          Delays by Route
        </h3>
        <p className="text-sm text-zinc-400 mb-4">Past 24 hours</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={delayData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="route" stroke="#71717a" fontSize={12} />
              <YAxis stroke="#71717a" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #333",
                }}
                labelStyle={{ color: "white" }}
              />
              <Bar dataKey="delays" radius={[4, 4, 0, 0]}>
                {delayData.map((entry, index) => (
                  <Cell
                    key={entry.route}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Mode Share */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 lg:col-span-2">
        <h3 className="text-lg font-semibold text-white mb-4">Mode Share</h3>
        <p className="text-sm text-zinc-400 mb-4">
          Percentage of riders by system
        </p>
        <div className="h-72 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={modeShareData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => {
                  const pct = percent || 0;
                  return `${name} (${(pct * 100).toFixed(0)}%)`;
                }}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {modeShareData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #333",
                }}
                labelStyle={{ color: "white" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
