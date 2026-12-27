import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp, LineChart, PieChart, Star, Bell, Bot, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { marketApi } from '../../api/market';
import { formatCurrency } from '../../utils/formatters';

export const CommandMenu = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { data: coins = [] } = useQuery({
    queryKey: ["command-search"],
    queryFn: () => marketApi.getCoins(),
  });


  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(true);
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pages = [
    { title: 'Dashboard Overview', path: '/', icon: TrendingUp },
    { title: 'Cryptocurrency Market', path: '/market', icon: TrendingUp },
    { title: 'Paper Trading Terminal', path: '/trading', icon: LineChart },
    { title: 'Portfolio Management', path: '/portfolio', icon: PieChart },
    { title: 'Watchlist Favorites', path: '/watchlist', icon: Star },
    { title: 'Price Alerts Center', path: '/alerts', icon: Bell },
    { title: 'AI Assistant Copilot', path: '/ai-assistant', icon: Bot },
  ];

  const filteredCoins = coins.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.symbol.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPages = pages.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (path) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Box */}
        <div className="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a coin name, symbol or navigation page..."
            className="w-full bg-transparent px-3 py-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {/* Crypto Coins Section */}
          {filteredCoins.length > 0 && (
            <div>
              <p className="px-3 py-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Cryptocurrencies
              </p>
              {filteredCoins.map((coin) => (
                <button
                  key={coin.id}
                  onClick={() => handleSelect(`/coin/${coin.id}`)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition"
                >
                  <div className="flex items-center gap-3">
                    <img src={coin.icon} alt={coin.name} className="w-6 h-6 rounded-full" />
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{coin.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{coin.symbol}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block font-mono">
                      {formatCurrency(coin.price)}
                    </span>
                    <span className={`text-[10px] font-semibold ${coin.change24h >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {coin.change24h >= 0 ? '+' : ''}{coin.change24h}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Quick Pages Navigation */}
          {filteredPages.length > 0 && (
            <div>
              <p className="px-3 py-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Application Pages
              </p>
              {filteredPages.map((page) => {
                const Icon = page.icon;
                return (
                  <button
                    key={page.path}
                    onClick={() => handleSelect(page.path)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <Icon className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                    <span>{page.title}</span>
                  </button>
                );
              })}
            </div>
          )}

          {filteredCoins.length === 0 && filteredPages.length === 0 && (
            <p className="text-center py-8 text-xs text-slate-500">No matching crypto assets or pages found.</p>
          )}
        </div>
      </div>
    </div>
  );
};
