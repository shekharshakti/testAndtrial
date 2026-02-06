export const PRIORITIES = ['URGENT', 'NORMAL', 'DO_WHEN_TIME_ALLOWS'];

export const STATUSES = ['NOT_STARTED_YET', 'IN_PROGRESS', 'DONE', 'MISSED_DEADLINE'];

export const SORT_OPTIONS = [
  { value: '', label: 'Newest first', icon: '✨' },
  { value: 'priority', label: 'Priority', icon: '🔥' },
  { value: 'status', label: 'Status', icon: '📊' },
  { value: 'deadline', label: 'Deadline', icon: '⏰' },
];

export const PRIORITY_COLORS = {
  URGENT: 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-red-500/25',
  NORMAL: 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-violet-500/25',
  DO_WHEN_TIME_ALLOWS: 'bg-gradient-to-r from-slate-400 to-slate-500 text-white shadow-slate-400/25',
};

export const PRIORITY_ICONS = {
  URGENT: '🔴',
  NORMAL: '🟣',
  DO_WHEN_TIME_ALLOWS: '⚪',
};

export const STATUS_COLORS = {
  NOT_STARTED_YET: 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-amber-400/25',
  IN_PROGRESS: 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-blue-400/25',
  DONE: 'bg-gradient-to-r from-emerald-400 to-green-400 text-white shadow-emerald-400/25',
  MISSED_DEADLINE: 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-red-500/25',
};

export const STATUS_ICONS = {
  NOT_STARTED_YET: '⏳',
  IN_PROGRESS: '🚀',
  DONE: '✅',
  MISSED_DEADLINE: '💀',
};

export const CARD_BORDER_COLORS = {
  URGENT: 'border-l-red-500',
  NORMAL: 'border-l-violet-500',
  DO_WHEN_TIME_ALLOWS: 'border-l-slate-400',
};

export function formatLabel(value) {
  return value
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
