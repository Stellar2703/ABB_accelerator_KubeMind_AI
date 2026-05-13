'use client';

import { useEffect, useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useTopologyStore } from '@/lib/stores/topology-store';
import { motion } from 'framer-motion';

const nodeColors = {
  service: '#DC2626',
  pod: '#3B82F6',
  database: '#10B981',
  cache: '#F59E0B',
  queue: '#8B5CF6',
  external: '#6B7280',
};

const statusColors = {
  healthy: '#10B981',
  degraded: '#F59E0B',
  unhealthy: '#DC2626',
};

export function TopologyDiagram() {
  const { nodes: storeNodes, edges: storeEdges, setNodes, setEdges } = useTopologyStore();
  const [nodes, setNodesState, onNodesChange] = useNodesState([]);
  const [edges, setEdgesState, onEdgesChange] = useEdgesState([]);

  // Initialize with mock topology data
  useEffect(() => {
    const mockNodes: Node[] = [
      {
        id: 'api',
        data: { label: 'API Gateway' },
        position: { x: 250, y: 50 },
        style: {
          background: nodeColors.service,
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: 'bold',
          border: `3px solid ${statusColors.healthy}`,
        },
      },
      {
        id: 'web',
        data: { label: 'Web Service' },
        position: { x: 50, y: 200 },
        style: {
          background: nodeColors.service,
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: 'bold',
          border: `3px solid ${statusColors.healthy}`,
        },
      },
      {
        id: 'auth',
        data: { label: 'Auth Service' },
        position: { x: 250, y: 200 },
        style: {
          background: nodeColors.service,
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: 'bold',
          border: `3px solid ${statusColors.healthy}`,
        },
      },
      {
        id: 'db',
        data: { label: 'PostgreSQL' },
        position: { x: 450, y: 200 },
        style: {
          background: nodeColors.database,
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: 'bold',
          border: `3px solid ${statusColors.healthy}`,
        },
      },
      {
        id: 'cache',
        data: { label: 'Redis Cache' },
        position: { x: 250, y: 350 },
        style: {
          background: nodeColors.cache,
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: 'bold',
          border: `3px solid ${statusColors.degraded}`,
        },
      },
      {
        id: 'queue',
        data: { label: 'Message Queue' },
        position: { x: 450, y: 350 },
        style: {
          background: nodeColors.queue,
          color: 'white',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: 'bold',
          border: `3px solid ${statusColors.healthy}`,
        },
      },
    ];

    const mockEdges: Edge[] = [
      { id: 'api-web', source: 'api', target: 'web', animated: true, label: '2.4ms' },
      { id: 'api-auth', source: 'api', target: 'auth', animated: true, label: '1.8ms' },
      { id: 'auth-db', source: 'auth', target: 'db', animated: true, label: '3.2ms' },
      { id: 'web-cache', source: 'web', target: 'cache', animated: false, label: '0.5ms' },
      { id: 'web-queue', source: 'web', target: 'queue', animated: true, label: '1.1ms' },
      { id: 'cache-db', source: 'cache', target: 'db', animated: false, label: '2.1ms' },
    ];

    setNodesState(mockNodes);
    setEdgesState(mockEdges);
    setNodes(mockNodes as any);
    setEdges(mockEdges);
  }, [setNodesState, setEdgesState, setNodes, setEdges]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-xl overflow-hidden glow-red"
      style={{ height: '600px' }}
    >
      <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}>
        <Background color="#E5E7EB" />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </motion.div>
  );
}
