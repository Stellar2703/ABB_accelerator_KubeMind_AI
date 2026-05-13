'use client';

import { AppLayout } from '@/components/app-layout';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Wifi, TrendingUp, Zap } from 'lucide-react';

const networkData = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  ingress: Math.random() * 100 + 50,
  egress: Math.random() * 100 + 40,
  latency: Math.random() * 50 + 10,
}));

const connections = [
  { name: 'API Gateway', status: 'Connected', latency: '2.4ms', bandwidth: '125 Mbps' },
  { name: 'Database', status: 'Connected', latency: '3.2ms', bandwidth: '89 Mbps' },
  { name: 'Cache', status: 'Connected', latency: '0.5ms', bandwidth: '234 Mbps' },
  { name: 'Message Queue', status: 'Connected', latency: '1.1ms', bandwidth: '156 Mbps' },
];

export default function NetworkPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Network</h1>
          <p className="text-muted-foreground mt-2">Monitor network traffic and connectivity</p>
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
                <p className="text-muted-foreground text-sm">Total Ingress</p>
                <p className="text-3xl font-bold mt-2">5.2 Gbps</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <Wifi className="text-blue-500" size={24} />
              </div>
            </div>
          </motion.div>
          <motion.div className="glass rounded-xl p-6 glow-red">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Egress</p>
                <p className="text-3xl font-bold mt-2">3.8 Gbps</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <TrendingUp className="text-green-500" size={24} />
              </div>
            </div>
          </motion.div>
          <motion.div className="glass rounded-xl p-6 glow-red">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Avg Latency</p>
                <p className="text-3xl font-bold mt-2">28.4ms</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <Zap className="text-red-500" size={24} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-6 glow-red"
        >
          <h2 className="text-lg font-bold mb-4">Traffic (Last 24 Hours)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={networkData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
              <XAxis dataKey="time" stroke="rgb(107,114,128)" />
              <YAxis stroke="rgb(107,114,128)" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #E5E7EB' }}
                labelStyle={{ color: '#F8F9FB' }}
              />
              <Area type="monotone" dataKey="ingress" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
              <Area type="monotone" dataKey="egress" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Latency Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-xl p-6 glow-red"
        >
          <h2 className="text-lg font-bold mb-4">Latency Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={networkData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
              <XAxis dataKey="time" stroke="rgb(107,114,128)" />
              <YAxis stroke="rgb(107,114,128)" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #E5E7EB' }}
                labelStyle={{ color: '#F8F9FB' }}
              />
              <Line type="monotone" dataKey="latency" stroke="#DC2626" dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Active Connections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-bold">Active Connections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {connections.map((conn, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass rounded-xl p-4 glow-red"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold">{conn.name}</h3>
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Latency: <span className="font-bold text-foreground">{conn.latency}</span></p>
                  <p>Bandwidth: <span className="font-bold text-foreground">{conn.bandwidth}</span></p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
