'use client';

import { AppLayout } from '@/components/app-layout';
import { TopologyDiagram } from '@/components/topology-diagram';
import { useTopologyStore } from '@/lib/stores/topology-store';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function TopologyPage() {
  const { selectedNode } = useTopologyStore();

  const stats = [
    { label: 'Total Services', value: 6, color: 'bg-blue-500' },
    { label: 'Healthy', value: 5, color: 'bg-green-500' },
    { label: 'Degraded', value: 1, color: 'bg-yellow-500' },
    { label: 'Failed', value: 0, color: 'bg-red-500' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Service Topology</h1>
          <p className="text-muted-foreground mt-2">Visualize your microservices architecture and dependencies</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-4 glow-red"
            >
              <p className="text-muted-foreground text-sm">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
              <div className={`w-1 h-1 ${stat.color} rounded-full mt-2`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Main Diagram */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <TopologyDiagram />
        </motion.div>

        {/* Selected Node Details */}
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-6 glow-red"
          >
            <h2 className="text-lg font-bold mb-4">Node Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-muted-foreground text-sm">Name</p>
                <p className="font-bold">{selectedNode.label}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Type</p>
                <p className="font-bold capitalize">{selectedNode.type}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Status</p>
                <div className="flex items-center gap-2 mt-1">
                  {selectedNode.status === 'healthy' && <CheckCircle2 className="text-green-500" size={18} />}
                  {selectedNode.status === 'degraded' && <AlertTriangle className="text-yellow-500" size={18} />}
                  {selectedNode.status === 'unhealthy' && <AlertCircle className="text-red-500" size={18} />}
                  <span className="font-bold capitalize">{selectedNode.status}</span>
                </div>
              </div>
              {selectedNode.replicas && (
                <div>
                  <p className="text-muted-foreground text-sm">Replicas</p>
                  <p className="font-bold">{selectedNode.replicas}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
