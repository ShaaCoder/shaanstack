import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Gift } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { getReferralCookie } from '@/lib/referral';

const serviceOptions = [
  'Web Development',
  'Web Application',
  'Custom Development',
  'AI Tools',
  'E-Commerce',
  'SEO & Analytics',
  'Cloud & DevOps',
  'Other',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const refCode = searchParams.get('ref') ?? getReferralCookie() ?? '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service_type: 'Web Development',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [referralPartnerName, setReferralPartnerName] = useState('');

  useEffect(() => {
    if (!refCode) return;
    (async () => {
      const { data } = await supabase
        .from('referral_partners')
        .select('name')
        .eq('referral_code', refCode)
        .maybeSingle();
      if (data) setReferralPartnerName(data.name);
    })();
  }, [refCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const { data: leadData, error } = await supabase.from('leads').insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      company: form.company || null,
      service_type: form.service_type,
      message: form.message || null,
    }).select();

    if (error || !leadData || leadData.length === 0) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
      return;
    }

    // If a referral code is present, create a referral record with click attribution
    if (refCode) {
      const { data: partner } = await supabase
        .from('referral_partners')
        .select('id')
        .eq('referral_code', refCode)
        .maybeSingle();

      if (partner) {
        // Find the most recent click for this partner that hasn't converted yet
        const { data: clickData } = await supabase
          .from('referral_clicks')
          .select('id')
          .eq('partner_id', partner.id)
          .eq('converted', false)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        const clickId = clickData?.id ?? null;

        await supabase.from('referrals').insert({
          partner_id: partner.id,
          lead_id: leadData[0].id,
          click_id: clickId,
          referred_name: form.name,
          referred_email: form.email,
          service_type: form.service_type,
          status: 'lead',
        });

        // Mark click as converted
        if (clickId) {
          await supabase.from('referral_clicks').update({ converted: true }).eq('id', clickId);
        }

        // Create notification for partner
        await supabase.from('referral_notifications').insert({
          partner_id: partner.id,
          type: 'new_referral',
          title: 'New Referral!',
          message: `${form.name} just submitted a contact form via your referral link.`,
        });
      }
    }

    setStatus('success');
    setForm({ name: '', email: '', phone: '', company: '', service_type: 'Web Development', message: '' });
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Header */}
      <section className="py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">Get In Touch</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Let's Start A <span className="text-red-500 text-glow-red">Conversation</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tell us about your project and we'll get back to you within 48 hours.
          </p>
          {referralPartnerName && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/30">
              <Gift className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-400">Referred by {referralPartnerName}</span>
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="card-gradient rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">Email Us</h3>
                <p className="text-gray-400 text-sm">hello@webspider.agency</p>
                <p className="text-gray-400 text-sm">support@webspider.agency</p>
              </div>

              <div className="card-gradient rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">Call Us</h3>
                <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
                <p className="text-gray-400 text-sm">Mon - Fri, 9am - 6pm</p>
              </div>

              <div className="card-gradient rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">Visit Us</h3>
                <p className="text-gray-400 text-sm">123 Web Street</p>
                <p className="text-gray-400 text-sm">Digital City, DC 10001</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card-gradient rounded-2xl p-8">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 rounded-full bg-green-600/20 border border-green-600/40 flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="font-display text-2xl text-white mb-3">Message Sent!</h3>
                    <p className="text-gray-400 mb-8 max-w-md">
                      Thanks for reaching out. We'll get back to you within 48 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="btn-outline px-6 py-3 rounded-lg"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Name *</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Company</label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="Your Company"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Service Needed *</label>
                      <select
                        required
                        value={form.service_type}
                        onChange={(e) => setForm({ ...form, service_type: e.target.value })}
                        className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Message</label>
                      <textarea
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full py-4 rounded-lg flex items-center justify-center gap-2 text-lg disabled:opacity-50"
                    >
                      {status === 'submitting' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
