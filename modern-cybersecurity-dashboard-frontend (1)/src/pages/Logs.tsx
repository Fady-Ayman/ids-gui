import { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Download,
  RefreshCw,
  ChevronDown,
  Terminal,
  Clock
} from 'lucide-react';
import { alertLogs } from '../data/mockData';

export default function Logs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [logFormat, setLogFormat] = useState<'table' | 'raw'>('table');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'text-red-500';
      case 'HIGH': return 'text-orange-500';
      case 'MEDIUM': return 'text-yellow-500';
      case 'LOW': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const filteredLogs = alertLogs.filter(log =>
    log.signature.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.srcIp.includes(searchTerm) ||
    log.dstIp.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <FileText className="text-cyan-400" />
            System Logs
          </h1>
          <p className="text-gray-400 mt-1">IDS/IPS event logs viewer</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLogFormat(logFormat === 'table' ? 'raw' : 'table')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-gray-300 hover:border-cyan-500/50 transition-colors"
          >
            <Terminal size={18} />
            {logFormat === 'table' ? 'Raw View' : 'Table View'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-gray-300 hover:border-cyan-500/50 transition-colors">
            <Download size={18} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors">
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-2xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search logs by signature, IP address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-gray-300 hover:border-cyan-500/50 transition-colors">
          <Filter size={18} />
          Filters
          <ChevronDown size={14} />
        </button>
      </div>

      {/* Log Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        {['Total Logs', 'Critical', 'High', 'Medium', 'Low'].map((label, index) => {
          const counts = [alertLogs.length, alertLogs.filter(l => l.severity === 'CRITICAL').length, alertLogs.filter(l => l.severity === 'HIGH').length, alertLogs.filter(l => l.severity === 'MEDIUM').length, alertLogs.filter(l => l.severity === 'LOW').length];
          const colors = ['text-white', 'text-red-500', 'text-orange-500', 'text-yellow-500', 'text-green-500'];
          const bgColors = ['bg-slate-800/50', 'bg-red-500/10', 'bg-orange-500/10', 'bg-yellow-500/10', 'bg-green-500/10'];
          return (
            <div key={label} className={`rounded-lg ${bgColors[index]} border border-slate-700/50 p-4 text-center`}>
              <p className={`text-2xl font-bold ${colors[index]}`}>{counts[index]}</p>
              <p className="text-sm text-gray-400 mt-1">{label}</p>
            </div>
          );
        })}
      </div>

      {/* Logs Content */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 overflow-hidden">
        {logFormat === 'table' ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50 bg-slate-800/50">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Timestamp</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Severity</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Event</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Source</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Destination</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-400 text-sm font-mono">
                        <Clock size={14} />
                        {log.timestamp}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-bold text-sm ${getSeverityColor(log.severity)}`}>
                        [{log.severity}]
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-white text-sm">{log.signature}</p>
                        <p className="text-gray-500 text-xs mt-1">SID: {log.signatureId}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-cyan-400 font-mono text-sm">{log.srcIp}:{log.srcPort}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-orange-400 font-mono text-sm">{log.dstIp}:{log.dstPort}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                        log.action === 'Blocked' 
                          ? 'bg-red-500/20 text-red-400' 
                          : 'bg-green-500/20 text-green-400'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 font-mono text-sm max-h-[600px] overflow-y-auto custom-scrollbar">
            {filteredLogs.map((log) => (
              <div key={log.id} className="mb-4 leading-relaxed">
                <span className="text-gray-500">[{log.timestamp}]</span>{' '}
                <span className={getSeverityColor(log.severity)}>[{log.severity}]</span>{' '}
                <span className="text-white">{log.signature}</span>
                <br />
                <span className="text-gray-400">Src:</span>{' '}
                <span className="text-cyan-400">{log.srcIp}:{log.srcPort}</span>{' '}
                <span className="text-gray-500">→</span>{' '}
                <span className="text-gray-400">Dst:</span>{' '}
                <span className="text-orange-400">{log.dstIp}:{log.dstPort}</span>
                <br />
                <span className="text-gray-400">Signature ID:</span>{' '}
                <span className="text-purple-400">{log.signatureId}</span>{' '}
                <span className="text-gray-400">| Category:</span>{' '}
                <span className="text-yellow-400">{log.category}</span>
                <br />
                <span className="text-gray-400">Action:</span>{' '}
                <span className={log.action === 'Blocked' ? 'text-red-400' : 'text-green-400'}>
                  {log.action}
                </span>
                <br />
                <span className="text-gray-600">{'─'.repeat(80)}</span>
              </div>
            ))}
          </div>
        )}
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
