'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  trend?: number; // percentage change
  color?: 'red' | 'green';
}

export function MetricCard({ label, value, unit = '', icon, trend, color = 'red' }: MetricCardProps) {
  const isPositiveTrend = trend && trend > 0;
  const trendColors = {
    red: isPositiveTrend ? 'text-destructive' : 'text-[#06D6A0]',
    green: isPositiveTrend ? 'text-[#06D6A0]' : 'text-destructive',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-card rounded-md p-6 border border-border glow-red"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-muted-foreground text-sm mb-2 font-medium">{label}</p>
          <div className="flex items-baseline gap-2" suppressHydrationWarning>
            <span className="text-3xl font-bold text-foreground">{value}</span>
            {unit && <span className="text-muted-foreground text-sm">{unit}</span>}
          </div>
          {trend !== undefined && (
            <p className={`text-sm mt-2 font-medium ${trendColors[color]}`} suppressHydrationWarning>
              {isPositiveTrend ? '+' : ''}
              {trend}% from last hour
            </p>
          )}
        </div>
        <div className="p-3 bg-muted rounded-md">{icon}</div>
      </div>
    </motion.div>
  );
}
