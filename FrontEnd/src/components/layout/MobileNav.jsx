import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  LineChart,
  PieChart,
  Star,
  Bell,
  Bot,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const MobileNav = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  if (!isOpen) return null;

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Market', path: '/market', icon: TrendingUp },
    { name: 'Paper Trading', path: '/trading', icon: LineChart },
    { name: 'Portfolio', path: '/portfolio', icon: PieChart },
    { name: 'Watchlist', path: '/watchlist', icon: Star },
    { name: 'Price Alerts', path: '/alerts', icon: Bell },
    { name: 'AI Chat Assistant', path: '/ai-assistant', icon: Bot, badge: 'AI' },
    { name: 'Pricing & Plans', path: '/pricing', icon: ShieldCheck, badge: 'PRO' },
    { name: 'Notifications', path: '/notifications', icon: Bell },
  ];

  if (isAdmin) {
    navItems.push({ name: 'Admin Hub', path: '/admin', icon: ShieldCheck, badge: 'ADMIN' });
  }

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-72 bg-white dark:bg-[#0B1220] border-r border-slate-200 dark:border-slate-800 h-full flex flex-col z-10 p-4 animate-in slide-in-from-left duration-200">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950 fill-slate-950" />
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-100">CryptoArena</span>
          </div>
          <button onClick={onClose} className="p-1 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition ${
                  isActive ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
