import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Alerts from './pages/Alerts';
import Network from './pages/Network';
import Logs from './pages/Logs';
import PCAPAnalysis from './pages/PCAPAnalysis';
import AdminLogin from './pages/AdminLogin';
import AdminPanel from './pages/AdminPanel';
import About from './pages/About';
import Settings from './pages/Settings';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          <AdminLogin onLogin={() => setIsAuthenticated(true)} />
        } />
        <Route path="/*" element={
          <div className="flex min-h-screen bg-slate-950">
            <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
            <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/network" element={<Network />} />
                <Route path="/logs" element={<Logs />} />
                <Route path="/pcap" element={<PCAPAnalysis />} />
                <Route path="/admin" element={
                  isAuthenticated ? <AdminPanel /> : <Navigate to="/login" />
                } />
                <Route path="/about" element={<About />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
