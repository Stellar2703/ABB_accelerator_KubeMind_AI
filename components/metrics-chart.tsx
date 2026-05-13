'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMetricsStore } from '@/lib/stores/metrics-store';
import { motion } from 'framer-motion';

export function MetricsChart() {
  const { metrics } = useMetricsStore();

  if (metrics.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-[#1a1f3a] rounded-md p-6 border border-[#2a3f5f] h-64 flex items-center justify-center"
      >
        <p className="text-[#8a92a8]">Loading metrics...</p>
      </motion.div>
    );
  }

  const chartData = metrics.map((m) => ({
    timestamp: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    CPU: m.cpu,
    Memory: m.memory,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1a1f3a] rounded-md p-6 border border-[#2a3f5f]"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">System Metrics</h2>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3f5f" vertical={false} />
          <XAxis dataKey="timestamp" stroke="#8a92a8" style={{ fontSize: '11px' }} />
          <YAxis stroke="#8a92a8" style={{ fontSize: '11px' }} width={30} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F1629', border: '1px solid #2a3f5f', borderRadius: '4px' }}
            labelStyle={{ color: '#E8EAED' }}
          />
          <Line type="monotone" dataKey="CPU" stroke="#DC3545" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="Memory" stroke="#06D6A0" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
