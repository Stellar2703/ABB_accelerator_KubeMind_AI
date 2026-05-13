'use client';

import { useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { InsightCard } from '@/components/insight-card';
import { useInsightsStore } from '@/lib/stores/insights-store';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, AlertTriangle } from 'lucide-react';

const generateMockInsights = () => [
  {
    id: `insight-${Date.now()}-1`,
    timestamp: Date.now() - 300000,
    title: 'Cache Hit Rate Declining',
    description: 'Redis cache hit rate has dropped from 92% to 78% over the past hour, indicating potential memory pressure or query pattern changes.',
    category: 'optimization' as const,
    confidence: 94,
    actionItems: [
      'Increase Redis memory allocation',
      'Review cache eviction policies',
      'Analyze query patterns for optimization',
    ],
    relatedPods: ['redis-cache-1', 'api-service-3'],
    impact: 'high' as const,
  },
  {
    id: `insight-${Date.now()}-2`,
    timestamp: Date.now() - 600000,
    title: 'Database Query Performance Improved',
    description: 'Query optimization resulted in 35% improvement in average response time. P99 latency reduced from 850ms to 550ms.',
    category: 'performance' as const,
    confidence: 87,
    actionItems: [
      'Monitor sustained performance over next 24 hours',
      'Consider similar optimizations for other slow queries',
    ],
    relatedPods: ['postgres-db-1', 'api-service-1', 'api-service-2'],
    impact: 'high' as const,
  },
  {
    id: `insight-${Date.now()}-3`,
    timestamp: Date.now() - 900000,
    title: 'Potential DDoS Attack Pattern',
    description: 'Unusual traffic spike detected from multiple IP ranges with similar request patterns. Recommend reviewing WAF rules.',
    category: 'security' as const,
    confidence: 72,
    actionItems: [
      'Review WAF logs and blocked requests',
      'Update rate limiting rules',
      'Monitor traffic patterns over next hour',
    ],
    relatedPods: ['api-gateway-1'],
    impact: 'high' as const,
  },
  {
    id: `insight-${Date.now()}-4`,
    timestamp: Date.now() - 1200000,
    title: 'Pod Resource Scheduling Optimization',
    description: 'Found opportunity to improve resource utilization by consolidating workloads across fewer nodes.',
    category: 'optimization' as const,
    confidence: 81,
    actionItems: [
      'Review node affinity rules',
      'Plan workload migration',
      'Monitor performance during migration',
    ],
    relatedPods: ['worker-1', 'worker-2', 'worker-3'],
    impact: 'medium' as const,
  },
];

export default function InsightsPage() {
  const { insights, addInsight, getHighConfidenceInsights, getInsightsByCategory } = useInsightsStore();

  useEffect(() => {
    // Initialize with mock data
    const mockInsights = generateMockInsights();
    mockInsights.forEach((insight) => {
      addInsight(insight);
    });
  }, [addInsight]);

  const highConfidence = getHighConfidenceInsights();
  const performanceInsights = getInsightsByCategory('performance');
  const securityInsights = getInsightsByCategory('security');

  const stats = [
    {
      label: 'AI Insights Generated',
      value: insights.length,
      icon: <Brain className="text-purple-500" size={24} />,
    },
    {
      label: 'High Confidence',
      value: highConfidence.length,
      icon: <TrendingUp className="text-green-500" size={24} />,
    },
    {
      label: 'Security Alerts',
      value: securityInsights.length,
      icon: <AlertTriangle className="text-orange-500" size={24} />,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">AI Insights</h1>
          <p className="text-muted-foreground mt-2">AI-powered analysis and recommendations for your cluster</p>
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

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-2 border-b border-border"
        >
          <button className="px-4 py-3 font-bold border-b-2 border-red-500 text-red-500">All Insights</button>
          <button className="px-4 py-3 font-bold text-muted-foreground hover:text-foreground transition-colors">
            Performance
          </button>
          <button className="px-4 py-3 font-bold text-muted-foreground hover:text-foreground transition-colors">
            Security
          </button>
          <button className="px-4 py-3 font-bold text-muted-foreground hover:text-foreground transition-colors">
            Optimization
          </button>
        </motion.div>

        {/* Insights Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 gap-4"
        >
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </motion.div>
      </div>
    </AppLayout>
  );
}
