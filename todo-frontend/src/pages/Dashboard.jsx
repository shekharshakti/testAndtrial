import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import TaskFilters from '../components/TaskFilters';
import { taskService } from '../services/taskService';

const DEFAULT_FILTERS = {
  sortBy: '',
  filterPriority: '',
  filterStatus: '',
  filterDeadlineBefore: '',
  filterDeadlineAfter: '',
};

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      );
      const { data } = await taskService.getTasks(params);
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = async (payload) => {
    await taskService.createTask(payload);
    setShowForm(false);
    fetchTasks();
  };

  const handleUpdate = async (id, payload) => {
    await taskService.updateTask(id, payload);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await taskService.deleteTask(id);
    fetchTasks();
  };

  const doneCount = tasks.filter((t) => t.status === 'DONE').length;
  const progressPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-950 gradient-mesh">
      <Navbar />

      {/* Floating ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-20 -left-32 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-fuchsia-600/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-cyan-600/6 rounded-full blur-3xl animate-float" style={{ animationDelay: '6s' }} />
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between animate-fade-in">
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Dashboard
            </h2>
            <div className="flex items-center gap-4 mt-2">
              <p className="text-sm text-slate-400">
                {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                {doneCount > 0 && (
                  <span className="text-emerald-400"> · {doneCount} completed</span>
                )}
              </p>
              {/* Progress bar */}
              {tasks.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{progressPercent}%</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className={`group relative px-6 py-3 text-sm font-bold rounded-xl transition-all duration-300 active:scale-95 overflow-hidden ${
              showForm
                ? 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105'
            }`}
          >
            {!showForm && (
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            )}
            <span className="relative">
              {showForm ? '✕ Cancel' : '✨ New Task'}
            </span>
          </button>
        </div>

        {/* Add Task Form */}
        {showForm && (
          <div className="animate-slide-down">
            <TaskForm onSubmit={handleCreate} />
          </div>
        )}

        {/* Filters & Sorting */}
        <TaskFilters filters={filters} onChange={setFilters} />

        {/* Error */}
        {error && (
          <div className="p-4 rounded-2xl glass border border-red-500/20 text-red-400 text-sm flex items-center gap-2 animate-slide-up">
            <span className="text-lg">⚠️</span> {error}
          </div>
        )}

        {/* Task List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 animate-fade-in">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 rounded-full border-2 border-violet-500/20" />
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-500 animate-spin" />
              <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-fuchsia-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
            </div>
            <p className="text-sm text-slate-500 animate-pulse-soft">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="text-6xl mb-4 animate-float">📝</div>
            <p className="text-slate-400 text-lg font-medium">No tasks found</p>
            <p className="text-slate-600 text-sm mt-1">Create a new task or adjust your filters</p>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="mt-6 px-6 py-2.5 text-sm font-semibold text-violet-400 bg-violet-500/10 hover:bg-violet-500/15 border border-violet-500/20 rounded-xl transition-all duration-300"
              >
                ✨ Create your first task
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task, idx) => (
              <div
                key={task.id}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="animate-slide-up"
              >
                <TaskCard task={task} onUpdate={handleUpdate} onDelete={handleDelete} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
