'use client';

import { motion } from 'framer-motion';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface LogEvent {
  id: string;
  timestamp: number;
  level: 'error' | 'warning' | 'info' | 'debug';
  message: string;
}

interface LogStreamProps {
  events?: LogEvent[];
  title?: string;
}

const generateMockLogEvents = (): LogEvent[] => {
  const levels = ['error', 'warning', 'info', 'debug'] as const;
  const messages = [
    'Pod health check passed',
    'Memory usage at 75%',
    'Network connection established',
    'Volume mount successful',
    'Failed to pull image',
    'Pod evicted from node',
    'Crash detected - restarting',
  ];

  return Array.from({ length: 10 }, (_, i) => ({
    id: `log-${i}`,
    timestamp: Date.now() - i * 30000,
    level: levels[Math.floor(Math.random() * levels.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
  }));
};

const getLevelIcon = (level: string) => {
  switch (level) {
    case 'error':
      return <AlertCircle size={14} className="text-destructive" />;
    case 'warning':
      return <AlertTriangle size={14} className="text-[#F7931E]" />;
    case 'info':
      return <Info size={14} className="text-[#00A8E8]" />;
    default:
      return <Info size={14} className="text-muted-foreground" />;
  }
};

const getLevelColor = (level: string) => {
  switch (level) {
    case 'error':
      return 'text-destructive';
    case 'warning':
      return 'text-[#F7931E]';
    case 'info':
      return 'text-[#00A8E8]';
    default:
      return 'text-muted-foreground';
  }
};

const formatLogTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Now';
};

export function LogEventStream({
  events = generateMockLogEvents(),
  title = 'Log Stream',
}: LogStreamProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-md p-6 border border-border"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">{title}</h2>
      
      <div className="space-y-2 max-h-56 overflow-y-auto">
        {events.length === 0 ? (
          <p className="text-muted-foreground text-sm">No logs</p>
        ) : (
          events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-start gap-2 p-2 bg-card rounded border border-border text-xs"
            >
              <div className="flex-shrink-0 mt-0.5">
                {getLevelIcon(event.level)}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`${getLevelColor(event.level)} text-xs font-mono`}>
                  {event.message}
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  {formatLogTime(event.timestamp)}
                </p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
