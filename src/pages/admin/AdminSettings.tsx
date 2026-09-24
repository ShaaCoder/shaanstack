import { useEffect, useState, useCallback } from 'react';
import { supabase, type PaymentGateway } from '@/lib/supabase';
import {
  Settings, Plus, Trash2, Edit, X, Check, AlertCircle,
  CreditCard, Eye, EyeOff, Power, Save, Key, Webhook,
} from 'lucide-react';

const gatewayTypes = [
  { value: 'paypal', label: 'PayPal', hint: 'Client ID + Secret' },
  { value: 'stripe', label: 'Stripe', hint: 'Secret Key + Webhook Secret' },
  { value: 'wise', label: 'Wise (TransferWise)', hint: 'API Key + Profile ID' },
  { value: 'payoneer', label: 'Payoneer', hint: 'Partner ID + API Key' },
  { value: 'bank_transfer', label: 'Bank Transfer', hint: 'Account details (no API)' },
  { value: 'other', label: 'Other', hint: 'Custom gateway' },
];

const gatewayColors: Record<string, string> = {
  paypal: 'bg-blue-600/10 border-blue-600/20 text-blue-500',
  stripe: 'bg-purple-600/10 border-purple-600/20 text-purple-500',
  wise: 'bg-green-600/10 border-green-600/20 text-green-500',
  payoneer: 'bg-orange-600/10 border-orange-600/20 text-orange-500',
  bank_transfer: 'bg-gray-600/10 border-gray-600/20 text-gray-400',
  other: 'bg-red-600/10 border-red-600/20 text-red-500',
};

type ModalMode = 'add' | 'edit' | null;

