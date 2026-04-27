import { useState, useCallback } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  Database,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle,
  Loader2,
  Clock,
  HardDrive,
  Wifi,
  Shield
} from 'lucide-react';
import { pcapAnalysisResult } from '../data/mockData';

const COLORS = ['#06b6d4', '#22c55e', '#eab308', '#8b5cf6'];

export default function PCAPAnalysis() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string; uploadTime: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.pcap')) {
      simulateUpload(file);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      simulateUpload(file);
    }
  }, []);

  const simulateUpload = (file: File) => {
    setUploadedFile({
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      uploadTime: new Date().toLocaleString()
    });
    
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Database className="text-cyan-400" />
            PCAP Analysis
          </h1>
          <p className="text-gray-400 mt-1">Upload and analyze packet capture files</p>
        </div>
      </div>

      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`rounded-xl border-2 border-dashed p-12 mb-8 text-center transition-all duration-300 ${
          isDragging
            ? 'border-cyan-400 bg-cyan-500/10'
            : 'border-slate-700 bg-slate-900/50 hover:border-slate-600'
        }`}
      >
        <div className="flex flex-col items-center">
          <div className={`p-4 rounded-full mb-4 ${isDragging ? 'bg-cyan-500/20' : 'bg-slate-800'}`}>
            <Upload className={`w-12 h-12 ${isDragging ? 'text-cyan-400' : 'text-gray-500'}`} />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {isDragging ? 'Drop PCAP file here' : 'Drag & Drop PCAP File'}
          </h3>
          <p className="text-gray-400 mb-4">or click to browse</p>
          <label className="px-6 py-2.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors cursor-pointer">
            <span>Browse Files</span>
            <input
              type="file"
              accept=".pcap,.pcapng"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
          <p className="text-sm text-gray-500 mt-4">Supported formats: .pcap, .pcapng (Max 500MB)</p>
        </div>
      </div>

      {/* Uploaded File Info */}
      {uploadedFile && (
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-cyan-500/20">
                <FileText className="text-cyan-400" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{uploadedFile.name}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <HardDrive size={14} />
                    {uploadedFile.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {uploadedFile.uploadTime}
                  </span>
                </div>
              </div>
            </div>
            {isAnalyzing ? (
              <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <Loader2 className="w-5 h-5 text-yellow-400 animate-spin" />
                <span className="text-yellow-400 font-medium">Analyzing...</span>
              </div>
            ) : analysisComplete ? (
              <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">Analysis Complete</span>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Analysis Loading Animation */}
      {isAnalyzing && (
        <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-12 mb-8">
          <div className="flex flex-col items-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 rounded-full border-4 border-slate-700" />
              <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />
              <Loader2 className="absolute inset-0 m-auto w-10 h-10 text-cyan-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Analyzing PCAP File</h3>
            <p className="text-gray-400 mb-6">Processing packet data and detecting threats...</p>
            <div className="w-full max-w-md">
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-loading-bar" />
              </div>
              <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
                <span>Protocol Analysis</span>
                <span>75%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {analysisComplete && !isAnalyzing && (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-cyan-500/20">
                  <Wifi className="text-cyan-400" size={24} />
                </div>
                <span className="text-gray-400">Total Packets</span>
              </div>
              <p className="text-3xl font-bold text-white">{pcapAnalysisResult.totalPackets.toLocaleString()}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-green-500/20">
                  <Shield className="text-green-400" size={24} />
                </div>
                <span className="text-gray-400">Protocols</span>
              </div>
              <p className="text-3xl font-bold text-white">{pcapAnalysisResult.protocols.length}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-yellow-500/20">
                  <AlertTriangle className="text-yellow-400" size={24} />
                </div>
                <span className="text-gray-400">Suspicious</span>
              </div>
              <p className="text-3xl font-bold text-yellow-400">{pcapAnalysisResult.suspiciousPackets.toLocaleString()}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-red-500/20">
                  <AlertTriangle className="text-red-400" size={24} />
                </div>
                <span className="text-gray-400">Threats Found</span>
              </div>
              <p className="text-3xl font-bold text-red-400">{pcapAnalysisResult.threats.length}</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {/* Protocol Distribution */}
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Protocol Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pcapAnalysisResult.protocols}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="count"
                    nameKey="name"
                  >
                    {pcapAnalysisResult.protocols.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2">
                {pcapAnalysisResult.protocols.map((protocol, index) => (
                  <div key={protocol.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="text-sm text-gray-400">{protocol.name}</span>
                    <span className="text-sm text-white ml-auto">{protocol.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top IPs */}
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Top Source IPs</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={pcapAnalysisResult.topSourceIPs} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#64748b" />
                  <YAxis dataKey="ip" type="category" stroke="#64748b" width={120} tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="packets" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detected Threats */}
          <div className="grid grid-cols-2 gap-6">
            {/* Threats List */}
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="text-red-400" size={20} />
                Detected Threats
              </h3>
              <div className="space-y-3">
                {pcapAnalysisResult.threats.map((threat, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        threat.severity === 'CRITICAL' ? 'bg-red-500' :
                        threat.severity === 'HIGH' ? 'bg-orange-500' :
                        'bg-yellow-500'
                      }`} />
                      <div>
                        <p className="text-white font-medium">{threat.name}</p>
                        <p className="text-sm text-gray-400">{threat.severity} severity</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded bg-red-500/20 text-red-400 text-sm font-medium">
                      {threat.count} detected
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Destination IPs */}
            <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Top Destination IPs</h3>
              <div className="space-y-3">
                {pcapAnalysisResult.topDestIPs.map((ip, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span className="text-orange-400 font-mono">{ip.ip}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-white font-medium">{ip.packets.toLocaleString()}</span>
                      <span className="text-gray-400 text-sm ml-1">packets</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Loading Animation Style */}
      <style>{`
        @keyframes loading-bar {
          0% { width: 0%; }
          50% { width: 70%; }
          75% { width: 85%; }
          100% { width: 95%; }
        }
        .animate-loading-bar {
          animation: loading-bar 3s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
