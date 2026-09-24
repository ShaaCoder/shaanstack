import { useEffect, useState } from 'react';
import { supabase, type Lead } from '@/lib/supabase';
import { Search, Trash2, Mail, Phone, Building, AlertCircle, X } from 'lucide-react';

const statusOptions = ['new', 'contacted', 'qualified', 'converted', 'lost'];

const statusColors: Record<string, string> = {
  new: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  contacted: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  qualified: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  converted: 'bg-green-600/20 text-green-400 border-green-600/30',
  lost: 'bg-red-600/20 text-red-400 border-red-600/30',
};

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState<Lead | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    const { data } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
    setLeads(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchLeads(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('leads').update({ status }).eq('id', id);
    setLeads(leads.map((l) => (l.id === id ? { ...l, status } : l)));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const deleteLead = async (id: string) => {
    await supabase.from('leads').delete().eq('id', id);
    setLeads(leads.filter((l) => l.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const filtered = leads.filter((l) => {
    const matchSearch = !search ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      (l.company ?? '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
        >
          <option value="all">All Statuses</option>
          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="card-gradient rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
            <p className="text-gray-400">No leads found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800 text-left">
                  <th className="px-6 py-4 text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-xs font-medium text-gray-400 uppercase tracking-wider hidden md:table-cell">Service</th>
                  <th className="px-6 py-4 text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-medium text-gray-400 uppercase tracking-wider hidden lg:table-cell">Date</th>
                  <th className="px-6 py-4 text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-gray-800/50 hover:bg-gray-900/50 transition-colors cursor-pointer"
                    onClick={() => setSelected(lead)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                          <span className="text-sm font-bold text-red-500">{lead.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">{lead.name}</div>
                          <div className="text-gray-500 text-xs">{lead.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-sm text-gray-400">{lead.service_type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={lead.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border bg-transparent ${statusColors[lead.status]} cursor-pointer`}
                      >
                        {statusOptions.map((s) => <option key={s} value={s} className="bg-black text-white">{s}</option>)}
                      </select>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-sm text-gray-400">{new Date(lead.created_at).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteLead(lead.id); }}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setSelected(null)}>
          <div
            className="card-gradient rounded-2xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">Lead Details</h2>
              <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider">Name</label>
                <p className="text-white">{selected.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500" />
                <a href={`mailto:${selected.email}`} className="text-gray-300 hover:text-red-500">{selected.email}</a>
              </div>
              {selected.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-red-500" />
                  <span className="text-gray-300">{selected.phone}</span>
                </div>
              )}
              {selected.company && (
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-red-500" />
                  <span className="text-gray-300">{selected.company}</span>
                </div>
              )}
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider">Service</label>
                <p className="text-white">{selected.service_type}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider">Status</label>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected.id, e.target.value)}
                  className={`mt-1 px-3 py-1 rounded-full text-xs font-medium border bg-transparent ${statusColors[selected.status]}`}
                >
                  {statusOptions.map((s) => <option key={s} value={s} className="bg-black text-white">{s}</option>)}
                </select>
              </div>
              {selected.message && (
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider">Message</label>
                  <p className="text-gray-300 text-sm mt-1 p-4 bg-black/30 rounded-lg border border-gray-800">{selected.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
