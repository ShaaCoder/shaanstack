import { useEffect, useState } from 'react';
import { supabase, type Task, type Project } from '@/lib/supabase';
import { Plus, Trash2, X, AlertCircle, Edit, Calendar, Flag } from 'lucide-react';

const statusOptions = ['todo', 'in_progress', 'done'];
const statusColors: Record<string, string> = {
  todo: 'bg-gray-600/20 text-gray-400 border-gray-600/30',
  in_progress: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  done: 'bg-green-600/20 text-green-400 border-green-600/30',
};
const priorityColors: Record<string, string> = {
  low: 'text-blue-400',
  medium: 'text-yellow-400',
  high: 'text-red-400',
};

export default function AdminTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium', project_id: '', due_date: '' });

  const fetchData = async () => {
    setLoading(true);
    const [t, p] = await Promise.all([
      supabase.from('tasks').select('*').order('created_at', { ascending: false }),
      supabase.from('projects').select('*').order('title'),
    ]);
    setTasks(t.data ?? []);
    setProjects(p.data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description || null,
      status: form.status,
      priority: form.priority,
      project_id: form.project_id || null,
      due_date: form.due_date || null,
    };
    if (editing) {
      await supabase.from('tasks').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('tasks').insert(payload);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ title: '', description: '', status: 'todo', priority: 'medium', project_id: '', due_date: '' });
    fetchData();
  };

  const startEdit = (task: Task) => {
    setEditing(task);
    setForm({
      title: task.title,
      description: task.description ?? '',
      status: task.status,
      priority: task.priority,
      project_id: task.project_id ?? '',
      due_date: task.due_date ?? '',
    });
    setShowForm(true);
  };

  const deleteTask = async (id: string) => {
    await supabase.from('tasks').delete().eq('id', id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('tasks').update({ status }).eq('id', id);
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const projectName = (id: string | null) => projects.find((p) => p.id === id)?.title ?? null;

  const columns = statusOptions.map((status) => ({
    status,
    tasks: tasks.filter((t) => t.status === status),
  }));

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex justify-end">
        <button
          onClick={() => { setEditing(null); setForm({ title: '', description: '', status: 'todo', priority: 'medium', project_id: '', due_date: '' }); setShowForm(true); }}
          className="btn-primary px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Task
        </button>
      </div>

      {/* Board */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="card-gradient rounded-2xl flex flex-col items-center justify-center py-16 text-center">
          <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
          <p className="text-gray-400">No tasks yet. Create your first task!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map(({ status, tasks: colTasks }) => (
            <div key={status} className="rounded-xl border border-gray-800 bg-black/30 p-4 min-h-[200px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-white capitalize">{status.replace('_', ' ')}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs border ${statusColors[status]}`}>{colTasks.length}</span>
              </div>

              <div className="space-y-3">
                {colTasks.map((task) => (
                  <div key={task.id} className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 group hover:border-red-600/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm text-white font-medium">{task.title}</h4>
                      <div className="flex gap-2">
                        <button onClick={() => startEdit(task)} className="text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteTask(task.id)} className="text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {task.description && (
                      <p className="text-xs text-gray-400 mb-3 line-clamp-2">{task.description}</p>
                    )}

                    <div className="flex items-center gap-3 flex-wrap">
                      <div className={`flex items-center gap-1 text-xs ${priorityColors[task.priority]}`}>
                        <Flag className="w-3 h-3" /> {task.priority}
                      </div>
                      {task.due_date && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" /> {new Date(task.due_date).toLocaleDateString()}
                        </div>
                      )}
                      {projectName(task.project_id) && (
                        <span className="text-xs text-gray-500 truncate max-w-[100px]">{projectName(task.project_id)}</span>
                      )}
                    </div>

                    <select
                      value={task.status}
                      onChange={(e) => updateStatus(task.id, e.target.value)}
                      className={`mt-3 px-2 py-1 rounded-full text-xs border bg-transparent ${statusColors[task.status]}`}
                    >
                      {statusOptions.map((s) => <option key={s} value={s} className="bg-black text-white">{s.replace('_', ' ')}</option>)}
                    </select>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <p className="text-xs text-gray-600 text-center py-4">No tasks</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setShowForm(false)}>
          <div className="card-gradient rounded-2xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">{editing ? 'Edit Task' : 'Add Task'}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Title *</label>
                <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Description</label>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    {statusOptions.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Priority</label>
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    <option value="low">low</option>
                    <option value="medium">medium</option>
                    <option value="high">high</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Due Date</label>
                  <input type="date" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Project</label>
                  <select value={form.project_id} onChange={(e) => setForm({ ...form, project_id: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    <option value="">Unassigned</option>
                    {projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full py-3 rounded-lg">
                {editing ? 'Update Task' : 'Add Task'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
