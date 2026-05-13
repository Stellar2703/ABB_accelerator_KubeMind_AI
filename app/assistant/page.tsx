'use client';

import { AppLayout } from '@/components/app-layout';
import { AssistantChat } from '@/components/assistant-chat';
import { motion } from 'framer-motion';
import { Lightbulb, Zap, BarChart3 } from 'lucide-react';

const suggestedQuestions = [
  'What is causing the high CPU usage?',
  'How can I optimize my database queries?',
  'Explain the recent anomalies detected',
  'What is the health status of my cluster?',
];

const features = [
  {
    icon: <Zap className="text-red-500" size={24} />,
    title: 'Real-time Analysis',
    description: 'Get instant insights about your cluster health and performance',
  },
  {
    icon: <BarChart3 className="text-blue-500" size={24} />,
    title: 'Predictive Insights',
    description: 'Anticipate issues before they impact your services',
  },
  {
    icon: <Lightbulb className="text-yellow-500" size={24} />,
    title: 'Smart Recommendations',
    description: 'Receive actionable recommendations for optimization',
  },
];

export default function AssistantPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">AI Assistant</h1>
          <p className="text-muted-foreground mt-2">Chat with KubeMind AI to analyze and optimize your cluster</p>
        </motion.div>

        {/* Main Chat Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]"
        >
          {/* Chat */}
          <div className="lg:col-span-2">
            <AssistantChat />
          </div>

          {/* Sidebar */}
          <div className="space-y-4 h-full overflow-y-auto">
            {/* Suggested Questions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-xl p-4 glow-red"
            >
              <h3 className="font-bold mb-3 text-sm">Suggested Questions</h3>
              <div className="space-y-2">
                {suggestedQuestions.map((question, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ x: 4 }}
                    className="w-full text-left text-sm p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="glass rounded-xl p-4 glow-red"
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h4 className="font-bold text-sm">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
