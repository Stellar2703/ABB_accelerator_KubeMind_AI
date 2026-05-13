import { create } from 'zustand';

export interface Insight {
  id: string;
  timestamp: number;
  title: string;
  description: string;
  category: 'performance' | 'reliability' | 'security' | 'optimization';
  confidence: number; // 0-100
  actionItems: string[];
  relatedPods: string[];
  impact: 'low' | 'medium' | 'high';
}

export interface InsightsState {
  insights: Insight[];
  addInsight: (insight: Insight) => void;
  removeInsight: (id: string) => void;
  getInsightsByCategory: (category: string) => Insight[];
  getHighConfidenceInsights: () => Insight[];
}

export const useInsightsStore = create<InsightsState>((set, get) => ({
  insights: [],

  addInsight: (insight: Insight) =>
    set((state) => ({
      insights: [insight, ...state.insights],
    })),

  removeInsight: (id: string) =>
    set((state) => ({
      insights: state.insights.filter((i) => i.id !== id),
    })),

  getInsightsByCategory: (category: string) => {
    return get().insights.filter((i) => i.category === category);
  },

  getHighConfidenceInsights: () => {
    return get().insights.filter((i) => i.confidence >= 75);
  },
}));
