import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { portfolioApi } from '../../api/portfolio';
import {
  Search,
  Bell,
  Wallet,
  LogOut,
  User,
  ShieldCheck,
  PlusCircle,
  Menu,
  Sun,
  Moon,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { usePaperTrading } from '../../contexts/PaperTradingContext';
import { formatCurrency } from '../../utils/formatters';
import { useQuery } from '@tanstack/react-query';
import { marketApi } from '../../api/market';
import { Button } from '../ui/Button';

export const Navbar = ({ onOpenCommandMenu, onOpenMobileNav }) => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { unreadCount } = useNotifications();
  //const { topUpBalance } = usePaperTrading();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const { data: liveCoins = [] } = useQuery({
    queryKey: ["live-feed"],
    queryFn: () => marketApi.getCoins(),
    refetchInterval: 10000, // refresh every 10 seconds
  });

  const { data: portfolio } = useQuery({
  queryKey: ['portfolio'],
  queryFn: portfolioApi.getPortfolio,
});

  return (
    <header className="sticky top-0 z-20 flex flex-col bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
      {/* Live Market Ticker Marquee Bar */}
      <div className="bg-slate-100 dark:bg-[#080D18] border-b border-slate-200/50 dark:border-slate-800/50 py-1 px-4 overflow-hidden flex items-center gap-6 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-semibold text-emerald-600 dark:text-emerald-400 uppercase text-[10px] tracking-wider shrink-0 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Live Feed:
        </span>
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
          {liveCoins.slice(0, 6).map((coin) => (
            <NavLink
              key={coin.id}
              to={`/coin/${coin.id}`}
              className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition"
            >
              <span className="font-bold text-slate-800 dark:text-slate-200">{coin.symbol}</span>
              <span>{formatCurrency(coin.price)}</span>
              <span
                className={`font-semibold flex items-center text-[11px] ${coin.change24h >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
              >
                {coin.change24h >= 0 ? '+' : ''}
                {coin.change24h}%
              </span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Main Top Navigation Header */}
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Left Side: Mobile Menu Button & Search */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileNav}
            className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Quick Search Button (Command Palette Trigger) */}
          <button
            onClick={onOpenCommandMenu}
            className="flex items-center gap-3 px-3.5 py-2 bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 text-xs font-medium w-48 md:w-64 transition shadow-inner"
          >
            <Search className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span className="truncate">Search crypto or pages...</span>
            <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 font-mono">
              Ctrl+K
            </kbd>
          </button>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition"
            title="Toggle Light / Dark Theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>

          {/* Virtual Paper Cash Balance Chip (Logged In User) */}
          {isAuthenticated && user ? (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 dark:bg-gradient-to-r dark:from-emerald-500/10 dark:to-blue-500/10 border border-emerald-500/30 rounded-xl">
                <Wallet className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Virtual Cash</span>
                  <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                    {formatCurrency(portfolio?.virtualBalance ?? 0)}
                  </span>
                </div>
                {/* <button
                  onClick={() => topUpBalance(50000)}
                  title="Top-up $50,000 Virtual Cash"
                  className="ml-1 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 p-1 rounded-md hover:bg-emerald-500/20 transition"
                >
                  <PlusCircle className="w-4 h-4" />
                </button> */}
              </div>

              {/* Notifications Bell */}
              <NavLink
                to="/notifications"
                className="relative p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl transition"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse ring-2 ring-white dark:ring-[#0B1220]" />
                )}
              </NavLink>

              {/* User Profile Menu Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition"
                >
                  <img
                    src={user.profileImage || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.userName)}
                    alt={user.userName}
                    className="w-8 h-8 rounded-full object-cover border border-emerald-500/50"
                  />
                </button>

                {profileDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                    onClick={() => setProfileDropdownOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 mb-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{user.userName}</p>
                        {user.isPremium && (
                          <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-glow-gold">
                            PREMIUM PRO
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                          {user.role}
                        </span>
                      </div>
                    </div>

                    <NavLink
                      to="/portfolio"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Portfolio & Account
                    </NavLink>

                    <NavLink
                      to="/pricing"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 transition"
                    >
                      <Wallet className="w-4 h-4 text-amber-500" />
                      Subscription & Plans
                    </NavLink>

                    {isAdmin && (
                      <NavLink
                        to="/admin"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <ShieldCheck className="w-4 h-4 text-blue-500" />
                        Admin Control Panel
                      </NavLink>
                    )}

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink to="/login">
                <Button variant="ghost" size="sm" icon={LogIn}>
                  Sign In
                </Button>
              </NavLink>
              <NavLink to="/register">
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
