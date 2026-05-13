'use client';

import { AppLayout } from '@/components/app-layout';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Database, TrendingUp, AlertTriangle } from 'lucide-react';

const storageData = [
  { name: 'Applications', value: 245, color: '#3B82F6' },
  { name: 'Databases', value: 512, color: '#10B981' },
  { name: 'Logs', value: 128, color: '#F59E0B' },
  { name: 'Backups', value: 256, color: '#8B5CF6' },
];

const volumeData = [
  { name: 'pvc-app-1', used: 45, total: 100, status: 'healthy' },
  { name: 'pvc-db-1', used: 89, total: 200, status: 'warning' },
  { name: 'pvc-logs-1', used: 78, total: 100, status: 'warning' },
  { name: 'pvc-backup-1', used: 234, total: 500, status: 'healthy' },
];

const performanceData = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  'Read Speed': Math.random() * 500 + 300,
  'Write Speed': Math.random() * 400 + 200,
}));

export default function StoragePage() {
  const totalStorage = storageData.reduce((sum, item) => sum + item.value, 0);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Storage</h1>
          <p className="text-muted-foreground mt-2">Monitor persistent volumes and storage performance</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <motion.div className="glass rounded-xl p-6 glow-red">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Used</p>
                <p className="text-3xl font-bold mt-2">{totalStorage}GB</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <Database className="text-blue-500" size={24} />
              </div>
            </div>
          </motion.div>
          <motion.div className="glass rounded-xl p-6 glow-red">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Available</p>
                <p className="text-3xl font-bold mt-2">512GB</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <TrendingUp className="text-green-500" size={24} />
              </div>
            </div>
          </motion.div>
          <motion.div className="glass rounded-xl p-6 glow-red">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Warnings</p>
                <p className="text-3xl font-bold mt-2">2</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <AlertTriangle className="text-yellow-500" size={24} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Storage Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl p-6 glow-red"
          >
            <h2 className="text-lg font-bold mb-4">Storage Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={storageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {storageData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-bold">{item.value}GB</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Performance Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-xl p-6 glow-red"
          >
            <h2 className="text-lg font-bold mb-4">I/O Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
                <XAxis dataKey="month" stroke="rgb(107,114,128)" />
                <YAxis stroke="rgb(107,114,128)" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #E5E7EB' }}
                  labelStyle={{ color: '#F8F9FB' }}
                />
                <Bar dataKey="Read Speed" fill="#3B82F6" />
                <Bar dataKey="Write Speed" fill="#DC2626" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Volumes Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-bold">Persistent Volumes</h2>
          <div className="space-y-2">
            {volumeData.map((volume, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass rounded-xl p-4 glow-red"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">{volume.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    volume.status === 'healthy' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {volume.status}
                  </span>
                </div>
                <div className="space-y-1 mb-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{volume.used}GB / {volume.total}GB</span>
                    <span className="font-bold">{Math.round((volume.used / volume.total) * 100)}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(volume.used / volume.total) * 100}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full ${volume.status === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
