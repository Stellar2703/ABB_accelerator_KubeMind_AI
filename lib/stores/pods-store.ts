import { create } from 'zustand';

export interface Pod {
  id: string;
  name: string;
  namespace: string;
  status: 'Running' | 'Pending' | 'Failed' | 'CrashLoopBackOff';
  cpu: number;
  memory: number;
  restarts: number;
  uptime: number; // in seconds
  image: string;
  node: string;
}

export interface PodsState {
  pods: Pod[];
  selectedPod: Pod | null;
  setPods: (pods: Pod[]) => void;
  addPod: (pod: Pod) => void;
  updatePod: (id: string, updates: Partial<Pod>) => void;
  removePod: (id: string) => void;
  selectPod: (pod: Pod | null) => void;
}

export const usePodsStore = create<PodsState>((set) => ({
  pods: [],
  selectedPod: null,

  setPods: (pods: Pod[]) => set({ pods }),

  addPod: (pod: Pod) =>
    set((state) => ({
      pods: [...state.pods, pod],
    })),

  updatePod: (id: string, updates: Partial<Pod>) =>
    set((state) => ({
      pods: state.pods.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      selectedPod: state.selectedPod?.id === id ? { ...state.selectedPod, ...updates } : state.selectedPod,
    })),

  removePod: (id: string) =>
    set((state) => ({
      pods: state.pods.filter((p) => p.id !== id),
      selectedPod: state.selectedPod?.id === id ? null : state.selectedPod,
    })),

  selectPod: (pod: Pod | null) => set({ selectedPod: pod }),
}));
