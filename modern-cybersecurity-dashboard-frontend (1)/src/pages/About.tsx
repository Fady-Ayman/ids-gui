import {
  Shield,
  Lock,
  Eye,
  AlertTriangle,
  Database,
  Monitor,
  Users,
  Target,
  Zap,
  Globe
} from 'lucide-react';

const teamMembers = [
  { name: 'Dr. Sarah Chen', role: 'Lead Security Architect', avatar: 'SC', color: 'cyan' },
  { name: 'Marcus Rodriguez', role: 'Network Security Engineer', avatar: 'MR', color: 'blue' },
  { name: 'Elena Volkov', role: 'Threat Intelligence Analyst', avatar: 'EV', color: 'purple' },
  { name: 'James Okonkwo', role: 'Penetration Tester', avatar: 'JO', color: 'green' },
  { name: 'Priya Sharma', role: 'Incident Response Lead', avatar: 'PS', color: 'orange' },
  { name: 'Alex Thompson', role: 'Security Software Developer', avatar: 'AT', color: 'pink' },
];

const features = [
  { icon: Monitor, title: 'Real-time Monitoring', desc: '24/7 network traffic analysis with sub-millisecond detection' },
  { icon: AlertTriangle, title: 'Threat Detection', desc: 'AI-powered anomaly detection with 99.9% accuracy' },
  { icon: Database, title: 'PCAP Analysis', desc: 'Deep packet inspection and forensic analysis capabilities' },
  { icon: Eye, title: 'Behavioral Analysis', desc: 'Machine learning based user and entity behavior analytics' },
  { icon: Lock, title: 'Automated Response', desc: 'Immediate threat containment and incident response' },
  { icon: Globe, title: 'Global Threat Intel', desc: 'Integration with worldwide threat intelligence feeds' },
];

const technologies = [
  { name: 'Suricata Engine', desc: 'High-performance IDS/IPS with multi-threading support' },
  { name: 'Machine Learning', desc: 'TensorFlow-based anomaly detection models' },
  { name: 'Elasticsearch', desc: 'Real-time log indexing and search capabilities' },
  { name: 'Grafana', desc: 'Advanced visualization and alerting platform' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-6">
          <Shield className="w-12 h-12 text-cyan-400" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">SENTINEL IDS Dashboard System</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Enterprise-grade intrusion detection and prevention system with advanced threat analysis capabilities
        </p>
        <div className="flex items-center justify-center gap-4 mt-6">
          <span className="px-4 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm">v3.2.1</span>
          <span className="px-4 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">Production</span>
        </div>
      </div>

      {/* Description Card */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">Project Description</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          SENTINEL IDS is a comprehensive security monitoring solution designed for enterprise environments. 
          Built upon industry-leading detection engines and enhanced with custom machine learning algorithms, 
          it provides real-time visibility into network threats and automated response capabilities.
        </p>
        <p className="text-gray-300 leading-relaxed">
          Our system leverages advanced packet analysis techniques, behavioral analytics, and threat intelligence 
          feeds to identify and neutralize sophisticated cyber attacks before they can compromise your infrastructure.
        </p>
      </div>

      {/* Objectives */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Target className="text-cyan-400" />
          Project Objectives
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {[
            'Provide real-time network threat detection with minimal false positives',
            'Enable rapid incident response through automated containment',
            'Offer comprehensive forensic analysis capabilities',
            'Integrate with existing SIEM and security infrastructure',
            'Support compliance with industry security standards',
            'Deliver actionable intelligence to security operations teams'
          ].map((objective, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/20 mt-1">
                <Zap className="text-cyan-400" size={16} />
              </div>
              <p className="text-gray-300">{objective}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Database className="text-cyan-400" />
          Core Technologies
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {technologies.map((tech, index) => (
            <div key={index} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
              <h3 className="text-lg font-semibold text-white mb-2">{tech.name}</h3>
              <p className="text-gray-400 text-sm">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Shield className="text-cyan-400" />
          Key Features
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all group">
                <div className="p-3 rounded-lg bg-cyan-500/20 w-fit mb-4 group-hover:bg-cyan-500/30 transition-colors">
                  <Icon className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team Members */}
      <div className="rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-8">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Users className="text-cyan-400" />
          Development Team
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {teamMembers.map((member, index) => {
            const colors: Record<string, string> = {
              cyan: 'from-cyan-500 to-blue-500',
              blue: 'from-blue-500 to-indigo-500',
              purple: 'from-purple-500 to-pink-500',
              green: 'from-green-500 to-emerald-500',
              orange: 'from-orange-500 to-red-500',
              pink: 'from-pink-500 to-rose-500',
            };
            return (
              <div key={index} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all text-center group">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${colors[member.color]} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  {member.avatar}
                </div>
                <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                <p className="text-gray-400 text-sm">{member.role}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 py-8 border-t border-slate-700/50">
        <p className="text-gray-500">
          © 2025 SENTINEL Security Systems. All rights reserved.
        </p>
        <p className="text-gray-600 text-sm mt-2">
          Built with ❤️ for cybersecurity professionals worldwide
        </p>
      </div>
    </div>
  );
}
