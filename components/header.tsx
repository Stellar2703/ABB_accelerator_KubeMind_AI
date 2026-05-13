'use client';

import { Bell, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWebSocketStore } from '@/lib/stores/websocket-store';
import { useAnomaliesStore } from '@/lib/stores/anomalies-store';
import { ThemeToggle } from '@/components/theme-toggle';

export function Header() {
  const { connectionStatus } = useWebSocketStore();
  const { getUnresolvedAnomalies } = useAnomaliesStore();
  const unresolved = getUnresolvedAnomalies();

  const statusColors = {
    connected: 'bg-[#06D6A0]',
    connecting: 'bg-[#F7931E]',
    error: 'bg-[#DC3545]',
    disconnected: 'bg-[#8a92a8]',
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 bg-background border-b border-border z-50 ml-64"
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a92a8]" />
            <input
              type="text"
              placeholder="Search pods, services..."
              className="w-full pl-10 pr-4 py-2 bg-card rounded-md border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 ml-6">
          {/* Connection Status */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: connectionStatus === 'connected' ? 3 : 1, repeat: Infinity }}
            className="flex items-center gap-2 px-3 py-2 rounded-md bg-card border border-border"
          >
            <div className={`w-2 h-2 rounded-full ${statusColors[connectionStatus]}`} />
            <span className="text-sm font-medium text-muted-foreground capitalize">{connectionStatus}</span>
          </motion.div>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="relative p-2 hover:bg-accent rounded-md transition-colors"
          >
            <Bell size={20} />
            {unresolved.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1 right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center"
              >
                {unresolved.length > 9 ? '9+' : unresolved.length}
              </motion.span>
            )}
          </motion.button>

          {/* User Menu */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="p-2 hover:bg-accent rounded-md transition-colors"
          >
            <User size={20} />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
