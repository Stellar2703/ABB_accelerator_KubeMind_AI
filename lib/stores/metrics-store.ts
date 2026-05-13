import { create } from 'zustand';

export interface Metric {
  timestamp: number;
  cpu: number;
  memory: number;
  network: number;
  diskIO: number;
}

export interface MetricsState {
  metrics: Metric[];
  cpuAvg: number;
  memoryAvg: number;
  networkAvg: number;
  diskIOAvg: number;
  updateMetrics: (metric: Metric) => void;
  clearMetrics: () => void;
}

const calculateAverage = (metrics: Metric[], key: keyof Pick<Metric, 'cpu' | 'memory' | 'network' | 'diskIO'>): number => {
  if (metrics.length === 0) return 0;
  const sum = metrics.reduce((acc, m) => acc + m[key], 0);
  return Math.round((sum / metrics.length) * 100) / 100;
};

export const useMetricsStore = create<MetricsState>((set) => ({
  metrics: [],
  cpuAvg: 0,
  memoryAvg: 0,
  networkAvg: 0,
  diskIOAvg: 0,

  updateMetrics: (metric: Metric) =>
    set((state) => {
      const newMetrics = [...state.metrics, metric].slice(-60); // Keep last 60 metrics
      return {
        metrics: newMetrics,
        cpuAvg: calculateAverage(newMetrics, 'cpu'),
        memoryAvg: calculateAverage(newMetrics, 'memory'),
        networkAvg: calculateAverage(newMetrics, 'network'),
        diskIOAvg: calculateAverage(newMetrics, 'diskIO'),
      };
    }),

  clearMetrics: () =>
    set({
      metrics: [],
      cpuAvg: 0,
      memoryAvg: 0,
      networkAvg: 0,
      diskIOAvg: 0,
    }),
}));
