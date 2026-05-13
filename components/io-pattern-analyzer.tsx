'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface IOPatternAnalyzerProps {
  title?: string;
}

const generateMockIOData = () => {
  return [
    { name: 'pvc-app-1', latency: 25, throughput: 450 },
    { name: 'pvc-db-1', latency: 45, throughput: 650 },
    { name: 'pvc-logs-1', latency: 18, throughput: 820 },
  ];
};

export function IOPatternAnalyzer({
  title = 'Storage I/O'
}: IOPatternAnalyzerProps) {
  const data = generateMockIOData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1a1f3a] rounded-md p-6 border border-[#2a3f5f]"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">{title}</h2>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3f5f" vertical={false} />
          <XAxis dataKey="name" stroke="#8a92a8" style={{ fontSize: '11px' }} />
          <YAxis stroke="#8a92a8" style={{ fontSize: '11px' }} width={30} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F1629', border: '1px solid #2a3f5f', borderRadius: '4px' }}
            labelStyle={{ color: '#E8EAED' }}
          />
          <Bar dataKey="latency" fill="#F7931E" name="Latency (ms)" />
          <Bar dataKey="throughput" fill="#06D6A0" name="Throughput (MB/s)" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
