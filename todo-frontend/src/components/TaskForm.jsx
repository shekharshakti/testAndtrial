import { useState } from 'react';
import { PRIORITIES, STATUSES, PRIORITY_ICONS, formatLabel } from '../utils/constants';

const EMPTY = { description: '', priority: 'NORMAL', status: 'NOT_STARTED_YET', deadline: '' };

export default function TaskForm({ onSubmit, initialData, onCancel }) {
  const [form, setForm] = useState(initialData || EMPTY);
  const [loading, setLoading] = useState(false);

  const isEdit = !!initialData;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      deadline: form.deadline ? `${form.deadline}T00:00:00` : null,
    };
    try {
      await onSubmit(payload);
      if (!isEdit) setForm(EMPTY);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 border border-white/10 animate-slide-down">
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isEdit ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
          <span className="text-xl">{isEdit ? '✏️' : '➕'}</span>
        </div>
        <h3 className="text-lg font-bold text-white">{isEdit ? 'Edit Task' : 'Create New Task'}</h3>
      </div>

      <div className="space-y-4">
        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">What needs to be done?</label>
          <input
            name="description"
            type="text"
            required
            value={form.description}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-violet-500/50 focus:bg-white/10 input-glow outline-none transition-all duration-300 text-sm"
            placeholder="e.g., Complete project presentation..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Priority</label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-violet-500/50 focus:bg-white/10 input-glow outline-none transition-all duration-300 text-sm appearance-none cursor-pointer"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p} className="bg-slate-900 text-white">
                  {PRIORITY_ICONS[p]} {formatLabel(p)}
                </option>
              ))}
            </select>
          </div>

          {/* Status (edit only) */}
          {isEdit && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-violet-500/50 focus:bg-white/10 input-glow outline-none transition-all duration-300 text-sm appearance-none cursor-pointer"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s} className="bg-slate-900 text-white">
                    {formatLabel(s)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Deadline */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Deadline</label>
            <input
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-violet-500/50 focus:bg-white/10 input-glow outline-none transition-all duration-300 text-sm [color-scheme:dark]"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-6">
        <button
          type="submit"
          disabled={loading}
          className={`px-6 py-2.5 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg active:scale-[0.97] ${
            isEdit
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-90 shadow-amber-500/25'
              : 'gradient-vibrant hover:opacity-90 shadow-violet-500/25'
          } disabled:opacity-50`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving…
            </span>
          ) : isEdit ? (
            '💾 Update Task'
          ) : (
            '🚀 Add Task'
          )}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-sm font-medium rounded-xl transition-all duration-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
     