'use client';

import { motion } from 'framer-motion';
import { Zap, TrendingUp, Shield, Lightbulb } from 'lucide-react';
import type { Insight } from '@/lib/stores/insights-store';

interface InsightCardProps {
  insight: Insight;
}

const categoryIcons = {
  performance: <TrendingUp className="text-blue-500" size={20} />,
  reliability: <Shield className="text-green-500" size={20} />,
  security: <Zap className="text-orange-500" size={20} />,
  optimization: <Lightbulb className="text-yellow-500" size={20} />,
};

const impactColors = {
  low: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  high: 'bg-red-500/10 text-red-500 border-red-500/20',
};

export function InsightCard({ insight }: InsightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="glass rounded-xl p-6 glow-red"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 bg-muted rounded-lg flex-shrink-0">{categoryIcons[insight.category]}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-sm">{insight.title}</h3>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${insight.confidence}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-red-500 to-red-600"
                />
              </div>
              <span className="text-xs font-bold">{insight.confidence}%</span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm mb-3">{insight.description}</p>

          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`px-2 py-1 text-xs font-medium rounded border capitalize ${impactColors[insight.impact]}`}>
              {insight.impact} Impact
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded border bg-muted/50 text-muted-foreground capitalize">
              {insight.category}
            </span>
          </div>

          {insight.actionItems.length > 0 && (
            <div>
              <p className="text-xs font-bold mb-2">Recommended Actions:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                {insight.actionItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
