import React, { useState } from 'react';
import { Bell, CheckCheck, Trash2, LineChart, Bot } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatDate } from '../../utils/formatters';

export const NotificationsPage = () => {
  const {
    notifications,
    markAllAsRead,
    markAsRead,
    deleteNotification,
  } = useNotifications();

  const [filter, setFilter] = useState('All');

  const categories = [
    'All',
    'Unread',
    'AI Signals',
    'Trades',
    'Alerts',
    'System',
  ];

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'Unread') return !n.isRead;

    if (filter === 'AI Signals')
      return n.type === 'AI_RESPONSE';

    if (filter === 'Trades')
      return n.type === 'PAPER_TRADE';

    if (filter === 'Alerts')
      return n.type === 'PRICE_ALERT';

    if (filter === 'System')
      return n.type === 'SYSTEM';

    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />
            Notifications Center
          </h1>

          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Real-time notifications for AI signals, price alerts, paper trades and system updates.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          icon={CheckCheck}
          onClick={markAllAsRead}
        >
          Mark All As Read
        </Button>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              filter === cat
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <Card className="p-5">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12 text-xs text-slate-500">
            No notifications found.
          </div>
        ) : (
          <div className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
            {filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => {
                  if (!notif.isRead) {
                    markAsRead(notif.id);
                  }
                }}
                className={`py-4 px-3 flex items-start justify-between gap-4 rounded-xl cursor-pointer transition ${
                  notif.isRead
                    ? 'opacity-70 hover:opacity-100'
                    : 'bg-slate-100/60 dark:bg-slate-800/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-400">

                    {notif.type === 'AI_RESPONSE' ? (
                      <Bot className="w-5 h-5" />
                    ) : notif.type === 'PAPER_TRADE' ? (
                      <LineChart className="w-5 h-5" />
                    ) : (
                      <Bell className="w-5 h-5" />
                    )}

                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {notif.title}
                      </h4>

                      {!notif.isRead && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                      {notif.message}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] text-slate-500">
                        {formatDate(notif.notificationTime)}
                      </span>

                      <Badge
                        variant={notif.isRead ? 'secondary' : 'primary'}
                      >
                        {notif.isRead ? 'Read' : 'Unread'}
                      </Badge>
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(notif.id);
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};