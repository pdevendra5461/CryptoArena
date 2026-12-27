import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Zap, Compass } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#0B1220] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="relative w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center shadow-glow-emerald animate-float">
          <Compass className="w-12 h-12 text-slate-950" />
        </div>

        <div>
          <h1 className="text-6xl font-extrabold text-slate-100 font-mono">404</h1>
          <h2 className="text-xl font-bold text-slate-200 mt-2">Lost in Crypto Space</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            The market page or coin contract address you are looking for does not exist or has been relocated.
          </p>
        </div>

        <NavLink to="/" className="inline-block">
          <Button variant="primary" size="lg" icon={Home}>
            Return to Dashboard
          </Button>
        </NavLink>
      </div>
    </div>
  );
};
