'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Clock, RotateCcw } from 'lucide-react';
import type { Pod } from '@/lib/stores/pods-store';

interface PodsTableProps {
  pods: Pod[];
  onSelectPod?: (pod: Pod) => void;
}

const statusColors = {
  Running: { bg: 'bg-green-500/10', text: 'text-green-500', icon: <CheckCircle2 size={16} /> },
  Pending: { bg: 'bg-yellow-500/10', text: 'text-yellow-500', icon: <Clock size={16} /> },
  Failed: { bg: 'bg-red-500/10', text: 'text-red-500', icon: <AlertCircle size={16} /> },
  CrashLoopBackOff: { bg: 'bg-red-500/10', text: 'text-red-500', icon: <RotateCcw size={16} /> },
};

const formatUptime = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
};

export function PodsTable({ pods, onSelectPod }: PodsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-xl overflow-hidden glow-red"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-sm font-bold">Name</th>
              <th className="px-6 py-3 text-left text-sm font-bold">Namespace</th>
              <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
              <th className="px-6 py-3 text-left text-sm font-bold">CPU</th>
              <th className="px-6 py-3 text-left text-sm font-bold">Memory</th>
              <th className="px-6 py-3 text-left text-sm font-bold">Restarts</th>
              <th className="px-6 py-3 text-left text-sm font-bold">Uptime</th>
              <th className="px-6 py-3 text-left text-sm font-bold">Node</th>
            </tr>
          </thead>
          <tbody>
            {pods.map((pod, index) => {
              const status = statusColors[pod.status];
              return (
                <motion.tr
                  key={pod.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onSelectPod?.(pod)}
                  className="border-b border-border hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium">{pod.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{pod.namespace}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className={`flex items-center gap-2 ${status.bg} px-2 py-1 rounded-full w-fit`}>
                      <span className={status.text}>{status.icon}</span>
                      <span className={`text-xs font-bold ${status.text}`}>{pod.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{pod.cpu.toFixed(1)}%</td>
                  <td className="px-6 py-4 text-sm">{pod.memory.toFixed(1)}%</td>
                  <td className="px-6 py-4 text-sm">{pod.restarts}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{formatUptime(pod.uptime)}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{pod.node}</td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pods.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">No pods found</div>
      )}
    </motion.div>
  );
}
