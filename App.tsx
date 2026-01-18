
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  Video, 
  Target, 
  Wrench,
  ChevronRight,
  Instagram,
  Globe,
  ExternalLink
} from 'lucide-react';
import { TabType } from './types';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import Reels from './components/Reels';
import Strategy from './components/Strategy';
import AITools from './components/AITools';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Estrategia', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'calendar', label: 'Calendario 30d', icon: <CalendarIcon className="w-5 h-5" /> },
    { id: 'reels', label: '10 Reels Scripts', icon: <Video className="w-5 h-5" /> },
    { id: 'acquisition', label: 'Primeros Clientes', icon: <Target className="w-5 h-5" /> },
    { id: 'ai-tools', label: 'Stack IA', icon: <Wrench className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex bg-[#f8f9fa]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xl">N</div>
            <h1 className="text-xl font-bold tracking-tight">Naolor</h1>
          </div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Hub de Estrategia</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as TabType)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${
                activeTab === item.id 
                  ? 'bg-black text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-3">
          <a href="https://naolor.com/services" target="_blank" className="flex items-center justify-between text-xs text-gray-500 hover:text-black group">
            <span>Servicios Web</span>
            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100" />
          </a>
          <a href="https://www.instagram.com/naolor_/" target="_blank" className="flex items-center justify-between text-xs text-gray-500 hover:text-black group">
            <span>Instagram</span>
            <Instagram className="w-3 h-3 opacity-0 group-hover:opacity-100" />
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 md:hidden">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">N</div>
            <span className="font-bold">Naolor</span>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full border border-green-100 text-xs font-semibold">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Plan 30 Días Activo
            </div>
          </div>
        </header>

        <div className="p-6 md:p-10 max-w-6xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'calendar' && <Calendar />}
          {activeTab === 'reels' && <Reels />}
          {activeTab === 'acquisition' && <Strategy />}
          {activeTab === 'ai-tools' && <AITools />}
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-2 z-20">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as TabType)}
            className={`p-2 rounded-lg flex flex-col items-center gap-1 ${
              activeTab === item.id ? 'text-black' : 'text-gray-400'
            }`}
          >
            {React.cloneElement(item.icon as React.ReactElement, { className: 'w-6 h-6' })}
            <span className="text-[10px] font-medium">{item.label.split(' ')[0]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
