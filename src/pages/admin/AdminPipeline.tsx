import { useEffect, useState } from 'react';
import { supabase, type Deal, type Client } from '@/lib/supabase';
import { Plus, Trash2, X, TrendingUp, DollarSign, AlertCircle } from 'lucide-react';

const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'won', 'lost'];
const stageColors: Record<string, string> = {
  lead: 'border-blue-600/30 bg-blue-600/5',
  qualified: 'border-cyan-600/30 bg-cyan-600/5',
  proposal: 'border-yellow-600/30 bg-yellow-600/5',
  negotiation: 'border-orange-600/30 bg-orange-600/5',
  won: 'border-green-600/30 bg-green-600/5',
  lost: 'border-red-600/30 bg-red-600/5',
};
const stageBadge: Record<string, string> = {
  lead: 'bg-blue-600/20 text-blue-400',
  qualified: 'bg-cyan-600/20 text-cyan-400',
  proposal: 'bg-yellow-600/20 text-yellow-400',
  negotiation: 'bg-orange-600/20 text-orange-400',
  won: 'bg-green-600/20 text-green-400',
  lost: 'bg-red-600/20 text-red-400',
};

export default function AdminPipeline() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', value: '', stage: 'lead', client_id: '' });
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    const [d, c] = await Promise.all([
      supabase.from('deals').select('*').order('created_at', { ascending: false }),
      supabase.from('clients').select('*').order('name'),
    ]);
    setDeals(d.data ?? []);
    setClients(c.data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('deals').insert({
      title: form.title,
      value: Number(form.value) || 0,
      stage: form.stage,
      client_id: form.client_id || null,
    });
    setShowForm(false);
    setForm({ title: '', value: '', stage: 'lead', client_id: '' });
    fetchData();
  };

  const deleteDeal = async (id: string) => {
    await supabase.from('deals').delete().eq('id', id);
    setDeals(deals.filter((d) => d.id !== id));
  };

  const updateStage = async (id: string, stage: string) => {
    await supabase.from('deals').update({ stage }).eq('id', id);
    setDeals(deals.map((d) => (d.id === id ? { ...d, stage } : d)));
  };

  const handleDrop = (stage: string) => {
    if (draggedId) {
      updateStage(draggedId, stage);
      setDraggedId(null);
    }
  };

  const clientName = (id: string | null) => clients.find((c) => c.id === id)?.name ?? null;

  const stageTotals = stages.map((stage) => {
    const stageDeals = deals.filter((d) => d.stage === stage);
    return { stage, deals: stageDeals, total: stageDeals.reduce((sum, d) => sum + Number(d.value), 0) };
  });

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="card-gradient rounded-xl px-5 py-3 flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-green-500" />
            <div>
              <div className="text-xs text-gray-400">Total Pipeline</div>
              <div className="font-display text-lg text-white">
                ${deals.filter((d) => d.stage !== 'won' && d.stage !== 'lost').reduce((s, d) => s + Number(d.value), 0).toLocaleString()}
              </div>
            </div>
          </div>
          <div className="card-gradient rounded-xl px-5 py-3 flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <div>
              <div className="text-xs text-gray-400">Won</div>
              <div className="font-display text-lg text-white">
                ${deals.filter((d) => d.stage === 'won').reduce((s, d) => s + Number(d.value), 0).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={() => { setForm({ title: '', value: '', stage: 'lead', client_id: '' }); setShowForm(true); }}
          className="btn-primary px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Deal
        </button>
      </div>

      {/* Kanban Board */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto">
          {stageTotals.map(({ stage, deals: stageDeals, total }) => (
            <div
              key={stage}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(stage)}
              className={`rounded-xl border ${stageColors[stage]} p-4 min-h-[300px]`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-white capitalize">{stage}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs ${stageBadge[stage]}`}>{stageDeals.length}</span>
              </div>
              <div className="text-xs text-gray-500 mb-4">${total.toLocaleString()}</div>

              <div className="space-y-3">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={() => setDraggedId(deal.id)}
                    className="bg-black/40 border border-gray-800 rounded-lg p-4 cursor-move hover:border-red-600/30 transition-colors group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm text-white font-medium">{deal.title}</h4>
                      <button
                        onClick={() => deleteDeal(deal.id)}
                        className="text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {clientName(deal.client_id) && (
                      <p className="text-xs text-gray-500 mb-2">{clientName(deal.client_id)}</p>
                    )}
                    <div className="font-display text-lg text-green-500">${Number(deal.value).toLocaleString()}</div>
                  </div>
                ))}
                {stageDeals.length === 0 && (
                  <p className="text-xs text-gray-600 text-center py-4">Drop deals here</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setShowForm(false)}>
          <div className="card-gradient rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">Add Deal</h2>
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Value ($) *</label>
                  <input type="number" required value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Stage</label>
                  <select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    {stages.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Client</label>
                <select value={form.client_id} onChange={(e) => setForm({ ...form, client_id: e.target.value })}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                  <option value="">Unassigned</option>
                  {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <button type="submit" className="btn-primary w-full py-3 rounded-lg">Add Deal</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
