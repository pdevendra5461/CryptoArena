import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bell, Plus, Trash2, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { alertsApi } from '../../api/alerts';
import { useNotifications } from '../../contexts/NotificationContext';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { marketApi } from "../../api/market";


export const PriceAlertsPage = () => {
  const queryClient = useQueryClient();
  const { showToast } = useNotifications();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [selectedCoinId, setSelectedCoinId] = useState(1);
  const [targetPrice, setTargetPrice] = useState('98000');
  const [condition, setCondition] = useState('ABOVE'); // 'ABOVE' | 'BELOW'

  // Load user alerts via React Query
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ["priceAlerts"],
    queryFn: alertsApi.getAlerts,
  });
  const { data: coins = [] } = useQuery({
    queryKey: ["coins"],
    queryFn: marketApi.getCoins,
  });

  // Create alert mutation
  const createMutation = useMutation({
    mutationFn: alertsApi.createAlert,
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['priceAlerts'] });
      showToast(`Created alert for ${variables.symbol || 'coin'} when price goes ${condition.toLowerCase()} ${formatCurrency(targetPrice)}`, 'success');
      setIsCreateModalOpen(false);
    },
    onError: (err) => {
      showToast(err.message || 'Failed to create alert', 'error');
    },
  });

  // Delete alert mutation
  const deleteMutation = useMutation({
    mutationFn: alertsApi.deleteAlert,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['priceAlerts'] });
      showToast('Alert deleted', 'info');
    },
    onError: (err) => {
      showToast(err.message || 'Failed to delete alert', 'error');
    },
  });

  const handleCreateAlert = (e) => {
    e.preventDefault();
    createMutation.mutate({
      cryptocurrencyId: Number(selectedCoinId),
      alertType: "PRICE",
      conditionType: condition,
      targetValue: Number(targetPrice),
      emailNotification: true,
      smsNotification: true,
      inAppNotification: true,
    });
  };

  const handleDeleteAlert = (id) => {
    deleteMutation.mutate(id);
  };

  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />
            Price Alerts Center
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Get instant in-app and email notifications when cryptocurrency price targets cross your thresholds.
          </p>
        </div>

        <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsCreateModalOpen(true)}>
          Create New Price Alert
        </Button>
      </div>

      <Card className="p-5">
        <CardHeader>
          <CardTitle icon={Bell}>Active Alerts ({alerts.length})</CardTitle>
        </CardHeader>

        {alerts.length === 0 ? (
          <div className="text-center py-10 text-xs text-slate-500">No active alerts configured.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-semibold">
                <tr>
                  <th className="py-3 px-3">Asset</th>
                  <th className="py-3 px-3">Condition</th>
                  <th className="py-3 px-3">Target Price</th>
                  <th className="py-3 px-3">Delivery Channel</th>
                  <th className="py-3 px-3">Triggered At</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
    
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
                {alerts.map((alt) => (
                  <tr key={alt.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-3 font-bold text-slate-900 dark:text-slate-100">{alt.coinName} ({alt.symbol})</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-600 dark:text-blue-400">
                        {alt.conditionType} TARGET
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(alt.targetValue)}
                    </td>
                    <td className="py-3.5 px-3 text-slate-600 dark:text-slate-400">{<>
                      {alt.inAppNotification && "In-App "}
                      {alt.emailNotification && "Email "}
                      {alt.smsNotification && "SMS"}
                    </>}</td>
                    <td className="py-3.5 px-3 text-slate-600 dark:text-slate-400">{formatDate(alt.triggeredAt)}</td>
                    <td className="py-3.5 px-3">
                      <Badge variant={alt.status === 'ACTIVE' ? 'primary' : 'gold'}>
                        {alt.status}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => handleDeleteAlert(alt.id)}
                        className="p-1.5 text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Create Alert Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Price Alert">
        <form onSubmit={handleCreateAlert} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Select Asset</label>
            <select
              value={selectedCoinId}
              onChange={(e) => setSelectedCoinId(e.target.value)}
              className="w-full bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-none"
            >
              {coins.map((coin) => (
                <option key={coin.id} value={coin.id}>
                  {coin.name} ({coin.symbol}) - Current: {formatCurrency(coin.price)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-4 text-xs font-semibold">
            <label className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="radio"
                name="cond"
                checked={condition === 'ABOVE'}
                onChange={() => setCondition('ABOVE')}
              />
              Price Rises Above Target
            </label>
            <label className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="radio"
                name="cond"
                checked={condition === 'BELOW'}
                onChange={() => setCondition('BELOW')}
              />
              Price Drops Below Target
            </label>
          </div>

          <Input
            label="Target Price ($ USD)"
            type="number"
            step="any"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Save Price Alert
          </Button>
        </form>
      </Modal>
    </div>
  );
};
