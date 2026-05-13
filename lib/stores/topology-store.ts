import { create } from 'zustand';

export interface TopologyNode {
  id: string;
  label: string;
  type: 'service' | 'pod' | 'database' | 'cache' | 'queue' | 'external';
  status: 'healthy' | 'degraded' | 'unhealthy';
  replicas?: number;
  position?: { x: number; y: number };
}

export interface TopologyEdge {
  id: string;
  source: string;
  target: string;
  latency?: number; // in ms
  errorRate?: number; // 0-100
}

export interface TopologyState {
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  selectedNode: TopologyNode | null;
  setNodes: (nodes: TopologyNode[]) => void;
  setEdges: (edges: TopologyEdge[]) => void;
  addNode: (node: TopologyNode) => void;
  addEdge: (edge: TopologyEdge) => void;
  selectNode: (node: TopologyNode | null) => void;
  updateNodeStatus: (id: string, status: 'healthy' | 'degraded' | 'unhealthy') => void;
}

export const useTopologyStore = create<TopologyState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  setNodes: (nodes: TopologyNode[]) => set({ nodes }),

  setEdges: (edges: TopologyEdge[]) => set({ edges }),

  addNode: (node: TopologyNode) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  addEdge: (edge: TopologyEdge) =>
    set((state) => ({
      edges: [...state.edges, edge],
    })),

  selectNode: (node: TopologyNode | null) => set({ selectedNode: node }),

  updateNodeStatus: (id: string, status: 'healthy' | 'degraded' | 'unhealthy') =>
    set((state) => ({
      nodes: state.nodes.map((n) => (n.id === id ? { ...n, status } : n)),
      selectedNode: state.selectedNode?.id === id ? { ...state.selectedNode, status } : state.selectedNode,
    })),
}));
