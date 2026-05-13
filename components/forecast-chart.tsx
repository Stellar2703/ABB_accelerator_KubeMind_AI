'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface ForecastDataPoint {
  time: string;
  forecast: number;
}

interface ForecastChartProps {
  data?: ForecastDataPoint[];
  title?: string;
}

const generateMockForecastData = (): ForecastDataPoint[] => {
  return Array.from({ length: 12 }, (_, i) => ({
    time: `+${i}h`,
    forecast: 45 + Math.sin(i / 3) * 15 + Math.random() * 8,
  }));
};

export function ForecastChart({
  data = generateMockForecastData(),
  title = 'CPU Forecast (12h)',
}: ForecastChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1a1f3a] rounded-md p-6 border border-[#2a3f5f]"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">{title}</h2>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3f5f" vertical={false} />
          <XAxis dataKey="time" stroke="#8a92a8" style={{ fontSize: '11px' }} />
          <YAxis stroke="#8a92a8" style={{ fontSize: '11px' }} width={30} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F1629', border: '1px solid #2a3f5f', borderRadius: '4px' }}
            labelStyle={{ color: '#E8EAED' }}
          />
          <Line type="monotone" dataKey="forecast" stroke="#00A8E8" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
