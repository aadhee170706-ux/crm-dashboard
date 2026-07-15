import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import type { KPI } from '../types';

export default function KPICard({ label, value, delta, trend }: KPI) {
  const positive = trend === 'up';
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <span className="text-2xl font-semibold text-slate-900 dark:text-white">{value}</span>
        <span
          className={`flex items-center gap-0.5 text-xs font-medium px-2 py-1 rounded-full ${
            positive
              ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400'
              : 'text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400'
          }`}
        >
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {Math.abs(delta)}%
        </span>
      </div>
      <p className="mt-1 text-xs text-slate-400">vs last month</p>
    </div>
  );
}
