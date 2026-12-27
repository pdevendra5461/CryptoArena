import React, { forwardRef } from 'react';

export const Input = forwardRef(
  ({ label, error, icon: Icon, className = '', type = 'text', ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {Icon && (
            <div className="absolute left-3 text-slate-500 dark:text-slate-400 pointer-events-none">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <input
            ref={ref}
            type={type}
            className={`w-full bg-slate-50 dark:bg-[#0B1220] border ${
              error ? 'border-rose-500/80 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-emerald-500/80 focus:ring-emerald-500/20'
            } rounded-xl ${Icon ? 'pl-9' : 'px-3.5'} py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-150 ${className}`}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-rose-500 dark:text-rose-400 font-medium mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
