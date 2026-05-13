'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { PodsTable } from '@/components/pods-table';
import { usePodsStore } from '@/lib/stores/pods-store';
import { motion } from 'framer-motion';
import { Boxes, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Pod } from '@/lib/stores/pods-store';

const generateMockPods = () => {
  const statuses = ['Running', 'Pending', 'Failed', 'CrashLoopBackOff'] as const;
  const namespaces = ['default', 'kube-system', 'monitoring', 'ingress-nginx'];
  const images = [
    'nginx:latest',
    'postgres:14',
    'redis:7',
    'app:v1.0',
    'api:latest',
  ];

  return Array.from({ length: 24 }, (_, i) => ({
    id: `pod-${i}`,
    name: `pod-${i}`,
    namespace: namespaces[Math.floor(Math.random() * namespaces.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    cpu: Math.random() * 80,
    memory: Math.random() * 90,
    restarts: Math.floor(Math.random() * 5),
    uptime: Math.floor(Math.random() * 86400),
    image: images[Math.floor(Math.random() * images.length)],
    node: `node-${Math.floor(Math.random() * 3) + 1}`,
  }));
};

export default function PodsPage() {
  const { pods, selectedPod, selectPod, setPods } = usePodsStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    setPods(generateMockPods());
  }, [setPods]);

  const filteredPods = pods.filter((pod) => {
    const matchesSearch = pod.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || pod.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: 'Total Pods', value: pods.length, icon: <Boxes className="text-blue-500" size={24} /> },
    {
      label: 'Running',
      value: pods.filter((p) => p.status === 'Running').length,
      icon: <CheckCircle2 className="text-green-500" size={24} />,
    },
    {
      label: 'Failed',
      value: pods.filter((p) => p.status === 'Failed' || p.status === 'CrashLoopBackOff').length,
      icon: <AlertCircle className="text-red-500" size={24} />,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Pods</h1>
          <p className="text-muted-foreground mt-2">Manage and monitor all pods in your cluster</p>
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

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4"
        >
          <input
            type="text"
            placeholder="Search pods by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 glass rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 glass rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="all">All Status</option>
            <option value="Running">Running</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
            <option value="CrashLoopBackOff">CrashLoopBackOff</option>
          </select>
        </motion.div>

        {/* Pods Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <PodsTable pods={filteredPods} onSelectPod={selectPod} />
        </motion.div>

        {/* Selected Pod Details */}
        {selectedPod && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-6 glow-red"
          >
            <h2 className="text-lg font-bold mb-4">Pod Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-muted-foreground text-sm">Name</p>
                <p className="font-bold">{selectedPod.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Namespace</p>
                <p className="font-bold">{selectedPod.namespace}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Image</p>
                <p className="font-bold text-sm">{selectedPod.image}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Node</p>
                <p className="font-bold">{selectedPod.node}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">CPU Usage</p>
                <p className="font-bold">{selectedPod.cpu.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Memory Usage</p>
                <p className="font-bold">{selectedPod.memory.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Restarts</p>
                <p className="font-bold">{selectedPod.restarts}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Status</p>
                <p className="font-bold capitalize text-green-500">{selectedPod.status}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
