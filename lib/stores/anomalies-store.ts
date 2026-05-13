import { create } from 'zustand';

export interface Anomaly {
  id: string;
  timestamp: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  component: string;
  resolved: boolean;
  metric: string;
  value: number;
}

export interface AnomaliesState {
  anomalies: Anomaly[];
  addAnomaly: (anomaly: Anomaly) => void;
  resolveAnomaly: (id: string) => void;
  removeAnomaly: (id: string) => void;
  getUnresolvedAnomalies: () => Anomaly[];
  getAnomaliesBySeverity: (severity: string) => Anomaly[];
}

export const useAnomaliesStore = create<AnomaliesState>((set, get) => ({
  anomalies: [],

  addAnomaly: (anomaly: Anomaly) =>
    set((state) => ({
      anomalies: [anomaly, ...state.anomalies],
    })),

  resolveAnomaly: (id: string) =>
    set((state) => ({
      anomalies: state.anomalies.map((a) => (a.id === id ? { ...a, resolved: true } : a)),
    })),

  removeAnomaly: (id: string) =>
    set((state) => ({
      anomalies: state.anomalies.filter((a) => a.id !== id),
    })),

  getUnresolvedAnomalies: () => {
    return get().anomalies.filter((a) => !a.resolved);
  },

  getAnomaliesBySeverity: (severity: string) => {
    return get().anomalies.filter((a) => a.severity === severity);
  },
}));
