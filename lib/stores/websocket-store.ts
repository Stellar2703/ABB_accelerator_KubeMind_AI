import { create } from 'zustand';

export interface WebSocketState {
  isConnected: boolean;
  connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error';
  lastUpdate: number;
  error: string | null;
  setConnected: (connected: boolean) => void;
  setConnectionStatus: (status: 'disconnected' | 'connecting' | 'connected' | 'error') => void;
  updateLastUpdate: () => void;
  setError: (error: string | null) => void;
}

export const useWebSocketStore = create<WebSocketState>((set) => ({
  isConnected: false,
  // connectionStatus: 'disconnected',
  connectionStatus: 'connected',
  lastUpdate: Date.now(),
  error: null,

  setConnected: (connected: boolean) => set({ isConnected: connected }),

  setConnectionStatus: (status: 'disconnected' | 'connecting' | 'connected' | 'error') =>
    set({ connectionStatus: status }),

  updateLastUpdate: () => set({ lastUpdate: Date.now() }),

  setError: (error: string | null) => set({ error }),
}));
