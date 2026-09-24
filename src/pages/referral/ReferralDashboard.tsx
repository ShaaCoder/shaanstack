import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import {
  supabase,
  type ReferralPartner,
  type Referral,
  type ReferralPayout,
  type ReferralClick,
  type PayoutRequest,
  type ReferralNotification,
  REFERRAL_STATUSES,
  PAYOUT_REQUEST_STATUSES,
} from '@/lib/supabase';
import { generateQRCodeUrl } from '@/lib/referral';
import {
  Shield, Gift, Copy, Check, Users, DollarSign, TrendingUp, Clock,
  LogOut, Link as LinkIcon, Mail, User, AlertCircle, Wallet, Bell,
  MousePointer, Target, X, MessageCircle, Send, QrCode, ArrowRight,
} from 'lucide-react';

const statusColors: Record<string, string> = {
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

type Tab = 'overview' | 'referrals' | 'payouts' | 'notifications';

export default function ReferralDashboard() {
  const { user, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [partner, setPartner] = useState<ReferralPartner | null>(null);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [payouts, setPayouts] = useState<ReferralPayout[]>([]);
  const [clicks, setClicks] = useState<ReferralClick[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([]);
  const [notifications, setNotifications] = useState<ReferralNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [showReferralDetail, setShowReferralDetail] = useState<Referral | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [editName, setEditName] = useState('');
  const [editPaypal, setEditPaypal] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('paypal');
  const [payoutError, setPayoutError] = useState('');
  const [requestingPayout, setRequestingPayout] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [balance, setBalance] = useState({ available: 0, pending: 0, total_earned: 0, total_paid: 0 });
  const [holdDays, setHoldDays] = useState(7);

  const minPayout = partner?.min_payout_amount ?? 50;
  const canRequestPayout = balance.available >= minPayout;
  const hasPendingRequest = payoutRequests.some((pr) => pr.status === 'pending' || pr.status === 'approved' || pr.status === 'processing');

  const loadData = useCallback(async (partnerId: string) => {
    const [refs, pays, clks, reqs, notifs] = await Promise.all([
      supabase.from('referrals').select('*').eq('partner_id', partnerId).order('created_at', { ascending: false }),
      supabase.from('referral_payouts').select('*').eq('partner_id', partnerId).order('created_at', { ascending: false }),
      supabase.from('referral_clicks').select('*').eq('partner_id', partnerId).order('created_at', { ascending: false }),
      supabase.from('payout_requests').select('*').eq('partner_id', partnerId).order('requested_at', { ascending: false }),
      supabase.from('referral_notifications').select('*').eq('partner_id', partnerId).order('created_at', { ascending: false }),
    ]);
    setReferrals(refs.data ?? []);
    setPayouts(pays.data ?? []);
    setClicks(clks.data ?? []);
    setPayoutRequests(reqs.data ?? []);
    setNotifications(notifs.data ?? []);
    setUnreadCount((notifs.data ?? []).filter((n) => !n.is_read).length);

    const { data: bal } = await supabase.rpc('get_partner_balance', { p_partner_id: partnerId });
    const balanceRow = Array.isArray(bal) ? bal[0] : bal;
    if (balanceRow) {
      setBalance({
        available: Number(balanceRow.available ?? 0),
        pending: Number(balanceRow.pending ?? 0),
        total_earned: Number(balanceRow.total_earned ?? 0),
        total_paid: Number(balanceRow.total_paid ?? 0),
      });
    }
    const { data: partnerRow } = await supabase.from('referral_partners').select('commission_hold_days').eq('id', partnerId).maybeSingle();
    if (partnerRow?.commission_hold_days) setHoldDays(partnerRow.commission_hold_days);
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate('/referral'); return; }
    (async () => {
      const { data: partnerData } = await supabase
        .from('referral_partners')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      if (!partnerData) { navigate('/referral'); return; }
      const p = partnerData as ReferralPartner;
      setPartner(p);
      setEditName(p.name);
      setEditPaypal(p.paypal_email ?? '');
      await loadData(p.id);
      setLoading(false);
    })();
  }, [user, authLoading, navigate, loadData]);

  const referralLink = partner ? `${window.location.origin}/?ref=${partner.referral_code}` : '';

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const text = `Check out WebSpider - they build amazing websites and apps! ${referralLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const shareTelegram = () => {
    const text = `Check out WebSpider - they build amazing websites and apps!`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/referral');
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partner) return;
    setSavingProfile(true);
    setProfileSaved(false);
    await supabase.from('referral_partners').update({ name: editName, paypal_email: editPaypal || null }).eq('id', partner.id);
    setPartner({ ...partner, name: editName, paypal_email: editPaypal || null });
    setSavingProfile(false);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const markNotificationRead = async (id: string) => {
    await supabase.from('referral_notifications').update({ is_read: true }).eq('id', id);
    setNotifications(notifications.map((n) => n.id === id ? { ...n, is_read: true } : n));
    setUnreadCount(notifications.filter((n) => n.id !== id && !n.is_read).length);
  };

  const markAllRead = async () => {
    if (!partner) return;
    await supabase.from('referral_notifications').update({ is_read: true }).eq('partner_id', partner.id).eq('is_read', false);
    setNotifications(notifications.map((n) => ({ ...n, is_read: true })));
    setUnreadCount(0);
  };

  const requestPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partner) return;
    setPayoutError('');
    const amount = Number(payoutAmount);
    if (amount < partner.min_payout_amount) {
      setPayoutError(`Minimum payout amount is ${partner.min_payout_amount}.`);
      return;
    }
    if (hasPendingRequest) {
      setPayoutError('You already have a payout request being processed. Please wait for it to be completed.');
      return;
    }
    if (amount > balance.available) {
      setPayoutError(`You can only request up to ${balance.available.toLocaleString()}.`);
      return;
    }
    setRequestingPayout(true);
    const { error } = await supabase.rpc('request_payout', {
      p_amount: amount,
      p_payment_method: payoutMethod,
    });
    if (error) {
      const msg = error.message || '';
      if (msg.includes('Minimum payout')) {
        setPayoutError(`Minimum payout amount is ${partner.min_payout_amount}.`);
      } else if (msg.includes('already have')) {
        setPayoutError('You already have a payout request being processed. Please wait for it to be completed.');
      } else if (msg.includes('only request up to')) {
        setPayoutError(`You can only request up to ${balance.available.toLocaleString()}.`);
      } else if (msg.includes('not active')) {
        setPayoutError('Your account is not active. Please contact support.');
      } else {
        setPayoutError('Failed to submit request. Please try again.');
      }
      setRequestingPayout(false);
      return;
    }
    await loadData(partner.id);
    setRequestingPayout(false);
    setShowPayoutModal(false);
    setPayoutAmount('');
    setPayoutMethod('paypal');
  };

  const stats = {
    clicks: clicks.length,
    leads: referrals.filter((r) => r.status === 'lead').length,
    conversions: referrals.filter((r) => ['converted', 'client_paid', 'commission_approved', 'payout_requested', 'paid'].includes(r.status)).length,
    conversionRate: clicks.length > 0 ? ((referrals.filter((r) => r.status !== 'click' && r.status !== 'lead').length / clicks.length) * 100).toFixed(1) : '0',
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: typeof Users; badge?: number }[] = [
    { key: 'overview', label: 'Overview', icon: TrendingUp },
    { key: 'referrals', label: 'Referrals', icon: Users },
    { key: 'payouts', label: 'Payouts', icon: Wallet },
    { key: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
  ];

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-md border-b border-red-600/20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <span className="font-display text-lg text-white">WEB<span className="text-red-500">SPIDER</span></span>
            <span className="text-gray-500 text-sm ml-2">Partner Portal</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {unreadCount > 0 && (
            <button onClick={() => setActiveTab('notifications')} className="relative p-2 text-gray-400 hover:text-red-500 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center font-bold">{unreadCount}</span>
            </button>
          )}
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
            <span className="text-sm font-bold text-white">{user?.email?.charAt(0).toUpperCase() ?? 'P'}</span>
          </div>
          <button onClick={handleSignOut} className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div>
          <h1 className="font-display text-3xl text-white mb-2">Welcome back, <span className="text-red-500">{partner?.name}</span></h1>
          <p className="text-gray-400">Share your link, track referrals, and watch your earnings grow.</p>
        </div>

        {/* Referral Link Card */}
        <div className="card-gradient rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
              <LinkIcon className="w-5 h-5 text-red-500" />
            </div>
            <h2 className="font-display text-lg text-white">Your Referral Link</h2>
          </div>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-gray-300 text-sm font-mono break-all">{referralLink}</div>
            <div className="flex gap-2">
              <button onClick={copyLink} className="btn-primary px-4 py-3 rounded-lg flex items-center justify-center gap-2 whitespace-nowrap">
                {copied ? <><Check className="w-5 h-5" /> Copied!</> : <><Copy className="w-5 h-5" /> Copy</>}
              </button>
              <button onClick={shareWhatsApp} className="px-4 py-3 rounded-lg bg-green-600/10 border border-green-600/20 text-green-500 hover:bg-green-600/20 transition-colors" title="Share on WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </button>
              <button onClick={shareTelegram} className="px-4 py-3 rounded-lg bg-blue-600/10 border border-blue-600/20 text-blue-500 hover:bg-blue-600/20 transition-colors" title="Share on Telegram">
                <Send className="w-5 h-5" />
              </button>
              <button onClick={() => setShowQR(true)} className="px-4 py-3 rounded-lg bg-red-600/10 border border-red-600/20 text-red-500 hover:bg-red-600/20 transition-colors" title="Show QR Code">
                <QrCode className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <Gift className="w-4 h-4 text-red-500" />
            Code: <span className="text-red-500 font-mono font-bold">{partner?.referral_code}</span>
            <span className="text-gray-600">·</span>
            Commission: <span className="text-green-500 font-bold">{partner?.commission_rate}%</span>
            <span className="text-gray-600">·</span>
            Min payout: <span className="text-yellow-500 font-bold">${partner?.min_payout_amount}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            { label: 'Clicks', value: stats.clicks, icon: MousePointer, color: 'text-red-500' },
            { label: 'Leads', value: stats.leads, icon: Users, color: 'text-yellow-500' },
            { label: 'Conversions', value: stats.conversions, icon: Target, color: 'text-green-500' },
            { label: 'Conv. Rate', value: `${stats.conversionRate}%`, icon: TrendingUp, color: 'text-blue-500' },
            { label: 'Available', value: `${balance.available.toLocaleString()}`, icon: DollarSign, color: 'text-green-500' },
            { label: 'On Hold', value: `${balance.pending.toLocaleString()}`, icon: Clock, color: 'text-yellow-500' },
            { label: 'Total Earned', value: `${balance.total_earned.toLocaleString()}`, icon: Wallet, color: 'text-green-500' },
          ].map((stat, i) => (
            <div key={i} className="card-gradient rounded-xl p-5">
              <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
              <div className="font-display text-2xl text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === tab.key
                  ? 'bg-red-600 text-white'
                  : 'card-gradient text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.badge ? <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center font-bold">{tab.badge}</span> : null}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="card-gradient rounded-2xl p-6">
                <h2 className="font-display text-lg text-white mb-6">Recent Referrals</h2>
                {referrals.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
                    <p className="text-gray-400">No referrals yet. Share your link to start earning!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {referrals.slice(0, 5).map((ref) => (
                      <div key={ref.id} className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800 cursor-pointer hover:border-red-600/30 transition-colors" onClick={() => setShowReferralDetail(ref)}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                            <span className="text-sm font-bold text-red-500">{ref.referred_name.charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <div className="text-white text-sm font-medium">{ref.referred_name}</div>
                            <div className="text-gray-500 text-xs">{ref.referred_email}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {Number(ref.commission_amount) > 0 && <span className="text-green-500 text-sm font-medium">${Number(ref.commission_amount).toLocaleString()}</span>}
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[ref.status] ?? statusColors.lead}`}>{ref.status.replace(/_/g, ' ')}</span>
                        </div>
                      </div>
                    ))}
                    {referrals.length > 5 && (
                      <button onClick={() => setActiveTab('referrals')} className="text-sm text-red-500 hover:text-red-400 flex items-center gap-1 transition-colors">
                        View all referrals <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="card-gradient rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-600/10 border border-green-600/20 flex items-center justify-center">
                      <Wallet className="w-5 h-5 text-green-500" />
                    </div>
                    <h2 className="font-display text-lg text-white">Payout Requests</h2>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <button
                      onClick={() => setShowPayoutModal(true)}
                      disabled={!canRequestPayout || hasPendingRequest}
                      className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Wallet className="w-4 h-4" /> Request Payout
                    </button>
                    {!canRequestPayout && (
                      <span className="text-xs text-gray-500">Requires ${minPayout} minimum balance</span>
                    )}
                    {hasPendingRequest && canRequestPayout && (
                      <span className="text-xs text-yellow-500">A request is already in progress</span>
                    )}
                  </div>
                </div>
                {payoutRequests.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Wallet className="w-10 h-10 text-gray-600 mb-3" />
                    <p className="text-gray-400">No payout requests yet.</p>
                    <p className="text-gray-500 text-xs mt-1">Available balance: ${balance.available.toLocaleString()} · Min payout: ${minPayout}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {payoutRequests.slice(0, 5).map((req) => (
                      <div key={req.id} className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-600/10 border border-green-600/20 flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-green-500" />
                          </div>
                          <div>
                            <div className="text-white text-sm font-medium">${Number(req.amount).toLocaleString()}</div>
                            <div className="text-gray-500 text-xs capitalize">via {req.payment_method} · {new Date(req.requested_at).toLocaleDateString()}</div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${payoutRequestColors[req.status] ?? payoutRequestColors.pending}`}>{req.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="card-gradient rounded-2xl p-6">
              <h2 className="font-display text-lg text-white mb-6">Profile Settings</h2>
              <form onSubmit={saveProfile} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:border-red-600 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email (read-only)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="email" value={partner?.email ?? ''} disabled className="w-full bg-black/30 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-gray-500 text-sm cursor-not-allowed" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">PayPal Email (for payouts)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="email" value={editPaypal} onChange={(e) => setEditPaypal(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:border-red-600 focus:outline-none" placeholder="paypal@example.com" />
                  </div>
                  <p className="text-xs text-gray-600 mt-1.5">The admin uses this to send your earnings.</p>
                </div>
                {profileSaved && <div className="flex items-center gap-2 text-green-500 text-sm"><Check className="w-4 h-4" /> Profile saved!</div>}
                <button type="submit" disabled={savingProfile} className="btn-primary w-full py-2.5 rounded-lg text-sm disabled:opacity-50">{savingProfile ? 'Saving...' : 'Save Profile'}</button>
              </form>
              <div className="mt-6 pt-6 border-t border-gray-800">
                <Link to="/" className="text-sm text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2"><LinkIcon className="w-4 h-4" /> View Website</Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'referrals' && (
          <div className="card-gradient rounded-2xl p-6">
            <h2 className="font-display text-lg text-white mb-6">All Referrals</h2>
            {referrals.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
                <p className="text-gray-400">No referrals yet. Share your link to start earning!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {referrals.map((ref) => (
                  <div key={ref.id} className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800 cursor-pointer hover:border-red-600/30 transition-colors" onClick={() => setShowReferralDetail(ref)}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                        <span className="text-sm font-bold text-red-500">{ref.referred_name.charAt(0).toUpperCase()}</span>
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium">{ref.referred_name}</div>
                        <div className="text-gray-500 text-xs">{ref.referred_email}</div>
                        {ref.service_type && <div className="text-gray-600 text-xs mt-0.5">{ref.service_type}</div>}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {Number(ref.commission_amount) > 0 && <span className="text-green-500 text-sm font-medium">${Number(ref.commission_amount).toLocaleString()}</span>}
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[ref.status] ?? statusColors.lead}`}>{ref.status.replace(/_/g, ' ')}</span>
                      <span className="text-gray-500 text-xs hidden md:block">{new Date(ref.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'payouts' && (
          <div className="space-y-6">
            <div className="card-gradient rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-lg text-white">Payout Requests</h2>
                <div className="flex flex-col items-end gap-1">
                  <button
                    onClick={() => setShowPayoutModal(true)}
                    disabled={!canRequestPayout || hasPendingRequest}
                    className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Wallet className="w-4 h-4" /> Request Payout
                  </button>
                  {!canRequestPayout && (
                    <span className="text-xs text-gray-500">Requires ${minPayout} minimum balance</span>
                  )}
                  {hasPendingRequest && canRequestPayout && (
                    <span className="text-xs text-yellow-500">A request is already in progress</span>
                  )}
                </div>
              </div>
              {payoutRequests.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Wallet className="w-10 h-10 text-gray-600 mb-3" />
                  <p className="text-gray-400">No payout requests yet.</p>
                  <p className="text-gray-500 text-xs mt-1">Available: ${balance.available.toLocaleString()} · Min: ${minPayout}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {payoutRequests.map((req) => (
                    <div key={req.id} className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-600/10 border border-green-600/20 flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-green-500" />
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">${Number(req.amount).toLocaleString()}</div>
                          <div className="text-gray-500 text-xs capitalize">via {req.payment_method} · {new Date(req.requested_at).toLocaleDateString()}</div>
                          {req.admin_notes && <div className="text-gray-600 text-xs mt-0.5">Admin: {req.admin_notes}</div>}
                          {req.transaction_ref && <div className="text-gray-600 text-xs">Ref: {req.transaction_ref}</div>}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${payoutRequestColors[req.status] ?? payoutRequestColors.pending}`}>{req.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="card-gradient rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-600/10 border border-green-600/20 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-green-500" />
                </div>
                <h2 className="font-display text-lg text-white">Payment History</h2>
              </div>
              {payouts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Wallet className="w-10 h-10 text-gray-600 mb-3" />
                  <p className="text-gray-400">No payments received yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {payouts.map((po) => (
                    <div key={po.id} className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-600/10 border border-green-600/20 flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-green-500" />
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">${Number(po.amount).toLocaleString()}</div>
                          <div className="text-gray-500 text-xs capitalize">via {po.payment_method}{po.transaction_ref && <span className="text-gray-600"> · Ref: {po.transaction_ref}</span>}</div>
                        </div>
                      </div>
                      <span className="text-gray-500 text-xs">{new Date(po.created_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="card-gradient rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-lg text-white">Notifications</h2>
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="text-sm text-gray-400 hover:text-red-500 transition-colors">Mark all as read</button>
              )}
            </div>
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Bell className="w-10 h-10 text-gray-600 mb-3" />
                <p className="text-gray-400">No notifications yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div key={n.id} className={`flex items-start gap-3 p-4 rounded-lg border ${n.is_read ? 'bg-black/20 border-gray-800' : 'bg-red-600/5 border-red-600/20'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${n.is_read ? 'bg-gray-800' : 'bg-red-600/10 border border-red-600/20'}`}>
                      <Bell className={`w-5 h-5 ${n.is_read ? 'text-gray-500' : 'text-red-500'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{n.title}</div>
                      <div className="text-gray-400 text-xs mt-0.5">{n.message}</div>
                      <div className="text-gray-600 text-xs mt-1">{new Date(n.created_at).toLocaleString()}</div>
                    </div>
                    {!n.is_read && <button onClick={() => markNotificationRead(n.id)} className="text-xs text-gray-500 hover:text-red-500 transition-colors">Mark read</button>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setShowQR(false)}>
          <div className="card-gradient rounded-2xl p-8 max-w-sm w-full text-center" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">QR Code</h2>
              <button onClick={() => setShowQR(false)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="bg-white rounded-xl p-4 inline-block mb-4">
              <img src={generateQRCodeUrl(referralLink, 240)} alt="QR Code" width={240} height={240} />
            </div>
            <p className="text-gray-400 text-sm">Scan to open your referral link</p>
          </div>
        </div>
      )}

      {/* Payout Request Modal */}
      {showPayoutModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setShowPayoutModal(false)}>
          <div className="card-gradient rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-600/10 border border-green-600/20 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-green-500" />
                </div>
                <h2 className="font-display text-xl text-white">Request Payout</h2>
              </div>
              <button onClick={() => setShowPayoutModal(false)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="mb-5 p-4 rounded-lg bg-black/30 border border-gray-800 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Available Balance</span>
                <span className="text-green-500 font-bold">${balance.available.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">On Hold (pending {holdDays}d)</span>
                <span className="text-yellow-500 font-bold">${balance.pending.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Minimum Payout</span>
                <span className="text-yellow-500 font-bold">${minPayout}</span>
              </div>
              {balance.pending > 0 && (
                <div className="flex items-start gap-2 text-xs text-gray-500 pt-2 border-t border-gray-800">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>Commissions become available for withdrawal {holdDays} days after the admin approves them. On-hold amounts will move to your available balance automatically.</span>
                </div>
              )}
            </div>
            {payoutError && (
              <div className="flex items-center gap-2 text-red-500 text-sm mb-4 p-3 rounded-lg bg-red-600/10 border border-red-600/20">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {payoutError}
              </div>
            )}
            <form onSubmit={requestPayout} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Amount ($) *</label>
                <input type="number" required min={partner?.min_payout_amount ?? 50} step="0.01" value={payoutAmount} onChange={(e) => setPayoutAmount(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Payment Method</label>
                <select value={payoutMethod} onChange={(e) => setPayoutMethod(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">
                  <option value="paypal">PayPal</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <button type="submit" disabled={requestingPayout} className="btn-primary w-full py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50">
                {requestingPayout ? <span className="flex items-center gap-2"><span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</span> : <span className="flex items-center gap-2"><Wallet className="w-5 h-5" /> Submit Request</span>}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Referral Detail Modal */}
      {showReferralDetail && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6" onClick={() => setShowReferralDetail(null)}>
          <div className="card-gradient rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl text-white">Referral Details</h2>
              <button onClick={() => setShowReferralDetail(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-black/30 border border-gray-800">
                <div className="w-12 h-12 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-red-500">{showReferralDetail.referred_name.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <div className="text-white font-medium">{showReferralDetail.referred_name}</div>
                  <div className="text-gray-500 text-sm">{showReferralDetail.referred_email}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Service</div>
                  <div className="text-white text-sm">{showReferralDetail.service_type ?? '-'}</div>
                </div>
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Project Value</div>
                  <div className="text-white text-sm">${Number(showReferralDetail.project_value).toLocaleString()}</div>
                </div>
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Commission</div>
                  <div className="text-green-500 text-sm font-medium">${Number(showReferralDetail.commission_amount).toLocaleString()}</div>
                </div>
                <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                  <div className="text-xs text-gray-500 mb-1">Status</div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[showReferralDetail.status] ?? statusColors.lead}`}>{showReferralDetail.status.replace(/_/g, ' ')}</span>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Created', date: showReferralDetail.created_at },
                  { label: 'Qualified', date: showReferralDetail.qualified_at },
                  { label: 'Converted', date: showReferralDetail.converted_at },
                  { label: 'Client Paid', date: showReferralDetail.client_paid_at },
                  { label: 'Commission Approved', date: showReferralDetail.commission_approved_at },
                  { label: 'Payout Requested', date: showReferralDetail.payout_requested_at },
                  { label: 'Paid', date: showReferralDetail.paid_at },
                ].filter((d) => d.date).map((d, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-gray-400">{d.label}</span>
                    <span className="text-gray-500 ml-auto">{new Date(d.date!).toLocaleString()}</span>
                  </div>
                ))}
                {showReferralDetail.status === 'commission_approved' && showReferralDetail.commission_approved_at && (() => {
                  const unlockDate = new Date(showReferralDetail.commission_approved_at);
                  unlockDate.setDate(unlockDate.getDate() + holdDays);
                  const isUnlocked = new Date() >= unlockDate;
                  return (
                    <div className={`flex items-center gap-3 text-sm p-3 rounded-lg ${isUnlocked ? 'bg-green-600/10 border border-green-600/20' : 'bg-yellow-600/10 border border-yellow-600/20'}`}>
                      <Clock className={`w-4 h-4 ${isUnlocked ? 'text-green-500' : 'text-yellow-500'}`} />
                      <span className={isUnlocked ? 'text-green-400' : 'text-yellow-400'}>
                        {isUnlocked ? 'Available for withdrawal' : `Available on ${unlockDate.toLocaleDateString()}`}
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
