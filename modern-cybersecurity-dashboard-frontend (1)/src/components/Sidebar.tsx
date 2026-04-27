import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  AlertTriangle,
  Network,
  FileText,
  Database,
  Shield,
  Info,
  Settings,
  ChevronLeft,
  ChevronRight,
  Lock
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Overview' },
  { path: '/alerts', icon: AlertTriangle, label: 'Alerts' },
  { path: '/network', icon: Network, label: 'Network' },
  { path: '/logs', icon: FileText, label: 'Logs' },
  { path: '/pcap', icon: Database, label: 'PCAP Analysis' },
  { path: '/admin', icon: Shield, label: 'Admin Panel' },
  { path: '/about', icon: Info, label: 'About Project' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-slate-900/95 backdrop-blur-xl border-r border-cyan-500/20 transition-all duration-300 z-50 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-20 px-4 border-b border-cyan-500/20">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Shield className="w-10 h-10 text-cyan-400" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          </div>
          {isOpen && (
            <div>
              <h1 className="text-xl font-bold text-white tracking-wider">SENTINEL</h1>
              <p className="text-xs text-cyan-400 tracking-widest">IDS v3.2</p>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-slate-800 text-gray-400 hover:text-cyan-400 transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-cyan-600/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-gray-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon
                size={20}
                className={`${
                  isActive ? 'text-cyan-400' : 'text-gray-500 group-hover:text-cyan-400'
                } transition-colors`}
              />
              {isOpen && (
                <span className="font-medium tracking-wide">{item.label}</span>
              )}
              {isActive && isOpen && (
                <div className="ml-auto w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Status Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-cyan-500/20">
        <div className={`flex items-center gap-3 ${isOpen ? '' : 'justify-center'}`}>
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-green-400" />
            {isOpen && (
              <div>
                <p className="text-xs text-gray-400">System Status</p>
                <p className="text-sm text-green-400 font-semibold">Protected</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
