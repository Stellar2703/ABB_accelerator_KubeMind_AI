'use client';

import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface RestartEvent {
  id: string;
  podName: string;
  reason: string;
  timestamp: number;
}

interface PodRestartTimelineProps {
  events?: RestartEvent[];
  title?: string;
}

const generateMockRestartEvents = (): RestartEvent[] => {
  const reasons = ['CrashLoopBackOff', 'OOMKilled', 'HealthCheckFailed'];
  return Array.from({ length: 5 }, (_, i) => ({
    id: `restart-${i}`,
    podName: `pod-${Math.floor(Math.random() * 5) + 1}`,
    reason: reasons[Math.floor(Math.random() * reasons.length)],
    timestamp: Date.now() - i * 3600000,
  }));
};

const getReasonColor = (reason: string): string => {
  if (reason === 'CrashLoopBackOff') return 'bg-destructive';
  if (reason === 'OOMKilled') return 'bg-[#FF6B35]';
  return 'bg-[#F7931E]';
};

const formatTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Now';
};

export function PodRestartTimeline({
  events = generateMockRestartEvents(),
  title = 'Pod Restarts',
}: PodRestartTimelineProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-md p-6 border border-border"
    >
      <h2 className="text-base font-bold mb-4 text-foreground">{title}</h2>
      
      <div className="space-y-2 max-h-56 overflow-y-auto">
        {events.length === 0 ? (
          <p className="text-muted-foreground text-sm">No restart events</p>
        ) : (
          events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-2 bg-card rounded border border-border text-sm"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full ${getReasonColor(event.reason)} flex-shrink-0`} />
                <div className="truncate">
                  <p className="text-foreground truncate">{event.podName}</p>
                  <p className="text-muted-foreground text-xs">{event.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground text-xs flex-shrink-0 ml-2">
                <Clock size={12} />
                {formatTime(event.timestamp)}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
