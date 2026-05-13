'use client';

import { AppLayout } from '@/components/app-layout';
import { motion } from 'framer-motion';
import { Bell, Shield, Database, Zap, LogOut } from 'lucide-react';

const settingsSections = [
  {
    title: 'Notifications',
    icon: <Bell className="text-blue-500" size={24} />,
    settings: [
      { label: 'Email Alerts', enabled: true },
      { label: 'Slack Integration', enabled: false },
      { label: 'SMS Alerts', enabled: false },
      { label: 'Alert Threshold', value: 'High' },
    ],
  },
  {
    title: 'Security',
    icon: <Shield className="text-green-500" size={24} />,
    settings: [
      { label: 'Two-Factor Authentication', enabled: true },
      { label: 'API Key Rotation', value: 'Every 30 days' },
      { label: 'Session Timeout', value: '30 minutes' },
    ],
  },
  {
    title: 'Data Management',
    icon: <Database className="text-purple-500" size={24} />,
    settings: [
      { label: 'Metrics Retention', value: '30 days' },
      { label: 'Auto-backup', enabled: true },
      { label: 'Backup Frequency', value: 'Daily' },
    ],
  },
  {
    title: 'Performance',
    icon: <Zap className="text-yellow-500" size={24} />,
    settings: [
      { label: 'Enable Caching', enabled: true },
      { label: 'Query Optimization', enabled: true },
      { label: 'Compression', enabled: true },
    ],
  },
];

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your cluster preferences and integrations</p>
        </motion.div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="glass rounded-xl p-6 glow-red"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-muted rounded-lg">{section.icon}</div>
                <h2 className="text-xl font-bold">{section.title}</h2>
              </div>

              <div className="space-y-4">
                {section.settings.map((setting, settingIndex) => (
                  <motion.div
                    key={setting.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (sectionIndex * 0.1) + (settingIndex * 0.05) }}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="font-medium text-sm">{setting.label}</p>
                    </div>
                    <div>
                      {'enabled' in setting ? (
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={setting.enabled}
                            className="w-5 h-5 rounded"
                          />
                        </label>
                      ) : (
                        <select className="px-3 py-1 bg-muted rounded border border-border text-sm">
                          <option>{setting.value}</option>
                        </select>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Account Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-6 glow-red"
        >
          <h2 className="text-xl font-bold mb-6">Account</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="font-medium text-sm">Email</p>
                <p className="text-xs text-muted-foreground">admin@example.com</p>
              </div>
              <button className="text-xs text-red-500 hover:text-red-600">Change</button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="font-medium text-sm">Password</p>
                <p className="text-xs text-muted-foreground">Last changed 2 months ago</p>
              </div>
              <button className="text-xs text-red-500 hover:text-red-600">Update</button>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <LogOut size={18} />
              Sign Out
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
