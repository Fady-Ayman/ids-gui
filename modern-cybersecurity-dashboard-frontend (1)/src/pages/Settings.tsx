import { useState } from 'react';
import {
  Settings as SettingsIcon,
  Bell,
  Shield,
  Clock,
  Database,
  Save,
  RotateCcw,
  Lock,
  Globe,
  Zap
} from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    realtimeAlerts: true,
    emailNotifications: true,
    autoBlock: true,
    logRetention: '30',
    alertThreshold: 'medium',
    darkMode: true,
    soundAlerts: false,
    twoFactor: true,
    apiAccess: false,
    debugMode: false,
  });

  const [saved, setSaved] = useState(false);

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
        enabled ? 'bg-cyan-500' : 'bg-slate-700'
      }`}
    >
      <div
        className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform duration-200 ${
          enabled ? 'translate-x-8' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <SettingsIcon className="text-cyan-400" />
            Settings
          </h1>
          <p className="text-gray-400 mt-1">Configure system preferences and options</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-gray-300 hover:border-gray-500 transition-colors"
          >
            <RotateCcw size={18} />
            Reset
          </button>
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-colors ${
              saved
                ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 border border-cyan-500/50'
            }`}
          >
            <Save size={18} />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Alert Settings */}
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-red-500/20">
              <Bell className="text-red-400" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Alert Settings</h2>
              <p className="text-sm text-gray-400">Configure notification preferences</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Real-time Alerts</p>
                <p className="text-sm text-gray-400">Show alerts as they happen</p>
              </div>
              <Toggle enabled={settings.realtimeAlerts} onChange={() => handleToggle('realtimeAlerts')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Email Notifications</p>
                <p className="text-sm text-gray-400">Send alerts via email</p>
              </div>
              <Toggle enabled={settings.emailNotifications} onChange={() => handleToggle('emailNotifications')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Sound Alerts</p>
                <p className="text-sm text-gray-400">Play audio for critical alerts</p>
              </div>
              <Toggle enabled={settings.soundAlerts} onChange={() => handleToggle('soundAlerts')} />
            </div>
            <div>
              <p className="text-white font-medium mb-2">Alert Threshold</p>
              <select
                value={settings.alertThreshold}
                onChange={(e) => setSettings(prev => ({ ...prev, alertThreshold: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white focus:outline-none focus:border-cyan-500/50"
              >
                <option value="low">Low (All Alerts)</option>
                <option value="medium">Medium (High + Critical)</option>
                <option value="high">High (Critical Only)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-green-500/20">
              <Shield className="text-green-400" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Security Settings</h2>
              <p className="text-sm text-gray-400">Configure protection options</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Auto-Block Threats</p>
                <p className="text-sm text-gray-400">Automatically block detected threats</p>
              </div>
              <Toggle enabled={settings.autoBlock} onChange={() => handleToggle('autoBlock')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Two-Factor Auth</p>
                <p className="text-sm text-gray-400">Require 2FA for admin access</p>
              </div>
              <Toggle enabled={settings.twoFactor} onChange={() => handleToggle('twoFactor')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">API Access</p>
                <p className="text-sm text-gray-400">Enable REST API endpoints</p>
              </div>
              <Toggle enabled={settings.apiAccess} onChange={() => handleToggle('apiAccess')} />
            </div>
            <div>
              <p className="text-white font-medium mb-2">IP Blocklist Mode</p>
              <select className="w-full px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white focus:outline-none focus:border-cyan-500/50">
                <option value="blacklist">Blacklist (Block listed IPs)</option>
                <option value="whitelist">Whitelist (Allow listed IPs)</option>
                <option value="hybrid">Hybrid Mode</option>
              </select>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-purple-500/20">
              <Database className="text-purple-400" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">System Settings</h2>
              <p className="text-sm text-gray-400">Configure system behavior</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Dark Mode</p>
                <p className="text-sm text-gray-400">Use dark theme interface</p>
              </div>
              <Toggle enabled={settings.darkMode} onChange={() => handleToggle('darkMode')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Debug Mode</p>
                <p className="text-sm text-gray-400">Enable verbose logging</p>
              </div>
              <Toggle enabled={settings.debugMode} onChange={() => handleToggle('debugMode')} />
            </div>
            <div>
              <p className="text-white font-medium mb-2">Log Retention (days)</p>
              <select
                value={settings.logRetention}
                onChange={(e) => setSettings(prev => ({ ...prev, logRetention: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white focus:outline-none focus:border-cyan-500/50"
              >
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="30">30 days</option>
                <option value="60">60 days</option>
                <option value="90">90 days</option>
              </select>
            </div>
            <div>
              <p className="text-white font-medium mb-2">Timezone</p>
              <select className="w-full px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white focus:outline-none focus:border-cyan-500/50">
                <option value="UTC">UTC</option>
                <option value="EST">Eastern Time (EST)</option>
                <option value="PST">Pacific Time (PST)</option>
                <option value="GMT">GMT</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-4">
          <button className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all group">
            <Globe className="text-cyan-400" size={20} />
            <div className="text-left">
              <p className="text-white font-medium">Update Signatures</p>
              <p className="text-xs text-gray-400">Download latest rules</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-green-500/50 hover:bg-green-500/10 transition-all group">
            <Zap className="text-green-400" size={20} />
            <div className="text-left">
              <p className="text-white font-medium">Test Alerts</p>
              <p className="text-xs text-gray-400">Run alert test suite</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-all group">
            <Clock className="text-yellow-400" size={20} />
            <div className="text-left">
              <p className="text-white font-medium">Clear Cache</p>
              <p className="text-xs text-gray-400">Purge temporary data</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all group">
            <Lock className="text-purple-400" size={20} />
            <div className="text-left">
              <p className="text-white font-medium">Export Config</p>
              <p className="text-xs text-gray-400">Download settings backup</p>
            </div>
          </button>
        </div>
      </div>

      {/* About Section */}
      <div className="mt-8 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">SENTINEL IDS v3.2.1</h2>
            <p className="text-gray-400 text-sm mt-1">Last updated: February 14, 2025</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>License: Enterprise</span>
            <span>|</span>
            <span>Build: 2025.02.14.001</span>
          </div>
        </div>
      </div>
    </div>
  );
}
