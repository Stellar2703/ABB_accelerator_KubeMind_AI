'use client';

import { motion } from 'framer-motion';

interface CorrelationHeatmapProps {
  title?: string;
}

export function CorrelationHeatmap({ 
  title = 'Resource Correlation'
}: CorrelationHeatmapProps) {
  const pods = ['API', 'Cache', 'DB', 'Queue', 'Log'];
  
  // Simple correlation data - 5x5 grid
  const correlation = [
    [100, 65, 40, 35, 50],
    [65, 100, 55, 45, 60],
    [40, 55, 100, 70, 35],
    [35, 45, 70, 100, 80],
    [50, 60, 35, 80, 100],
  ];

  const getColor = (value: number): string => {
    if (value >= 80) return 'bg-[#DC3545]';
    if (value >= 60) return 'bg-[#FF6B35]';
    if (value >= 40) return 'bg-[#F7931E]';
    return 'bg-[#2a3f5f]';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1a1f3a] rounded-md p-6 border border-[#2a3f5f]"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">{title}</h2>
      
      <div className="inline-grid gap-1" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
        {/* Grid cells */}
        {correlation.flat().map((value, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.02 }}
            className={`w-12 h-12 rounded flex items-center justify-center text-xs font-bold text-white cursor-pointer hover:ring-2 hover:ring-[#00A8E8] transition-all ${getColor(value)}`}
            title={`${value}%`}
          >
            {value}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
