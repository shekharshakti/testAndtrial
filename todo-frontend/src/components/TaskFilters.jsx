import { useState } from 'react';
import { PRIORITIES, STATUSES, SORT_OPTIONS, PRIORITY_ICONS, STATUS_ICONS, formatLabel } from '../utils/constants';

export default function TaskFilters({ filters, onChange }) {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onChange({
      sortBy: '',
      filterPriority: '',
      filterStatus: '',
      filterDeadlineBefore: '',
      filterDeadlineAfter: '',
    });
  };

  const hasActiveFilters =
    filters.filterPriority || filters.filterStatus || filters.filterDeadlineBefore || filters.filterDeadlineAfter;

  const activeCount = [
    filters.filterPriority,
    filters.filterStatus,
    filters.filterDeadlineBefore,
    filters.filterDeadlineAfter,
  ].filter(Boolean).length;

  const selectClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 outline-none transition-all duration-300 hover:border-white/20 appearance-none cursor-pointer [color-scheme:dark]';

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 outline-none transition-all duration-300 hover:border-white/20 [color-scheme:dark]';

  return (
    <div className="glass rounded-2xl border border-white/10 overflow-hidden animate-fade-in">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors duration-300"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <span className="text-sm">🔍</span>
          </div>
          <h3 className="text-sm font-semibold text-white">Sort &amp; Filter</h3>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 bg-violet-500/20 text-violet-300 text-xs font-bold rounded-full border border-violet-500/20">
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {hasActiveFilters && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                clearFilters();
              }}
              className="text-xs text-red-400 hover:text-red-300 font-medium cursor-pointer transition-colors duration-200"
            >
              ✕ Clear
            </span>
          )}
          <span
            className={`text-slate-400 transition-transform duration-300 text-xs ${expanded ? 'rotate-180' : ''}`}
          >
            ▼
          </span>
        </div>
      </button>

      {/* Filters body */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          expanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Sort */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">📊 Sort by</label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleChange('sortBy', e.target.value)}
              className={selectClass}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.icon} {o.label}
                </option>
              ))}
            </select>
          </div>

          {/* Priority filter */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">🏷️ Priority</label>
            <select
              value={filters.filterPriority}
              onChange={(e) => handleChange('filterPriority', e.target.value)}
              className={selectClass}
            >
              <option value="">All</option>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_ICONS[p]} {formatLabel(p)}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">📋 Status</label>
            <select
              value={filters.filterStatus}
              onChange={(e) => handleChange('filterStatus', e.target.value)}
              className={selectClass}
            >
              <option value="">All</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_ICONS[s]} {formatLabel(s)}
                </option>
              ))}
            </select>
          </div>

          {/* Deadline after */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">📅 From</label>
            <input
              type="date"
              value={filters.filterDeadlineAfter}
              onChange={(e) => handleChange('filterDeadlineAfter', e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Deadline before */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">📅 To</label>
            <input
              type="date"
              value={filters.filterDeadlineBefore}
              onChange={(e) => handleChange('filterDeadlineBefore', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
