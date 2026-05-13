'use client';

import { motion } from 'framer-motion';
import { AlertCircle, AlertTriangle, AlertOctagon, Info, X } from 'lucide-react';
import type { Anomaly } from '@/lib/stores/anomalies-store';

interface AnomalyCardProps {
  anomaly: Anomaly;
  onResolve?: (id: string) => void;
}

const severityIcons = {
  low: <Info className="text-blue-500" size={20} />,
  medium: <AlertTriangle className="text-yellow-500" size={20} />,
  high: <AlertCircle className="text-orange-500" size={20} />,
  critical: <AlertOctagon className="text-red-500" size={20} />,
};

const severityBorders = {
  low: 'border-blue-500/30',
  medium: 'border-yellow-500/30',
  high: 'border-orange-500/30',
  critical: 'border-red-500/30 glow-red',
};

export function AnomalyCard({ anomaly, onResolve }: AnomalyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`glass rounded-lg p-4 border-l-4 ${severityBorders[anomaly.severity]} ${
        anomaly.resolved ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="pt-1">{severityIcons[anomaly.severity]}</div>
          <div className="flex-1">
            <h3 className="font-bold text-sm">{anomaly.title}</h3>
            <p className="text-muted-foreground text-sm mt-1">{anomaly.description}</p>
            <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
              <span>{anomaly.component}</span>
              <span>{anomaly.metric}: {anomaly.value.toFixed(2)}</span>
              <span>{new Date(anomaly.timestamp).toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
        {!anomaly.resolved && onResolve && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => onResolve(anomaly.id)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X size={18} />
          </motion.button>
        )}
        {anomaly.resolved && <span className="text-xs text-green-500 font-bold">RESOLVED</span>}
      </div>
    </motion.div>
  );
}
