'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Dependency {
  id: string;
  source: string;
  target: string;
  connectionType: 'http' | 'grpc' | 'database' | 'cache' | 'message-queue';
  latency: number;
  errorRate: number;
}

interface PodDependencyInsightProps {
  dependencies?: Dependency[];
  title?: string;
}

const generateMockDependencies = (): Dependency[] => {
  return [
    { id: 'dep-1', source: 'api-gateway', target: 'api-service', connectionType: 'http', latency: 12.5, errorRate: 0.2 },
    { id: 'dep-2', source: 'api-service', target: 'postgres-db', connectionType: 'database', latency: 45.3, errorRate: 0.1 },
    { id: 'dep-3', source: 'api-service', target: 'redis-cache', connectionType: 'cache', latency: 2.1, errorRate: 0.05 },
    { id: 'dep-4', source: 'worker', target: 'message-queue', connectionType: 'message-queue', latency: 8.9, errorRate: 0.3 },
    { id: 'dep-5', source: 'api-service', target: 'auth-service', connectionType: 'grpc', latency: 15.2, errorRate: 0.15 },
  ];
};

const getConnectionColor = (type: string) => {
  switch (type) {
    case 'http': return 'text-[#00A8E8]';
    case 'grpc': return 'text-[#06D6A0]';
    case 'database': return 'text-[#F7931E]';
    case 'cache': return 'text-[#FF6B35]';
    case 'message-queue': return 'text-[#DC3545]';
    default: return 'text-[#8a92a8]';
  }
};

const getHealthColor = (errorRate: number) => {
  if (errorRate > 0.5) return 'text-[#DC3545]';
  if (errorRate > 0.2) return 'text-[#F7931E]';
  return 'text-[#06D6A0]';
};

export function PodDependencyInsight({
  dependencies = generateMockDependencies(),
  title = 'Dependencies',
}: PodDependencyInsightProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1a1f3a] rounded-md p-6 border border-[#2a3f5f]"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">{title}</h2>
      
      <div className="space-y-2 max-h-56 overflow-y-auto">
        {dependencies.map((dep, i) => (
          <motion.div
            key={dep.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="p-2 bg-[#0F1629] rounded border border-[#2a3f5f] text-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-foreground truncate font-mono">{dep.source}</span>
                <ArrowRight size={12} className={getConnectionColor(dep.connectionType)} />
                <span className="text-foreground truncate font-mono">{dep.target}</span>
              </div>
              <span className={`${getHealthColor(dep.errorRate)} flex-shrink-0 font-mono ml-2`}>
                {dep.latency.toFixed(0)}ms
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
