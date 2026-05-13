'use client';

import { useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { AnomalyCard } from '@/components/anomaly-card';
import { useAnomaliesStore } from '@/lib/stores/anomalies-store';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp } from 'lucide-react';

const generateMockAnomalies = () => [
  {
    id: `anom-${Date.now()}-1`,
    timestamp: Date.now() - 300000,
    severity: 'critical' as const,
    title: 'High Memory Usage Detected',
    description: 'Pod memory-intensive-app exceeded 95% threshold',
    component: 'memory-intensive-app',
    resolved: false,
    metric: 'Memory',
    value: 95.2,
  },
  {
    id: `anom-${Date.now()}-2`,
    timestamp: Date.now() - 600000,
    severity: 'high' as const,
    title: 'Elevated Error Rate',
    description: 'API gateway showing 5% error rate (threshold: 1%)',
    component: 'api-gateway',
    resolved: false,
    metric: 'ErrorRate',
    value: 5.0,
  },
  {
    id: `anom-${Date.now()}-3`,
    timestamp: Date.now() - 900000,
    severity: 'medium' as const,
    title: 'Slow Database Queries',
    description: 'Database query latency increased to 500ms',
    component: 'postgres-db',
    resolved: true,
    metric: 'Latency',
    value: 500,
  },
  {
    id: `anom-${Date.now()}-4`,
    timestamp: Date.now() - 1200000,
    severity: 'low' as const,
    title: 'Disk Space Warning',
    description: 'Disk usage at 75% capacity',
    component: 'storage-node',
    resolved: true,
    metric: 'DiskUsage',
    value: 75,
  },
];

export default function AnomaliesPage() {
  const { anomalies, addAnomaly, resolveAnomaly } = useAnomaliesStore();

  useEffect(() => {
    // Initialize with mock data
    const mockAnomalies = generateMockAnomalies();
    mockAnomalies.forEach((anomaly) => {
      addAnomaly(anomaly);
    });
  }, [addAnomaly]);

  const unresolved = anomalies.filter((a) => !a.resolved);
  const resolved = anomalies.filter((a) => a.resolved);

  const stats = [
    {
      label: 'Critical Issues',
      value: unresolved.filter((a) => a.severity === 'critical').length,
      icon: <AlertCircle className="text-red-500" size={24} />,
    },
    {
      label: 'Total Anomalies',
      value: anomalies.length,
      icon: <TrendingUp className="text-blue-500" size={24} />,
    },
    {
      label: 'Resolved',
      value: resolved.length,
      icon: <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
        <div className="w-6 h-6 rounded-full bg-green-500" />
      </motion.div>,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Anomalies</h1>
          <p className="text-muted-foreground mt-2">Detected anomalies and threshold violations in your cluster</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 glow-red"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div>
            <h2 className="text-lg font-bold mb-4">Active Issues ({unresolved.length})</h2>
            <div className="space-y-3">
              {unresolved.length > 0 ? (
                unresolved.map((anomaly) => (
                  <AnomalyCard
                    key={anomaly.id}
                    anomaly={anomaly}
                    onResolve={resolveAnomaly}
                  />
                ))
              ) : (
                <div className="glass rounded-xl p-6 text-center glow-red">
                  <p className="text-muted-foreground">No active anomalies detected</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-4">Resolved ({resolved.length})</h2>
            <div className="space-y-3">
              {resolved.map((anomaly) => (
                <AnomalyCard key={anomaly.id} anomaly={anomaly} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
