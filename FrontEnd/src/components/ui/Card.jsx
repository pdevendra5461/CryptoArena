import React from 'react';

export const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div
      className={`bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-5 shadow-md dark:shadow-black/40 ${
        hover ? 'hover:border-slate-300 dark:hover:border-slate-700/80 transition-all duration-200' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`flex items-center justify-between pb-4 mb-4 border-b border-slate-200/60 dark:border-slate-800/60 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '', icon: Icon }) => (
  <h3 className={`text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 ${className}`}>
    {Icon && <Icon className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />}
    {children}
  </h3>
);
