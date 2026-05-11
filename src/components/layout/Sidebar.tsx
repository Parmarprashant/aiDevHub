import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Home,
  MessageCircle,
  Code,
  FileText,
  Bug,
  Brain,
  Regex,
  Database,
  Settings,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';

const navItems = [
  { label: 'Dashboard', href: '/', icon: Home },
  { label: 'Chatbot', href: '/chatbot', icon: MessageCircle },
  { label: 'Code Reviewer', href: '/code-reviewer', icon: Code },
  { label: 'README Generator', href: '/readme-generator', icon: FileText },
  { label: 'Bug Fixer', href: '/bug-fixer', icon: Bug },
  { label: 'DSA Helper', href: '/dsa-helper', icon: Brain },
  { label: 'Regex Generator', href: '/regex-generator', icon: Regex },
  { label: 'SQL Generator', href: '/sql-generator', icon: Database },
  { label: 'Notes Summarizer', href: '/notes-summarizer', icon: FileText },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar: React.FC<{ collapsed?: boolean }> = ({ collapsed = false }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(!collapsed);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div
        className={`fixed md:static top-0 left-0 h-screen bg-secondary/50 backdrop-blur-xl border-r border-white/10 transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : '-translate-x-full md:translate-x-0 md:w-20'
        }`}
      >
        <div className="p-6 flex items-center justify-center border-b border-white/10">
          <div className="text-2xl font-bold gradient-text">DevHub</div>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-100px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-accent/20 text-accent border border-accent/50'
                    : 'text-muted hover:text-white hover:bg-white/5'
                }`}
                title={isOpen ? '' : item.label}
              >
                <Icon size={20} />
                {isOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export const Navbar: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);

  return (
    <div className="bg-secondary/30 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">AI DevHub</h1>
      <div className="flex items-center gap-4">
        {apiKey ? (
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/30">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-green-400">API Connected</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/30">
            <div className="w-2 h-2 bg-red-500 rounded-full" />
            <span className="text-sm text-red-400">No API Key</span>
          </div>
        )}
      </div>
    </div>
  );
};
