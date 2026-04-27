import { useState } from 'react';
import {
  AlertTriangle,
  Filter,
  Search,
  ChevronDown,
  Eye,
  Ban,
  Clock,
  ArrowUpDown
} from 'lucide-react';
import { alertLogs, AlertLog } from '../data/mockData';

export default function Alerts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [sortField] = useState<string>('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedAlert, setSelectedAlert] = useState<AlertLog | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'text-red-500 bg-red-500/20 border-red-500/50';
      case 'HIGH': return 'text-orange-500 bg-orange-500/20 border-orange-500/50';
      case 'MEDIUM': return 'text-yellow-500 bg-yellow-500/20 border-yellow-500/50';
      case 'LOW': return 'text-green-500 bg-green-500/20 border-green-500/50';
      default: return 'text-gray-500 bg-gray-500/20 border-gray-500/50';
    }
  };

  const filteredAlerts = alertLogs
    .filter(alert => {
      const matchesSearch = alert.signature.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.srcIp.includes(searchTerm) ||
        alert.dstIp.includes(searchTerm);
      const matchesSeverity = severityFilter === 'ALL' || alert.severity === severityFilter;
      return matchesSearch && matchesSeverity;
    })
    .sort((a, b) => {
      if (sortField === 'timestamp') {
        return sortOrder === 'desc' 
          ? new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          : new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <AlertTriangle className="text-red-400" />
            Security Alerts
          </h1>
          <p className="text-gray-400 mt-1">Real-time intrusion detection alerts</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-400 font-medium">{alertLogs.filter(a => a.severity === 'CRITICAL').length} Critical</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search alerts by signature, IP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="appearance-none pl-10 pr-10 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white focus:outline-none focus:border-cyan-500/50 transition-colors cursor-pointer"
          >
            <option value="ALL">All Severities</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={18} />
        </div>
        <button
          onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-gray-300 hover:border-cyan-500/50 transition-colors"
        >
          <ArrowUpDown size={18} />
          <span>{sortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
        </button>
      </div>

      {/* Alerts Table */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Severity</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Timestamp</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Signature</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Source</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Destination</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Protocol</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Action</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.map((alert) => (
                <tr
                  key={alert.id}
                  className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors cursor-pointer"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded text-xs font-bold border ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-400 text-sm font-mono">
                      <Clock size={14} />
                      {alert.timestamp}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-white text-sm font-medium">{alert.signature}</p>
                      <p className="text-gray-500 text-xs mt-1">SID: {alert.signatureId} | {alert.category}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-cyan-400 font-mono text-sm">{alert.srcIp}:{alert.srcPort}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-orange-400 font-mono text-sm">{alert.dstIp}:{alert.dstPort}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded bg-slate-700 text-gray-300 text-xs font-medium">
                      {alert.protocol}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                      alert.action === 'Blocked' 
                        ? 'bg-red-500/20 text-red-400' 
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {alert.action}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors">
                        <Eye size={14} />
                      </button>
                      <button className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
                        <Ban size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Alert Detail Modal */}
      {selectedAlert && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setSelectedAlert(null)}
        >
          <div 
            className="bg-slate-900 border border-cyan-500/30 rounded-xl p-6 max-w-2xl w-full mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Alert Details</h2>
              <button 
                onClick={() => setSelectedAlert(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1.5 rounded text-sm font-bold border ${getSeverityColor(selectedAlert.severity)}`}>
                  {selectedAlert.severity}
                </span>
                <span className="text-gray-400 font-mono">{selectedAlert.timestamp}</span>
              </div>
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <p className="text-white text-lg font-medium mb-2">{selectedAlert.signature}</p>
                <p className="text-gray-400 text-sm">Signature ID: {selectedAlert.signatureId}</p>
                <p className="text-gray-400 text-sm">Category: {selectedAlert.category}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                  <p className="text-gray-400 text-sm mb-2">Source</p>
                  <p className="text-cyan-400 font-mono text-lg">{selectedAlert.srcIp}:{selectedAlert.srcPort}</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-800/50 border border-orange-500/20">
                  <p className="text-gray-400 text-sm mb-2">Destination</p>
                  <p className="text-orange-400 font-mono text-lg">{selectedAlert.dstIp}:{selectedAlert.dstPort}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm">Protocol:</span>
                  <span className="px-2 py-1 rounded bg-slate-700 text-gray-300 text-sm">{selectedAlert.protocol}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm">Action:</span>
                  <span className={`px-2.5 py-1 rounded text-sm font-medium ${
                    selectedAlert.action === 'Blocked' 
                      ? 'bg-red-500/20 text-red-400' 
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {selectedAlert.action}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-slate-700/50">
              <button className="flex-1 py-2.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors font-medium">
                Investigate
              </button>
              <button className="flex-1 py-2.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors font-medium">
                Block Source IP
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
