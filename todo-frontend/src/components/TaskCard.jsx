import { useState } from 'react';
import {
  PRIORITY_COLORS,
  STATUS_COLORS,
  PRIORITY_ICONS,
  STATUS_ICONS,
  CARD_BORDER_COLORS,
  formatLabel,
  formatDate,
  formatDateTime,
} from '../utils/constants';
import TaskForm from './TaskForm';

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleUpdate = async (payload) => {
    await onUpdate(task.id, payload);
    setEditing(false);
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    setDeleting(true);
    await onDelete(task.id);
  };

  if (editing) {
    return (
      <TaskForm
        initialData={{
          description: task.description,
          priority: task.priority,
          status: task.status,
          deadline: task.deadline ? task.deadline.substring(0, 10) : '',
        }}
        onSubmit={handleUpdate}
        onCancel={() => setEditing(false)}
      />
    );
  }

  const isOverdue =
    task.deadline &&
    new Date(task.deadline) < new Date() &&
    task.status !== 'DONE' &&
    task.status !== 'MISSED_DEADLINE';

  const isDone = task.status === 'DONE';

  return (
    <div
      className={`group relative glass rounded-2xl border border-white/10 overflow-hidden card-hover animate-slide-up ${
        isDone ? 'opacity-70' : ''
      }`}
    >
      {/* Left accent bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${CARD_BORDER_COLORS[task.priority] || 'bg-violet-500'}`} />

      <div className="p-5 pl-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Description */}
            <p className={`text-white font-semibold text-base ${isDone ? 'line-through text-slate-500' : ''}`}>
              {task.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {/* Priority badge */}
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shadow-md ${PRIORITY_COLORS[task.priority] || ''}`}
              >
                {PRIORITY_ICONS[task.priority]} {formatLabel(task.priority)}
              </span>

              {/* Status badge */}
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shadow-md ${STATUS_COLORS[task.status] || ''}`}
              >
                {STATUS_ICONS[task.status]} {formatLabel(task.status)}
              </span>

              {/* Deadline */}
              {task.deadline && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${
                    isOverdue
                      ? 'bg-red-500/15 text-red-400 border border-red-500/20 animate-pulse-soft'
                      : 'bg-white/5 text-slate-400 border border-white/10'
                  }`}
                >
                  {isOverdue ? '🔥' : '📅'} {formatDate(task.deadline)}
                  {isOverdue && <span className="ml-1 text-[10px] uppercase tracking-wider font-bold">Overdue</span>}
                </span>
              )}
            </div>

            {/* Created at */}
            <p className="text-xs text-slate-600 mt-3 flex items-center gap-1">
              <span className="opacity-60">🕐</span> Created {formatDateTime(task.createdAt)}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <button
              onClick={() => setEditing(true)}
              className="px-3.5 py-2 text-xs font-semibold text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/20 rounded-xl transition-all duration-300 active:scale-95"
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-300 active:scale-95 disabled:opacity-50 ${
                confirmDelete
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                  : 'text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20'
              }`}
            >
              {deleting ? '⏳' : confirmDelete ? '⚠️ Confirm' : '🗑️ Delete'}
            </button>
          </div>
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 via-violet-500/0 to-violet-500/0 group-hover:from-violet-500/[0.02] group-hover:via-transparent group-hover:to-fuchsia-500/[0.02] transition-all duration-500 pointer-events-none" />
    </div>
  );
}
