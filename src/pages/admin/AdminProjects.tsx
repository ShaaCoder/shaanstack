import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, type Project, type Client } from '@/lib/supabase';
import { Plus, Trash2, X, AlertCircle, Edit, DollarSign, Calendar, FolderKanban, UserPlus } from 'lucide-react';

const statusOptions = ['planning', 'in_progress', 'review', 'completed'];
const statusColors: Record<string, string> = {
  planning: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  in_progress: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  review: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  completed: 'bg-green-600/20 text-green-400 border-green-600/30',
};

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState({ title: '', description: '', status: 'planning', budget: '', deadline: '', client_id: '' });

  const fetchData = async () => {
    setLoading(true);
    const [p, c] = await Promise.all([
      supabase.from('projects').select('*').order('created_at', { ascending: false }),
      supabase.from('clients').select('*').order('name'),
    ]);
    setProjects(p.data ?? []);
    setClients(c.data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description || null,
      status: form.status,
      budget: form.budget ? Number(form.budget) : null,
      deadline: form.deadline || null,
      client_id: form.client_id || null,
    };
    if (editing) {
      await supabase.from('projects').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('projects').insert(payload);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ title: '', description: '', status: 'planning', budget: '', deadline: '', client_id: '' });
    fetchData();
  };

  const startEdit = (project: Project) => {
    setEditing(project);
    setForm({
      title: project.title,
      description: project.description ?? '',
      status: project.status,
      budget: project.budget?.toString() ?? '',
      deadline: project.deadline ?? '',
      client_id: project.client_id ?? '',
    });
    setShowForm(true);
  };

  const deleteProject = async (id: string) => {
    await supabase.from('projects').delete().eq('id', id);
    setProjects(projects.filter((p) => p.id !== id));
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('projects').update({ status }).eq('id', id);
    setProjects(projects.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const clientName = (id: string | null) => clients.find((c) => c.id === id)?.name ?? 'Unassigned';

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex justify-end">
        <button
          onClick={() => { setEditing(null); setForm({ title: '', description: '', status: 'planning', budget: '', deadline: '', client_id: '' }); setShowForm(true); }}
          className="btn-primary px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Project
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <div className="card-gradient rounded-2xl flex flex-col items-center justify-center py-16 text-center">
          <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
          <p className="text-gray-400">No projects yet. Create your first project!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="card-gradient rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <FolderKanban className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{project.title}</h3>
                    <p className="text-gray-500 text-xs">{clientName(project.client_id)}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(project)} className="text-gray-500 hover:text-red-500 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteProject(project.id)} className="text-gray-500 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {project.description && (
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.description}</p>
              )}

              <div className="space-y-2 text-sm mb-4">
                {project.budget != null && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <DollarSign className="w-4 h-4 text-red-500" /> ${project.budget.toLocaleString()}
                  </div>
                )}
                {project.deadline && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4 text-red-500" /> {new Date(project.deadline).toLocaleDateString()}
                  </div>
                )}
              </div>

              <select
                value={project.status}
                onChange={(e) => updateStatus(project.id, e.target.value)}
                className={`px-3 py-1 rounded-full text-xs font-medium border bg-transparent ${statusColors[project.status]}`}
              >
                {statusOptions.map((s) => <option key={s} value={s} className="bg-black text-white">{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setShowForm(false)}>
          <div className="card-gradient rounded-2xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">{editing ? 'Edit Project' : 'Add Project'}</h2>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Budget ($)</label>
                  <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Deadline</label>
                  <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Client</label>
                  <select value={form.client_id} onChange={(e) => setForm({ ...form, client_id: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    <option value="">Unassigned</option>
                    {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  {clients.length === 0 && (
                    <Link to="/admin/clients" className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-400 transition-colors">
                      <UserPlus className="w-3.5 h-3.5" /> Add a client first
                    </Link>
                  )}
                </div>
              </div>
              <button type="submit" className="btn-primary w-full py-3 rounded-lg">
                {editing ? 'Update Project' : 'Add Project'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
