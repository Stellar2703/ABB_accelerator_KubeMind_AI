'use client';

import { useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { MetricCard } from '@/components/metric-card';
import { MetricsChart } from '@/components/metrics-chart';
import { CorrelationHeatmap } from '@/components/correlation-heatmap';
import { ForecastChart } from '@/components/forecast-chart';
import { IOPatternAnalyzer } from '@/components/io-pattern-analyzer';
import { PodRestartTimeline } from '@/components/pod-restart-timeline';
import { LogEventStream } from '@/components/log-event-stream';
import { PodDependencyInsight } from '@/components/pod-dependency-insight';
import { useMetricsStore } from '@/lib/stores/metrics-store';
import { usePodsStore } from '@/lib/stores/pods-store';
import { Cpu, HardDrive, Zap, Database } from 'lucide-react';
import { motion } from 'framer-motion';

// Generate mock data
const generateMockMetrics = () => {
  return {
    timestamp: Date.now(),
    cpu: Math.random() * 100,
    memory: Math.random() * 100,
    network: Math.random() * 100,
    diskIO: Math.random() * 100,
  };
};

const generateMockPods = () => {
  const statuses = ['Running', 'Pending', 'Failed', 'CrashLoopBackOff'] as const;
  const namespaces = ['default', 'kube-system', 'monitoring', 'ingress-nginx'];
  const images = [
    'nginx:latest',
    'postgres:14',
    'redis:7',
    'app:v1.0',
    'api:latest',
  ];

  return Array.from({ length: 12 }, (_, i) => ({
    id: `pod-${i}`,
    name: `pod-${i}`,
    namespace: namespaces[Math.floor(Math.random() * namespaces.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    cpu: Math.random() * 80,
    memory: Math.random() * 90,
    restarts: Math.floor(Math.random() * 5),
    uptime: Math.floor(Math.random() * 86400),
    image: images[Math.floor(Math.random() * images.length)],
    node: `node-${Math.floor(Math.random() * 3) + 1}`,
  }));
};

export default function DashboardPage() {
  const { metrics, cpuAvg, memoryAvg, networkAvg, diskIOAvg, updateMetrics } = useMetricsStore();
  const { pods, setPods } = usePodsStore();

  // Initialize mock data
  useEffect(() => {
    setPods(generateMockPods());

    // Simulate metrics updates
    const interval = setInterval(() => {
      updateMetrics(generateMockMetrics());
    }, 2000);

    return () => clearInterval(interval);
  }, [updateMetrics, setPods]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Real-time cluster monitoring and insights</p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <motion.div variants={itemVariants}>
            <MetricCard
              label="CPU Usage"
              value={cpuAvg.toFixed(1)}
              unit="%"
              icon={<Cpu className="text-red-500" size={24} />}
              trend={Math.random() * 10 - 5}
              color="red"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <MetricCard
              label="Memory Usage"
              value={memoryAvg.toFixed(1)}
              unit="%"
              icon={<HardDrive className="text-green-500" size={24} />}
              trend={Math.random() * 10 - 5}
              color="green"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <MetricCard
              label="Network I/O"
              value={networkAvg.toFixed(1)}
              unit="Mbps"
              icon={<Zap className="text-blue-500" size={24} />}
              trend={Math.random() * 10 - 5}
              color="red"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <MetricCard
              label="Disk I/O"
              value={diskIOAvg.toFixed(1)}
              unit="GB/s"
              icon={<Database className="text-yellow-500" size={24} />}
              trend={Math.random() * 10 - 5}
              color="red"
            />
          </motion.div>
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2">
            <MetricsChart />
          </div>

          {/* Active Pods Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-6 glow-red"
          >
            <h2 className="text-lg font-bold mb-4">Active Pods</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total</span>
                <span className="font-bold text-lg">{pods.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Running</span>
                <span className="font-bold text-green-500">
                  {pods.filter((p) => p.status === 'Running').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Failed</span>
                <span className="font-bold text-red-500">
                  {pods.filter((p) => p.status === 'Failed').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pending</span>
                <span className="font-bold text-yellow-500">
                  {pods.filter((p) => p.status === 'Pending').length}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Advanced Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          {/* Forecast and Correlation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ForecastChart />
            <CorrelationHeatmap />
          </div>

          {/* Storage and Dependencies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <IOPatternAnalyzer />
            <PodDependencyInsight />
          </div>

          {/* Restarts and Logs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PodRestartTimeline />
            <LogEventStream />
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
