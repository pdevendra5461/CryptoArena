import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CheckCircle2, Crown, LayoutDashboard, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const PaymentSuccessPage = () => {
  const location = useLocation();
  const state = location.state || {};
  const planName = state.planName || 'Premium Pro';
  const amount = state.amount || 999;

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="max-w-lg w-full p-8 text-center space-y-6 border-emerald-500/40 bg-gradient-to-b from-white to-slate-50 dark:from-[#111827] dark:to-[#0D1526] shadow-glow-emerald">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 inline-block">
            Payment Completed
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Welcome to {planName}!</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
            Your Razorpay subscription transaction was verified successfully. All premium features are now unlocked for your account.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 text-left text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">Transaction Status:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">SUCCESS / ACTIVATED</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">Subscription Plan:</span>
            <span className="text-slate-900 dark:text-slate-100 font-bold flex items-center gap-1">
              <Crown className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> {planName}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">Amount Paid:</span>
            <span className="text-slate-900 dark:text-slate-100 font-bold font-mono">₹{amount}</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <NavLink to="/dashboard" className="flex-1">
            <Button variant="primary" size="lg" className="w-full" icon={LayoutDashboard}>
              Go to Dashboard
            </Button>
          </NavLink>
          <NavLink to="/ai-assistant" className="flex-1">
            <Button variant="outline" size="lg" className="w-full" icon={Zap}>
              Try AI Chat
            </Button>
          </NavLink>
        </div>
      </Card>
    </div>
  );
};
