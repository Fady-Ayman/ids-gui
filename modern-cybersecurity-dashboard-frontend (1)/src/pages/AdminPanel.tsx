import { useState } from 'react';
import {
  Shield,
  Cpu,
  HardDrive,
  Activity,
  RefreshCw,
  Server,
  Clock,
  FileText,
  Database,
  Settings,
  Play,
  Square,
  RotateCcw
} from 'lucide-react';
import { systemStatus, alertLogs } from '../data/mockData';

export default function AdminPanel() {
  const [isReloading, setIsReloading] = useState(false);

  const handleReload = () => {
    setIsReloading(true);
    setTimeout(() => setIsReloading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Shield className="text-cyan-400" />
            Admin Panel
          </h1>
          <p className="text-gray-400 mt-1">System management and configuration</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReload}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors ${isReloading ? 'opacity-50' : ''}`}
          >
            <RefreshCw size={18} className={isReloading ? 'animate-spin' : ''} />
            Reload Config
          </button>
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-green-500/20">
                <Server className="text-green-400" size={24} />
              </div>
              <span className="text-gray-400">IDS Status</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-green-400 text-sm font-medium">Active</span>
            </div>
          </div>
          <p className="text-white text-lg font-semibold">Running</p>
          <p className="text-sm text-gray-400 mt-1">Uptime: {systemStatus.uptime}</p>
        </div>

        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-green-500/20">
                <Shield className="text-green-400" size={24} />
              </div>
              <span className="text-gray-400">IPS Status</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-green-400 text-sm font-medium">Active</span>
            </div>
          </div>
          <p className="text-white text-lg font-semibold">Blocking Mode</p>
          <p className="text-sm text-gray-400 mt-1">Protection enabled</p>
        </div>

        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-cyan-500/20">
              <Database className="text-cyan-400" size={24} />
            </div>
            <span className="text-gray-400">Signature DB</span>
          </div>
          <p className="text-white text-lg font-semibold">v{systemStatus.signatureVersion}</p>
          <p className="text-sm text-gray-400 mt-1">Updated: {systemStatus.lastUpdate}</p>
        </div>

        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-purple-500/20">
              <Clock className="text-purple-400" size={24} />
            </div>
            <span className="text-gray-400">Last Update</span>
          </div>
          <p className="text-white text-lg font-semibold">35 mins ago</p>
          <p className="text-sm text-gray-400 mt-1">Auto-update: Enabled</p>
        </div>
      </div>

      {/* Resource Usage */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Cpu className="text-cyan-400" size={20} />
              <span className="text-gray-400">CPU Usage</span>
            </div>
            <span className="text-white font-bold">{systemStatus.cpuUsage}%</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                systemStatus.cpuUsage < 50 ? 'bg-green-500' : systemStatus.cpuUsage < 80 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${systemStatus.cpuUsage}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">Normal operating range</p>
        </div>

        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Activity className="text-cyan-400" size={20} />
              <span className="text-gray-400">Memory Usage</span>
            </div>
            <span className="text-white font-bold">{systemStatus.memoryUsage}%</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                systemStatus.memoryUsage < 50 ? 'bg-green-500' : systemStatus.memoryUsage < 80 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${systemStatus.memoryUsage}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">8.2 GB / 12 GB used</p>
        </div>

        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <HardDrive className="text-cyan-400" size={20} />
              <span className="text-gray-400">Disk Usage</span>
            </div>
            <span className="text-white font-bold">{systemStatus.diskUsage}%</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                systemStatus.diskUsage < 50 ? 'bg-green-500' : systemStatus.diskUsage < 80 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${systemStatus.diskUsage}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">175 GB / 500 GB used</p>
        </div>
      </div>

      {/* Control Panel & Logs */}
      <div className="grid grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Settings className="text-cyan-400" size={20} />
            Control Panel
          </h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-green-500/50 hover:bg-green-500/10 transition-all group">
              <Play className="text-green-400 group-hover:text-green-300" size={20} />
              <div className="text-left">
                <p className="text-white font-medium">Start Service</p>
                <p className="text-xs text-gray-400">Start all IDS/IPS services</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-red-500/50 hover:bg-red-500/10 transition-all group">
              <Square className="text-red-400 group-hover:text-red-300" size={20} />
              <div className="text-left">
                <p className="text-white font-medium">Stop Service</p>
                <p className="text-xs text-gray-400">Stop all IDS/IPS services</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-all group">
              <RotateCcw className="text-yellow-400 group-hover:text-yellow-300" size={20} />
              <div className="text-left">
                <p className="text-white font-medium">Restart Service</p>
                <p className="text-xs text-gray-400">Restart all services</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all group">
              <Database className="text-cyan-400 group-hover:text-cyan-300" size={20} />
              <div className="text-left">
                <p className="text-white font-medium">Update Signatures</p>
                <p className="text-xs text-gray-400">Download latest rules</p>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Logs */}
        <div className="col-span-2 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FileText className="text-cyan-400" size={20} />
            System Logs Preview
          </h3>
          <div className="bg-slate-800/50 rounded-lg p-4 font-mono text-xs max-h-[400px] overflow-y-auto custom-scrollbar">
            {alertLogs.slice(0, 8).map((log) => (
              <div key={log.id} className="mb-3 last:mb-0">
                <span className="text-gray-500">[{log.timestamp}]</span>{' '}
                <span className={`font-bold ${
                  log.severity === 'CRITICAL' ? 'text-red-500' :
                  log.severity === 'HIGH' ? 'text-orange-500' :
                  log.severity === 'MEDIUM' ? 'text-yellow-500' :
                  'text-green-500'
                }`}>[{log.severity}]</span>{' '}
                <span className="text-white">{log.signature}</span>
                <br />
                <span className="text-gray-400">Src:</span>{' '}
                <span className="text-cyan-400">{log.srcIp}:{log.srcPort}</span>{' '}
                <span className="text-gray-500">→</span>{' '}
                <span className="text-gray-400">Dst:</span>{' '}
                <span className="text-orange-400">{log.dstIp}:{log.dstPort}</span>{' '}
                <span className={`${
                  log.action === 'Blocked' ? 'text-red-400' : 'text-green-400'
                }`}>[{log.action}]</span>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-700">
              <p className="text-cyan-400">[INFO] System initialized successfully</p>
              <p className="text-cyan-400">[INFO] Loading {2987} signatures from database</p>
              <p className="text-green-400">[OK] All services started</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1e293b;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
}
