import { useEffect, useState, useCallback } from 'react';
import { supabase, type ReferralPartner, type Referral, type ReferralPayout, type ReferralClick, type PayoutRequest, type PaymentGateway, REFERRAL_STATUSES, PAYOUT_REQUEST_STATUSES } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { Search, Trash2, Edit, X, AlertCircle, Gift, Users, DollarSign, TrendingUp, Clock, Wallet, Check, MousePointer, Target, Ban, RotateCcw, FileText, ChevronRight } from 'lucide-react';

const partnerStatuses = ['active', 'pending', 'suspended'];
const partnerStatusColors: Record<string, string> = {
  active: 'bg-green-600/20 text-green-400 border-green-600/30',
  pending: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  suspended: 'bg-red-600/20 text-red-400 border-red-600/30',
};
const referralStatusColors: Record<string, string> = {
  click: 'bg-gray-600/20 text-gray-400 border-gray-600/30',
  lead: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  qualified: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  converted: 'bg-green-600/20 text-green-400 border-green-600/30',
  client_paid: 'bg-green-600/30 text-green-300 border-green-600/40',
  commission_approved: 'bg-green-600/30 text-green-300 border-green-600/40',
  payout_requested: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  paid: 'bg-green-600/40 text-green-200 border-green-600/50',
};
const payoutRequestColors: Record<string, string> = {
  pending: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  approved: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  processing: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  paid: 'bg-green-600/30 text-green-300 border-green-600/40',
  rejected: 'bg-red-600/20 text-red-400 border-red-600/30',
};
const payoutStatusColors: Record<string, string> = {
  completed: 'bg-green-600/20 text-green-400 border-green-600/30',
  pending: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  failed: 'bg-red-600/20 text-red-400 border-red-600/30',
};

type AdminTab = 'partners' | 'referrals' | 'payout_requests' | 'payouts' | 'clicks';

