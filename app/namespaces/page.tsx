'use client';

import { AppLayout } from '@/components/app-layout';
import { motion } from 'framer-motion';
import { Database, Cpu, HardDrive } from 'lucide-react';

const namespaces = [
  {
    name: 'default',
    pods: 12,
    cpu: 34.5,
    memory: 45.2,
    storage: 2.3,
    status: 'healthy',
  },
  {
    name: 'kube-system',
    pods: 8,
    cpu: 12.1,
    memory: 28.4,
    storage: 0.8,
    status: 'healthy',
  },
  {
    name: 'monitoring',
    pods: 5,
    cpu: 18.7,
    memory: 56.9,
    storage: 5.2,
    status: 'degraded',
  },
  {
    name: 'ingress-nginx',
    pods: 3,
    cpu: 9.2,
    memory: 15.3,
    storage: 0.2,
    status: 'healthy',
  },
];

export default function NamespacesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Namespaces</h1>
          <p className="text-muted-foreground mt-2">Manage resource allocation across namespaces</p>
        </motion.div>

        {/* Namespaces Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {namespaces.map((ns, index) => (
            <motion.div
              key={ns.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 glow-red"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg">{ns.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{ns.pods} pods running</p>
                </div>
                <div
                  className={`w-3 h-3 rounded-full ${
                    ns.status === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu size={18} className="text-red-500" />
                    <span className="text-sm">CPU</span>
                  </div>
                  <span className="font-bold">{ns.cpu.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HardDrive size={18} className="text-green-500" />
                    <span className="text-sm">Memory</span>
                  </div>
                  <span className="font-bold">{ns.memory.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database size={18} className="text-blue-500" />
                    <span className="text-sm">Storage</span>
                  </div>
                  <span className="font-bold">{ns.storage.toFixed(1)}GB</span>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="mt-4 space-y-2">
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${ns.cpu}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-red-500"
                  />
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${ns.memory}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-green-500"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AppLayout>
  );
}
