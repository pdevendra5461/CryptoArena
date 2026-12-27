import React, { useState } from 'react';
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
  ChevronLeft,
  ChevronRight,
  Zap,
  Crown,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';


export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user, isAdmin, isPremium } = useAuth();
  const { unreadCount } = useNotifications();


  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Market', path: '/market', icon: TrendingUp },
    { name: 'Paper Trading', path: '/trading', icon: LineChart },
    { name: 'Portfolio', path: '/portfolio', icon: PieChart },
    { name: 'Watchlist', path: '/watchlist', icon: Star },
    { name: 'Price Alerts', path: '/alerts', icon: Bell },
    { name: 'AI Chat Assistant', path: '/ai-assistant', icon: Bot, badge: 'AI' },
    { name: 'Pricing & Plans', path: '/pricing', icon: Crown, badge: isPremium ? 'PRO' : 'FREE' },
    { name: 'Notifications', path: '/notifications', icon: Bell, notificationCount: unreadCount, },
  ];

  if (isAdmin) {
    navItems.push({ name: 'Admin Hub', path: '/admin', icon: ShieldCheck, badge: 'ADMIN' });
  }

  return (
    <aside
      className={`relative hidden md:flex flex-col border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0B1220] transition-all duration-300 z-30 ${collapsed ? 'w-20' : 'w-64'
        }`}
    >
      {/* Brand Logo Header */}
      <div className="flex items-center justify-between h-16 px-5 border-b border-slate-200/80 dark:border-slate-800/80">
        <NavLink to="/" className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center shadow-glow-emerald shrink-0">
            <Zap className="w-6 h-6 text-slate-950 fill-slate-950" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                Crypto<span className="text-emerald-500 dark:text-emerald-400">Arena</span>
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold tracking-wider uppercase">
                Market & Paper Trading
              </span>
            </div>
          )}
        </NavLink>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-150 group relative ${isActive
                ? 'bg-emerald-500/10 dark:bg-gradient-to-r dark:from-emerald-500/15 dark:to-transparent text-emerald-600 dark:text-emerald-400 border-l-2 border-emerald-500 font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
            >
              <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isActive ? 'text-emerald-600 dark:text-emerald-400 scale-110' : 'group-hover:scale-105'}`} />
              {!collapsed && <span>{item.name}</span>}

              {item.notificationCount > 0 && (
                <span
                  className={`${collapsed
                      ? "absolute -top-1 -right-1"
                      : "ml-auto"
                    } flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold`}
                >
                  {item.notificationCount > 99 ? "99+" : item.notificationCount}
                </span>
              )}

              {!collapsed && item.badge && (
                <span
                  className={`ml-auto text-[10px] font-extrabold px-2 py-0.5 rounded-full ${item.badge === 'AI'
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                    : item.badge === 'PRO'
                      ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                    }`}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile Footer Card */}
      {!collapsed && user && (
        <div className="p-3 m-3 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl flex items-center justify-between gap-3 shadow-sm dark:shadow-none">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <img
              src={
                user.profileImage ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(user.userName)}`
              }
              alt={user.userName}
              className="w-9 h-9 rounded-full object-cover border border-emerald-500/40 shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate flex items-center gap-1">
                {user.userName}
                {isPremium && (
                  <Crown className="w-3 h-3 text-amber-500 dark:text-amber-400 inline" />
                )}
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