export default function AdminReferrals() {
  const { user } = useAuth();
  const [partners, setPartners] = useState<ReferralPartner[]>([]);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [payouts, setPayouts] = useState<ReferralPayout[]>([]);
  const [clicks, setClicks] = useState<ReferralClick[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('partners');

  const [editingPartner, setEditingPartner] = useState<ReferralPartner | null>(null);
  const [editForm, setEditForm] = useState({ commission_rate: '10', status: 'active', min_payout_amount: '50', notes: '' });
  const [editingReferral, setEditingReferral] = useState<Referral | null>(null);
  const [referralForm, setReferralForm] = useState({ status: 'lead', commission_amount: '0', project_value: '0', admin_notes: '' });
  const [viewingReferral, setViewingReferral] = useState<Referral | null>(null);
  const [payPartner, setPayPartner] = useState<ReferralPartner | null>(null);
  const [payoutForm, setPayoutForm] = useState({ amount: '', payment_method: 'paypal', transaction_ref: '', referral_id: '' });
  const [payingOut, setPayingOut] = useState(false);
  const [payoutSuccess, setPayoutSuccess] = useState(false);
  const [processingRequest, setProcessingRequest] = useState<PayoutRequest | null>(null);
  const [requestForm, setRequestForm] = useState({ status: 'approved', admin_notes: '', transaction_ref: '' });
  const [gateways, setGateways] = useState<PaymentGateway[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [p, r, po, c, pr, gw] = await Promise.all([
      supabase.from('referral_partners').select('*').order('created_at', { ascending: false }),
      supabase.from('referrals').select('*').order('created_at', { ascending: false }),
      supabase.from('referral_payouts').select('*').order('created_at', { ascending: false }),
      supabase.from('referral_clicks').select('*').order('created_at', { ascending: false }),
      supabase.from('payout_requests').select('*').order('requested_at', { ascending: false }),
      supabase.from('payment_gateways').select('*').eq('is_active', true).order('name', { ascending: true }),
    ]);
    setPartners(p.data ?? []);
    setReferrals(r.data ?? []);
    setPayouts(po.data ?? []);
    setClicks(c.data ?? []);
    setPayoutRequests(pr.data ?? []);
    setGateways((gw.data ?? []) as PaymentGateway[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const partnerName = (id: string) => partners.find((p) => p.id === id)?.name ?? 'Unknown';
  const partnerCode = (id: string) => partners.find((p) => p.id === id)?.referral_code ?? '';
  const partnerPaypal = (id: string) => partners.find((p) => p.id === id)?.paypal_email ?? null;

  const getPartnerPayable = (partnerId: string) => {
    const approved = referrals.filter((r) => r.partner_id === partnerId && ['commission_approved', 'payout_requested'].includes(r.status))
      .reduce((s, r) => s + Number(r.commission_amount), 0);
    const paid = payouts.filter((po) => po.partner_id === partnerId && po.status === 'completed')
      .reduce((s, po) => s + Number(po.amount), 0);
    return Math.max(0, approved - paid);
  };
  const getPartnerTotalPaid = (partnerId: string) =>
    payouts.filter((po) => po.partner_id === partnerId && po.status === 'completed').reduce((s, po) => s + Number(po.amount), 0);

  const updatePartner = async (id: string) => {
    await supabase.from('referral_partners').update({
      commission_rate: Number(editForm.commission_rate),
      status: editForm.status,
      min_payout_amount: Number(editForm.min_payout_amount),
      notes: editForm.notes || null,
    }).eq('id', id);
    setPartners(partners.map((p) => p.id === id ? { ...p, commission_rate: Number(editForm.commission_rate), status: editForm.status, min_payout_amount: Number(editForm.min_payout_amount), notes: editForm.notes || null } : p));
    setEditingPartner(null);
  };

  const deletePartner = async (id: string) => {
    await supabase.from('referral_partners').delete().eq('id', id);
    setPartners(partners.filter((p) => p.id !== id));
    setReferrals(referrals.filter((r) => r.partner_id !== id));
    setPayouts(payouts.filter((po) => po.partner_id !== id));
    setPayoutRequests(payoutRequests.filter((pr) => pr.partner_id !== id));
  };

  const togglePartnerStatus = async (partner: ReferralPartner) => {
    const newStatus = partner.status === 'suspended' ? 'active' : 'suspended';
    await supabase.from('referral_partners').update({ status: newStatus }).eq('id', partner.id);
    setPartners(partners.map((p) => p.id === partner.id ? { ...p, status: newStatus } : p));
  };

  const updateReferral = async (id: string) => {
    const updates: Record<string, unknown> = {
      status: referralForm.status,
      commission_amount: Number(referralForm.commission_amount),
      project_value: Number(referralForm.project_value),
      admin_notes: referralForm.admin_notes || null,
    };
    const now = new Date().toISOString();
    if (referralForm.status === 'qualified') updates.qualified_at = now;
    if (referralForm.status === 'converted') updates.converted_at = now;
    if (referralForm.status === 'client_paid') updates.client_paid_at = now;
    if (referralForm.status === 'commission_approved') updates.commission_approved_at = now;
    if (referralForm.status === 'payout_requested') updates.payout_requested_at = now;
    if (referralForm.status === 'paid') updates.paid_at = now;

    await supabase.from('referrals').update(updates).eq('id', id);
    setReferrals(referrals.map((r) => r.id === id ? { ...r, ...updates } as Referral : r));

    // Create notification for commission approval
    if (referralForm.status === 'commission_approved') {
      const ref = referrals.find((r) => r.id === id);
      if (ref) {
        await supabase.from('referral_notifications').insert({
          partner_id: ref.partner_id,
          type: 'commission_approved',
          title: 'Commission Approved!',
          message: `Your commission of $${Number(referralForm.commission_amount).toLocaleString()} for ${ref.referred_name} has been approved.`,
        });
      }
    }
    setEditingReferral(null);
  };

  const reverseCommission = async (referral: Referral) => {
    await supabase.from('referrals').update({
      status: 'converted',
      commission_amount: 0,
      commission_approved_at: null,
      admin_notes: (referral.admin_notes ?? '') + ' [Commission reversed by admin]',
    }).eq('id', referral.id);
    setReferrals(referrals.map((r) => r.id === referral.id ? { ...r, status: 'converted', commission_amount: 0, commission_approved_at: null } : r));
    setViewingReferral(null);
  };

  const deleteReferral = async (id: string) => {
    await supabase.from('referrals').delete().eq('id', id);
    setReferrals(referrals.filter((r) => r.id !== id));
  };

  const handlePayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payPartner) return;
    setPayingOut(true);
    setPayoutSuccess(false);
    const { error } = await supabase.from('referral_payouts').insert({
      partner_id: payPartner.id,
      referral_id: payoutForm.referral_id || null,
      amount: Number(payoutForm.amount),
      payment_method: payoutForm.payment_method,
      transaction_ref: payoutForm.transaction_ref || null,
      status: 'completed',
      paid_by: user?.email ?? null,
    });
    if (error) { setPayingOut(false); return; }
    if (payoutForm.referral_id) {
      await supabase.from('referrals').update({ status: 'paid', paid_at: new Date().toISOString() }).eq('id', payoutForm.referral_id);
    }
    await supabase.from('referral_notifications').insert({
      partner_id: payPartner.id,
      type: 'payout_completed',
      title: 'Payment Received!',
      message: `You received a payment of $${Number(payoutForm.amount).toLocaleString()} via ${payoutForm.payment_method}.`,
    });
    await fetchData();
    setPayingOut(false);
    setPayoutSuccess(true);
    setTimeout(() => { setPayoutSuccess(false); setPayPartner(null); setPayoutForm({ amount: '', payment_method: 'paypal', transaction_ref: '', referral_id: '' }); }, 1500);
  };

  const deletePayout = async (id: string) => {
    await supabase.from('referral_payouts').delete().eq('id', id);
    setPayouts(payouts.filter((po) => po.id !== id));
  };

  const openPayModal = (partner: ReferralPartner) => {
    setPayPartner(partner);
    const firstGateway = gateways.length > 0 ? gateways[0].name : 'paypal';
    setPayoutForm({ amount: getPartnerPayable(partner.id).toString(), payment_method: firstGateway, transaction_ref: '', referral_id: '' });
    setPayoutSuccess(false);
  };

  const processPayoutRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!processingRequest) return;
    const updates: Record<string, unknown> = {
      status: requestForm.status,
      admin_notes: requestForm.admin_notes || null,
      processed_by: user?.email ?? null,
      processed_at: new Date().toISOString(),
    };
    if (requestForm.transaction_ref) updates.transaction_ref = requestForm.transaction_ref;
    await supabase.from('payout_requests').update(updates).eq('id', processingRequest.id);

    if (requestForm.status === 'paid') {
      await supabase.from('referral_payouts').insert({
        partner_id: processingRequest.partner_id,
        amount: Number(processingRequest.amount),
        payment_method: processingRequest.payment_method,
        transaction_ref: requestForm.transaction_ref || null,
        status: 'completed',
        paid_by: user?.email ?? null,
      });
      await supabase.from('referral_notifications').insert({
        partner_id: processingRequest.partner_id,
        type: 'payout_completed',
        title: 'Payout Completed!',
        message: `Your payout request of $${Number(processingRequest.amount).toLocaleString()} has been paid.`,
      });
    }
    if (requestForm.status === 'rejected') {
      await supabase.from('referral_notifications').insert({
        partner_id: processingRequest.partner_id,
        type: 'payout_rejected',
        title: 'Payout Request Rejected',
        message: `Your payout request of $${Number(processingRequest.amount).toLocaleString()} was rejected. ${requestForm.admin_notes ?? ''}`,
      });
    }
    await fetchData();
    setProcessingRequest(null);
    setRequestForm({ status: 'approved', admin_notes: '', transaction_ref: '' });
  };

  const filteredPartners = partners.filter((p) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase()) ||
    p.referral_code.toLowerCase().includes(search.toLowerCase())
  );

  const partnerConvertedReferrals = (partnerId: string) =>
    referrals.filter((r) => r.partner_id === partnerId && ['commission_approved', 'payout_requested'].includes(r.status));

  const totalClicks = clicks.length;
  const totalLeads = referrals.filter((r) => r.status !== 'click').length;
  const totalConversions = referrals.filter((r) => ['converted', 'client_paid', 'commission_approved', 'payout_requested', 'paid'].includes(r.status)).length;
  const conversionRate = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(1) : '0';
  const generatedCommission = referrals.filter((r) => ['commission_approved', 'payout_requested', 'paid'].includes(r.status)).reduce((s, r) => s + Number(r.commission_amount), 0);
  const pendingPayouts = payoutRequests.filter((pr) => pr.status === 'pending').reduce((s, pr) => s + Number(pr.amount), 0);

  const tabs: { key: AdminTab; label: string; icon: typeof Users; badge?: number }[] = [
    { key: 'partners', label: 'Partners', icon: Users },
    { key: 'referrals', label: 'Referrals', icon: Gift },
    { key: 'payout_requests', label: 'Payout Requests', icon: Clock, badge: payoutRequests.filter((pr) => pr.status === 'pending').length },
    { key: 'payouts', label: 'Payout History', icon: Wallet },
    { key: 'clicks', label: 'Click Analytics', icon: MousePointer },
  ];

  return (
    <div className="space-y-6">
      {/* Analytics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Total Partners', value: partners.length, icon: Users, color: 'text-red-500' },
          { label: 'Total Clicks', value: totalClicks, icon: MousePointer, color: 'text-red-500' },
          { label: 'Leads', value: totalLeads, icon: Target, color: 'text-yellow-500' },
          { label: 'Conversions', value: totalConversions, icon: TrendingUp, color: 'text-green-500' },
          { label: 'Conv. Rate', value: `${conversionRate}%`, icon: TrendingUp, color: 'text-blue-500' },
          { label: 'Commission', value: `$${generatedCommission.toLocaleString()}`, icon: DollarSign, color: 'text-green-500' },
        ].map((stat, i) => (
          <div key={i} className="card-gradient rounded-xl p-5">
            <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
            <div className="font-display text-2xl text-white mb-1">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {payoutRequests.filter((pr) => pr.status === 'pending').length > 0 && (
        <div className="flex items-center gap-2 text-sm text-yellow-400 p-3 rounded-lg bg-yellow-600/10 border border-yellow-600/20">
          <Clock className="w-4 h-4" />
          {payoutRequests.filter((pr) => pr.status === 'pending').length} payout request(s) pending review · ${pendingPayouts.toLocaleString()} total
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input type="text" placeholder="Search partners by name, email, or code..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === tab.key ? 'bg-red-600 text-white' : 'card-gradient text-gray-400 hover:text-white'}`}>
            <tab.icon className="w-4 h-4" />
            {tab.label}
            {tab.badge ? <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center font-bold">{tab.badge}</span> : null}
          </button>
        ))}
      </div>

      {/* Partners Tab */}
      {activeTab === 'partners' && (
        <div className="card-gradient rounded-2xl overflow-hidden">
          <h2 className="font-display text-lg text-white p-6 pb-4">Referral Partners</h2>
          {loading ? (
            <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" /></div>
          ) : filteredPartners.length === 0 ? (
            <div className="flex flex-col items-center py-12"><AlertCircle className="w-10 h-10 text-gray-600 mb-3" /><p className="text-gray-400">No partners yet.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="border-b border-gray-800 text-left">
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Partner</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Code</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden md:table-cell">Commission</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Clicks</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Payable</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Total Paid</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Actions</th>
                </tr></thead>
                <tbody>
                  {filteredPartners.map((p) => {
                    const payable = getPartnerPayable(p.id);
                    const totalPaid = getPartnerTotalPaid(p.id);
                    return (
                      <tr key={p.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                              <span className="text-sm font-bold text-red-500">{p.name.charAt(0).toUpperCase()}</span>
                            </div>
                            <div>
                              <div className="text-white text-sm font-medium">{p.name}</div>
                              <div className="text-gray-500 text-xs">{p.email}</div>
                              {p.paypal_email && <div className="text-gray-600 text-xs">PayPal: {p.paypal_email}</div>}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4"><span className="text-red-500 font-mono text-sm font-bold">{p.referral_code}</span></td>
                        <td className="px-6 py-4 hidden md:table-cell"><span className="text-sm text-gray-400">{p.commission_rate}%</span></td>
                        <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium border ${partnerStatusColors[p.status]}`}>{p.status}</span></td>
                        <td className="px-6 py-4 hidden lg:table-cell"><span className="text-sm text-gray-400">{p.total_clicks ?? 0}</span></td>
                        <td className="px-6 py-4 hidden lg:table-cell"><span className={`text-sm font-medium ${payable > 0 ? 'text-yellow-500' : 'text-gray-600'}`}>${payable.toLocaleString()}</span></td>
                        <td className="px-6 py-4 hidden lg:table-cell"><span className="text-sm text-green-500">${totalPaid.toLocaleString()}</span></td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {payable > 0 && <button onClick={() => openPayModal(p)} className="text-green-500 hover:text-green-400 transition-colors" title="Pay partner"><Wallet className="w-4 h-4" /></button>}
                            <button onClick={() => togglePartnerStatus(p)} className={`transition-colors ${p.status === 'suspended' ? 'text-green-500' : 'text-yellow-500'} hover:opacity-80`} title={p.status === 'suspended' ? 'Activate' : 'Suspend'}><Ban className="w-4 h-4" /></button>
                            <button onClick={() => { setEditingPartner(p); setEditForm({ commission_rate: p.commission_rate.toString(), status: p.status, min_payout_amount: p.min_payout_amount.toString(), notes: p.notes ?? '' }); }} className="text-gray-500 hover:text-red-500"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => deletePartner(p.id)} className="text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Referrals Tab */}
      {activeTab === 'referrals' && (
        <div className="card-gradient rounded-2xl overflow-hidden">
          <h2 className="font-display text-lg text-white p-6 pb-4">All Referrals</h2>
          {referrals.length === 0 ? (
            <div className="flex flex-col items-center py-12"><AlertCircle className="w-10 h-10 text-gray-600 mb-3" /><p className="text-gray-400">No referrals yet.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="border-b border-gray-800 text-left">
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Referred</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden md:table-cell">Partner</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Project Value</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Commission</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Actions</th>
                </tr></thead>
                <tbody>
                  {referrals.map((r) => (
                    <tr key={r.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                      <td className="px-6 py-4">
                        <div className="text-white text-sm font-medium">{r.referred_name}</div>
                        <div className="text-gray-500 text-xs">{r.referred_email}</div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <div className="text-sm text-gray-400">{partnerName(r.partner_id)}</div>
                        <div className="text-gray-600 text-xs font-mono">{partnerCode(r.partner_id)}</div>
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell"><span className="text-sm text-gray-400">${Number(r.project_value).toLocaleString()}</span></td>
                      <td className="px-6 py-4"><span className="text-green-500 text-sm font-medium">${Number(r.commission_amount).toLocaleString()}</span></td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium border ${referralStatusColors[r.status] ?? referralStatusColors.lead}`}>{r.status.replace(/_/g, ' ')}</span></td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button onClick={() => setViewingReferral(r)} className="text-gray-500 hover:text-red-500" title="View details"><ChevronRight className="w-4 h-4" /></button>
                          <button onClick={() => { setEditingReferral(r); setReferralForm({ status: r.status, commission_amount: r.commission_amount.toString(), project_value: r.project_value.toString(), admin_notes: r.admin_notes ?? '' }); }} className="text-gray-500 hover:text-red-500"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => deleteReferral(r.id)} className="text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Payout Requests Tab */}
      {activeTab === 'payout_requests' && (
        <div className="card-gradient rounded-2xl overflow-hidden">
          <h2 className="font-display text-lg text-white p-6 pb-4">Payout Requests</h2>
          {payoutRequests.length === 0 ? (
            <div className="flex flex-col items-center py-12"><Clock className="w-10 h-10 text-gray-600 mb-3" /><p className="text-gray-400">No payout requests yet.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="border-b border-gray-800 text-left">
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Partner</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Amount</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden md:table-cell">Method</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Requested</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Actions</th>
                </tr></thead>
                <tbody>
                  {payoutRequests.map((pr) => (
                    <tr key={pr.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                      <td className="px-6 py-4">
                        <div className="text-white text-sm font-medium">{partnerName(pr.partner_id)}</div>
                        <div className="text-gray-600 text-xs">{partnerPaypal(pr.partner_id) ?? 'No PayPal set'}</div>
                      </td>
                      <td className="px-6 py-4"><span className="text-green-500 text-sm font-medium">${Number(pr.amount).toLocaleString()}</span></td>
                      <td className="px-6 py-4 hidden md:table-cell"><span className="text-sm text-gray-400 capitalize">{pr.payment_method}</span></td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium border ${payoutRequestColors[pr.status] ?? payoutRequestColors.pending}`}>{pr.status}</span></td>
                      <td className="px-6 py-4 hidden lg:table-cell"><span className="text-sm text-gray-400">{new Date(pr.requested_at).toLocaleDateString()}</span></td>
                      <td className="px-6 py-4">
                        {pr.status === 'pending' ? (
                          <button onClick={() => { setProcessingRequest(pr); setRequestForm({ status: 'approved', admin_notes: '', transaction_ref: '' }); }} className="text-yellow-500 hover:text-yellow-400 transition-colors text-sm font-medium">Review</button>
                        ) : (
                          <span className="text-gray-600 text-xs">{pr.processed_by ?? '-'} · {pr.processed_at ? new Date(pr.processed_at).toLocaleDateString() : '-'}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Payouts Tab */}
      {activeTab === 'payouts' && (
        <div className="card-gradient rounded-2xl overflow-hidden">
          <h2 className="font-display text-lg text-white p-6 pb-4">Payment History</h2>
          {payouts.length === 0 ? (
            <div className="flex flex-col items-center py-12"><Wallet className="w-10 h-10 text-gray-600 mb-3" /><p className="text-gray-400">No payouts made yet.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="border-b border-gray-800 text-left">
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Partner</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Amount</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden md:table-cell">Method</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Transaction Ref</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden lg:table-cell">Date</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Actions</th>
                </tr></thead>
                <tbody>
                  {payouts.map((po) => (
                    <tr key={po.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                      <td className="px-6 py-4">
                        <div className="text-white text-sm font-medium">{partnerName(po.partner_id)}</div>
                        <div className="text-gray-600 text-xs">{partnerPaypal(po.partner_id) ?? 'No PayPal set'}</div>
                      </td>
                      <td className="px-6 py-4"><span className="text-green-500 text-sm font-medium">${Number(po.amount).toLocaleString()}</span></td>
                      <td className="px-6 py-4 hidden md:table-cell"><span className="text-sm text-gray-400 capitalize">{po.payment_method}</span></td>
                      <td className="px-6 py-4 hidden lg:table-cell"><span className="text-sm text-gray-400 font-mono">{po.transaction_ref ?? '-'}</span></td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium border ${payoutStatusColors[po.status] ?? payoutStatusColors.completed}`}>{po.status}</span></td>
                      <td className="px-6 py-4 hidden lg:table-cell"><span className="text-sm text-gray-400">{new Date(po.created_at).toLocaleDateString()}</span></td>
                      <td className="px-6 py-4"><button onClick={() => deletePayout(po.id)} className="text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Clicks Tab */}
      {activeTab === 'clicks' && (
        <div className="card-gradient rounded-2xl overflow-hidden">
          <h2 className="font-display text-lg text-white p-6 pb-4">Click Analytics</h2>
          {clicks.length === 0 ? (
            <div className="flex flex-col items-center py-12"><MousePointer className="w-10 h-10 text-gray-600 mb-3" /><p className="text-gray-400">No clicks tracked yet.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="border-b border-gray-800 text-left">
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Partner</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Code</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase hidden md:table-cell">Referrer</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Converted</th>
                  <th className="px-6 py-3 text-xs text-gray-400 uppercase">Date</th>
                </tr></thead>
                <tbody>
                  {clicks.slice(0, 100).map((c) => (
                    <tr key={c.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                      <td className="px-6 py-4"><span className="text-sm text-gray-400">{partnerName(c.partner_id)}</span></td>
                      <td className="px-6 py-4"><span className="text-red-500 font-mono text-xs">{c.referral_code}</span></td>
                      <td className="px-6 py-4 hidden md:table-cell"><span className="text-sm text-gray-500 truncate max-w-xs block">{c.referrer_url ?? 'Direct'}</span></td>
                      <td className="px-6 py-4">{c.converted ? <Check className="w-4 h-4 text-green-500" /> : <X className="w-4 h-4 text-gray-600" />}</td>
                      <td className="px-6 py-4"><span className="text-sm text-gray-400">{new Date(c.created_at).toLocaleString()}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Edit Partner Modal */}
      {editingPartner && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setEditingPartner(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">Edit Partner</h2>
              <button onClick={() => setEditingPartner(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Commission Rate (%)</label>
                <input type="number" min="0" max="100" step="0.5" value={editForm.commission_rate} onChange={(e) => setEditForm({ ...editForm, commission_rate: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Min Payout Amount ($)</label>
                <input type="number" min="0" step="1" value={editForm.min_payout_amount} onChange={(e) => setEditForm({ ...editForm, min_payout_amount: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Status</label>
                <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                  {partnerStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Admin Notes</label>
                <textarea rows={3} value={editForm.notes} onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-none" placeholder="Internal notes about this partner..." />
              </div>
              <button onClick={() => updatePartner(editingPartner.id)} className="btn-primary w-full py-3 rounded-lg">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Referral Modal */}
      {editingReferral && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setEditingReferral(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">Edit Referral</h2>
              <button onClick={() => setEditingReferral(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Project Value ($)</label>
                <input type="number" min="0" step="0.01" value={referralForm.project_value} onChange={(e) => setReferralForm({ ...referralForm, project_value: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Commission Amount ($)</label>
                <input type="number" min="0" step="0.01" value={referralForm.commission_amount} onChange={(e) => setReferralForm({ ...referralForm, commission_amount: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Status</label>
                <select value={referralForm.status} onChange={(e) => setReferralForm({ ...referralForm, status: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                  {REFERRAL_STATUSES.filter((s) => s !== 'click').map((s) => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Admin Notes</label>
                <textarea rows={3} value={referralForm.admin_notes} onChange={(e) => setReferralForm({ ...referralForm, admin_notes: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-none" placeholder="Internal notes..." />
              </div>
              <button onClick={() => updateReferral(editingReferral.id)} className="btn-primary w-full py-3 rounded-lg">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Referral Detail Modal */}
      {viewingReferral && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setViewingReferral(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">Referral Details</h2>
              <button onClick={() => setViewingReferral(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-black/30 border border-gray-800">
                <div className="w-12 h-12 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-red-500">{viewingReferral.referred_name.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <div className="text-white font-medium">{viewingReferral.referred_name}</div>
                  <div className="text-gray-500 text-sm">{viewingReferral.referred_email}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Partner</div>
                  <div className="text-white text-sm">{partnerName(viewingReferral.partner_id)}</div>
                </div>
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Service</div>
                  <div className="text-white text-sm">{viewingReferral.service_type ?? '-'}</div>
                </div>
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Project Value</div>
                  <div className="text-white text-sm">${Number(viewingReferral.project_value).toLocaleString()}</div>
                </div>
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Commission</div>
                  <div className="text-green-500 text-sm font-medium">${Number(viewingReferral.commission_amount).toLocaleString()}</div>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                <div className="text-xs text-gray-500 mb-1">Status</div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${referralStatusColors[viewingReferral.status] ?? referralStatusColors.lead}`}>{viewingReferral.status.replace(/_/g, ' ')}</span>
              </div>
              {viewingReferral.admin_notes && (
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1 flex items-center gap-1"><FileText className="w-3 h-3" /> Admin Notes</div>
                  <div className="text-gray-300 text-sm">{viewingReferral.admin_notes}</div>
                </div>
              )}
              <div className="space-y-2">
                {[
                  { label: 'Created', date: viewingReferral.created_at },
                  { label: 'Qualified', date: viewingReferral.qualified_at },
                  { label: 'Converted', date: viewingReferral.converted_at },
                  { label: 'Client Paid', date: viewingReferral.client_paid_at },
                  { label: 'Commission Approved', date: viewingReferral.commission_approved_at },
                  { label: 'Payout Requested', date: viewingReferral.payout_requested_at },
                  { label: 'Paid', date: viewingReferral.paid_at },
                ].filter((d) => d.date).map((d, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-gray-400">{d.label}</span>
                    <span className="text-gray-500 ml-auto">{new Date(d.date!).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              {['commission_approved', 'payout_requested', 'paid'].includes(viewingReferral.status) && (
                <button onClick={() => reverseCommission(viewingReferral)} className="w-full py-2.5 rounded-lg bg-red-600/10 border border-red-600/20 text-red-500 hover:bg-red-600/20 transition-colors text-sm flex items-center justify-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Reverse Commission
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Pay Partner Modal */}
      {payPartner && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setPayPartner(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-600/10 border border-green-600/20 flex items-center justify-center"><Wallet className="w-5 h-5 text-green-500" /></div>
                <h2 className="font-display text-xl text-white">Pay Partner</h2>
              </div>
              <button onClick={() => setPayPartner(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="mb-5 p-4 rounded-lg bg-black/30 border border-gray-800">
              <div className="text-sm text-gray-400 mb-1">Paying to</div>
              <div className="text-white font-medium">{payPartner.name}</div>
              <div className="text-gray-500 text-xs">{payPartner.email}</div>
              {payPartner.paypal_email && <div className="text-gray-500 text-xs mt-1">PayPal: {payPartner.paypal_email}</div>}
              <div className="mt-3 flex items-center gap-4">
                <div><div className="text-xs text-gray-500">Payable</div><div className="text-yellow-500 font-bold">${getPartnerPayable(payPartner.id).toLocaleString()}</div></div>
                <div><div className="text-xs text-gray-500">Already Paid</div><div className="text-green-500 font-bold">${getPartnerTotalPaid(payPartner.id).toLocaleString()}</div></div>
              </div>
            </div>
            {payoutSuccess ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-600/20 border border-green-600/40 flex items-center justify-center mb-4"><Check className="w-8 h-8 text-green-500" /></div>
                <h3 className="font-display text-xl text-white mb-2">Payment Sent!</h3>
                <p className="text-gray-400 text-sm">The partner has been notified.</p>
              </div>
            ) : (
              <form onSubmit={handlePayout} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Amount ($) *</label>
                  <input type="number" required min="0.01" step="0.01" value={payoutForm.amount} onChange={(e) => setPayoutForm({ ...payoutForm, amount: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Payment Gateway</label>
                  {gateways.length === 0 ? (
                    <div className="flex items-center gap-2 text-yellow-500 text-sm p-3 rounded-lg bg-yellow-600/10 border border-yellow-600/20">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" /> No gateways configured. Add one in Settings.
                    </div>
                  ) : (
                    <select value={payoutForm.payment_method} onChange={(e) => setPayoutForm({ ...payoutForm, payment_method: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                      {gateways.map((g) => <option key={g.id} value={g.name}>{g.name} ({g.gateway_type})</option>)}
                    </select>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Transaction Reference</label>
                  <input type="text" value={payoutForm.transaction_ref} onChange={(e) => setPayoutForm({ ...payoutForm, transaction_ref: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" placeholder="TXN-12345 (optional)" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Link to Referral (optional)</label>
                  <select value={payoutForm.referral_id} onChange={(e) => setPayoutForm({ ...payoutForm, referral_id: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                    <option value="">No specific referral</option>
                    {partnerConvertedReferrals(payPartner.id).map((r) => <option key={r.id} value={r.id}>{r.referred_name} - ${Number(r.commission_amount).toLocaleString()}</option>)}
                  </select>
                </div>
                <button type="submit" disabled={payingOut} className="btn-primary w-full py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50">
                  {payingOut ? <span className="flex items-center gap-2"><span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Processing...</span> : <span className="flex items-center gap-2"><Wallet className="w-5 h-5" /> Send Payment</span>}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Process Payout Request Modal */}
      {processingRequest && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setProcessingRequest(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-600/10 border border-yellow-600/20 flex items-center justify-center"><Clock className="w-5 h-5 text-yellow-500" /></div>
                <h2 className="font-display text-xl text-white">Review Payout Request</h2>
              </div>
              <button onClick={() => setProcessingRequest(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="mb-5 p-4 rounded-lg bg-black/30 border border-gray-800">
              <div className="text-sm text-gray-400 mb-1">Partner</div>
              <div className="text-white font-medium">{partnerName(processingRequest.partner_id)}</div>
              <div className="text-gray-500 text-xs">{partnerPaypal(processingRequest.partner_id) ?? 'No PayPal set'}</div>
              <div className="mt-3 flex items-center gap-4">
                <div><div className="text-xs text-gray-500">Amount</div><div className="text-green-500 font-bold">${Number(processingRequest.amount).toLocaleString()}</div></div>
                <div><div className="text-xs text-gray-500">Method</div><div className="text-gray-300 capitalize">{processingRequest.payment_method}</div></div>
                <div><div className="text-xs text-gray-500">Requested</div><div className="text-gray-300">{new Date(processingRequest.requested_at).toLocaleDateString()}</div></div>
              </div>
            </div>
            <form onSubmit={processPayoutRequest} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Status</label>
                <select value={requestForm.status} onChange={(e) => setRequestForm({ ...requestForm, status: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                  {PAYOUT_REQUEST_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              {requestForm.status === 'paid' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Transaction Reference</label>
                  <input type="text" value={requestForm.transaction_ref} onChange={(e) => setRequestForm({ ...requestForm, transaction_ref: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" placeholder="TXN-12345" />
                </div>
              )}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Admin Notes (optional)</label>
                <textarea rows={2} value={requestForm.admin_notes} onChange={(e) => setRequestForm({ ...requestForm, admin_notes: e.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-none" placeholder="Notes for the partner..." />
              </div>
              <button type="submit" className="btn-primary w-full py-3 rounded-lg">Submit Decision</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
