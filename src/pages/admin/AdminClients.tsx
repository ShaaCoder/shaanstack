import { useEffect, useState } from 'react';
import { supabase, type Client } from '@/lib/supabase';
import { Search, Trash2, Plus, X, Mail, Phone, Building, AlertCircle, Edit } from 'lucide-react';

const statusOptions = ['active', 'inactive'];
const statusColors: Record<string, string> = {
  active: 'bg-green-600/20 text-green-400 border-green-600/30',
  inactive: 'bg-gray-600/20 text-gray-400 border-gray-600/30',
};

export default function AdminClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', status: 'active', notes: '' });

  const fetchClients = async () => {
    setLoading(true);
    const { data } = await supabase.from('clients').select('*').order('created_at', { ascending: false });
    setClients(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchClients(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await supabase.from('clients').update({
        name: form.name, email: form.email, phone: form.phone || null,
        company: form.company || null, status: form.status, notes: form.notes || null,
      }).eq('id', editing.id);
    } else {
      await supabase.from('clients').insert({
        name: form.name, email: form.email, phone: form.phone || null,
        company: form.company || null, status: form.status, notes: form.notes || null,
      });
    }
    setShowForm(false);
    setEditing(null);
    setForm({ name: '', email: '', phone: '', company: '', status: 'active', notes: '' });
    fetchClients();
  };

  const startEdit = (client: Client) => {
    setEditing(client);
    setForm({
      name: client.name, email: client.email, phone: client.phone ?? '',
      company: client.company ?? '', status: client.status, notes: client.notes ?? '',
    });
    setShowForm(true);
  };

  const deleteClient = async (id: string) => {
    await supabase.from('clients').delete().eq('id', id);
    setClients(clients.filter((c) => c.id !== id));
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('clients').update({ status }).eq('id', id);
    setClients(clients.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const filtered = clients.filter((c) =>
    !search ||
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    (c.company ?? '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
          />
        </div>
        <button
          onClick={() => { setEditing(null); setForm({ name: '', email: '', phone: '', company: '', status: 'active', notes: '' }); setShowForm(true); }}
          className="btn-primary px-5 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Client
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card-gradient rounded-2xl flex flex-col items-center justify-center py-16 text-center">
          <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
          <p className="text-gray-400">No clients found. Add your first client!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((client) => (
            <div key={client.id} className="card-gradient rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
                    <span className="font-display text-lg text-white">{client.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{client.name}</h3>
                    {client.company && <p className="text-gray-500 text-xs">{client.company}</p>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(client)} className="text-gray-500 hover:text-red-500 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteClient(client.id)} className="text-gray-500 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <Mail className="w-4 h-4 text-red-500" /> {client.email}
                </div>
                {client.phone && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <Phone className="w-4 h-4 text-red-500" /> {client.phone}
                  </div>
                )}
                {client.company && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <Building className="w-4 h-4 text-red-500" /> {client.company}
                  </div>
                )}
              </div>

              <div className="mt-4">
                <select
                  value={client.status}
                  onChange={(e) => updateStatus(client.id, e.target.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border bg-transparent ${statusColors[client.status]}`}
                >
                  {statusOptions.map((s) => <option key={s} value={s} className="bg-black text-white">{s}</option>)}
                </select>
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
              <h2 className="font-display text-xl text-white">{editing ? 'Edit Client' : 'Add Client'}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name *</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Company</label>
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                  {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Notes</label>
                <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full py-3 rounded-lg">
                {editing ? 'Update Client' : 'Add Client'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