export default function AdminSettings() {
  const [gateways, setGateways] = useState<PaymentGateway[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    id: '',
    name: '',
    gateway_type: 'paypal',
    api_key: '',
    api_secret: '',
    webhook_url: '',
    is_active: true,
  });

  const fetchGateways = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('payment_gateways').select('*').order('created_at', { ascending: true });
    setGateways((data ?? []) as PaymentGateway[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchGateways(); }, [fetchGateways]);

  const openAdd = () => {
    setForm({ id: '', name: '', gateway_type: 'paypal', api_key: '', api_secret: '', webhook_url: '', is_active: true });
    setModalMode('add');
    setSaveError('');
    setSaveSuccess(false);
  };

  const openEdit = (gw: PaymentGateway) => {
    setForm({
      id: gw.id,
      name: gw.name,
      gateway_type: gw.gateway_type,
      api_key: gw.api_key ?? '',
      api_secret: gw.api_secret ?? '',
      webhook_url: gw.webhook_url ?? '',
      is_active: gw.is_active,
    });
    setModalMode('edit');
    setSaveError('');
    setSaveSuccess(false);
  };

  const saveGateway = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setSaveError('Name is required'); return; }
    setSaving(true);
    setSaveError('');
    setSaveSuccess(false);

    const { error } = await supabase.rpc('save_payment_gateway', {
      p_id: form.id || null,
      p_name: form.name.trim(),
      p_gateway_type: form.gateway_type,
      p_api_key: form.api_key || null,
      p_api_secret: form.api_secret || null,
      p_webhook_url: form.webhook_url || null,
      p_is_active: form.is_active,
    });

    if (error) {
      setSaveError('Failed to save gateway. Please try again.');
      setSaving(false);
      return;
    }

    await fetchGateways();
    setSaving(false);
    setSaveSuccess(true);
    setTimeout(() => { setModalMode(null); setSaveSuccess(false); }, 1200);
  };

  const deleteGateway = async (id: string) => {
    await supabase.rpc('delete_payment_gateway', { p_id: id });
    setGateways(gateways.filter((g) => g.id !== id));
  };

  const toggleGateway = async (id: string) => {
    setTogglingId(id);
    const { data } = await supabase.rpc('toggle_payment_gateway', { p_id: id });
    if (data !== null && data !== undefined) {
      setGateways(gateways.map((g) => g.id === id ? { ...g, is_active: data as boolean } : g));
    }
    setTogglingId(null);
  };

  const activeCount = gateways.filter((g) => g.is_active).length;
  const selectedHint = gatewayTypes.find((g) => g.value === form.gateway_type)?.hint ?? '';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
            <Settings className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h2 className="font-display text-2xl text-white">Payment Gateways</h2>
            <p className="text-sm text-gray-400">Configure payment methods for referral partner payouts</p>
          </div>
        </div>
        <button onClick={openAdd} className="btn-primary px-5 py-2.5 rounded-lg text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Gateway
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="card-gradient rounded-xl p-5">
          <CreditCard className="w-6 h-6 text-red-500 mb-3" />
          <div className="font-display text-2xl text-white mb-1">{gateways.length}</div>
          <div className="text-xs text-gray-400">Total Gateways</div>
        </div>
        <div className="card-gradient rounded-xl p-5">
          <Power className="w-6 h-6 text-green-500 mb-3" />
          <div className="font-display text-2xl text-white mb-1">{activeCount}</div>
          <div className="text-xs text-gray-400">Active</div>
        </div>
        <div className="card-gradient rounded-xl p-5">
          <Key className="w-6 h-6 text-yellow-500 mb-3" />
          <div className="font-display text-2xl text-white mb-1">{gateways.length - activeCount}</div>
          <div className="text-xs text-gray-400">Disabled</div>
        </div>
      </div>

      {/* Gateway List */}
      {loading ? (
        <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" /></div>
      ) : gateways.length === 0 ? (
        <div className="card-gradient rounded-2xl p-12 text-center">
          <CreditCard className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 mb-2">No payment gateways configured yet.</p>
          <p className="text-gray-500 text-sm mb-6">Add a gateway so you can pay referral partners through it.</p>
          <button onClick={openAdd} className="btn-primary px-5 py-2.5 rounded-lg text-sm inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Your First Gateway
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gateways.map((gw) => {
            const gwColor = gatewayColors[gw.gateway_type] ?? gatewayColors.other;
            const showSecret = showSecrets[gw.id] ?? false;
            return (
              <div key={gw.id} className="card-gradient rounded-2xl p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${gwColor}`}>
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{gw.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{gw.gateway_type.replace(/_/g, ' ')}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleGateway(gw.id)}
                      disabled={togglingId === gw.id}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors disabled:opacity-50 ${
                        gw.is_active
                          ? 'bg-green-600/10 border-green-600/20 text-green-500 hover:bg-green-600/20'
                          : 'bg-gray-600/10 border-gray-600/20 text-gray-500 hover:bg-gray-600/20'
                      }`}
                      title={gw.is_active ? 'Disable' : 'Enable'}
                    >
                      {togglingId === gw.id ? <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin inline-block" /> : gw.is_active ? 'Active' : 'Disabled'}
                    </button>
                    <button onClick={() => openEdit(gw)} className="text-gray-500 hover:text-red-500 transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteGateway(gw.id)} className="text-gray-500 hover:text-red-500 transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Key className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    <span className="text-gray-400 w-16 flex-shrink-0">API Key</span>
                    <span className="text-gray-300 font-mono text-xs flex-1 truncate">
                      {gw.api_key ? (showSecret ? gw.api_key : '••••••••••••••••') : 'Not set'}
                    </span>
                    {gw.api_key && (
                      <button onClick={() => setShowSecrets({ ...showSecrets, [gw.id]: !showSecret })} className="text-gray-500 hover:text-white transition-colors">
                        {showSecret ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Key className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    <span className="text-gray-400 w-16 flex-shrink-0">Secret</span>
                    <span className="text-gray-300 font-mono text-xs flex-1 truncate">
                      {gw.api_secret ? (showSecret ? gw.api_secret : '••••••••••••••••') : 'Not set'}
                    </span>
                  </div>
                  {gw.webhook_url && (
                    <div className="flex items-center gap-2 text-sm">
                      <Webhook className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                      <span className="text-gray-400 w-16 flex-shrink-0">Webhook</span>
                      <span className="text-gray-300 font-mono text-xs flex-1 truncate">{gw.webhook_url}</span>
                    </div>
                  )}
                </div>

                <div className="text-xs text-gray-600 pt-2 border-t border-gray-800">
                  Updated {new Date(gw.updated_at).toLocaleDateString()}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalMode && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setModalMode(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-red-500" />
                </div>
                <h2 className="font-display text-xl text-white">{modalMode === 'add' ? 'Add Gateway' : 'Edit Gateway'}</h2>
              </div>
              <button onClick={() => setModalMode(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            {saveError && (
              <div className="flex items-center gap-2 text-red-500 text-sm mb-4 p-3 rounded-lg bg-red-600/10 border border-red-600/20">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {saveError}
              </div>
            )}
            {saveSuccess && (
              <div className="flex items-center gap-2 text-green-500 text-sm mb-4 p-3 rounded-lg bg-green-600/10 border border-green-600/20">
                <Check className="w-4 h-4 flex-shrink-0" /> Gateway saved successfully!
              </div>
            )}

            <form onSubmit={saveGateway} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Gateway Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. PayPal Business, Stripe Payouts"
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Gateway Type *</label>
                <select
                  value={form.gateway_type}
                  onChange={(e) => setForm({ ...form, gateway_type: e.target.value })}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none"
                >
                  {gatewayTypes.map((g) => (
                    <option key={g.value} value={g.value}>{g.label}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-600 mt-1.5">{selectedHint}</p>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">API Key / Client ID</label>
                <input
                  type="text"
                  value={form.api_key}
                  onChange={(e) => setForm({ ...form, api_key: e.target.value })}
                  placeholder="Enter API key or client ID"
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">API Secret / Secret Key</label>
                <input
                  type="password"
                  value={form.api_secret}
                  onChange={(e) => setForm({ ...form, api_secret: e.target.value })}
                  placeholder="Enter API secret or secret key"
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Webhook URL (optional)</label>
                <input
                  type="url"
                  value={form.webhook_url}
                  onChange={(e) => setForm({ ...form, webhook_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none text-sm"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-700 bg-black/50 text-red-600 focus:ring-red-600"
                />
                <span className="text-sm text-gray-300">Active (available for payouts)</span>
              </label>

              <button
                type="submit"
                disabled={saving}
                className="btn-primary w-full py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {saving ? <span className="flex items-center gap-2"><span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...</span> : <span className="flex items-center gap-2"><Save className="w-5 h-5" /> Save Gateway</span>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
