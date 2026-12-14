import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Gift,
  Clock,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { getReferralCookie } from '@/lib/referral';

const serviceOptions = [
  'Website Development',
  'Web Application Development',
  'Custom Software Development',
  'AI Tools & Solutions',
  'E-Commerce Development',
  'SEO & Analytics',
  'Cloud & DevOps',
  'Website Maintenance & Support',
  'Other',
];

const serviceValues: Record<string, string> = {
  'Website Development': 'webDevelopment',
  'Web Application Development': 'webApplication',
  'Custom Software Development': 'Custom Development',
  'AI Tools & Solutions': 'AI Tools',
  'E-Commerce Development': 'E-Commerce',
  'SEO & Analytics': 'SEO & Analytics',
  'Cloud & DevOps': 'Cloud & DevOps',
  'Website Maintenance & Support': 'Maintenance & Support',
  Other: 'Other',
};

export default function Contact() {
  const [searchParams] = useSearchParams();

  const refCode = searchParams.get('ref') ?? getReferralCookie() ?? '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service_type: 'webDevelopment',
    message: '',
  });

  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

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

      if (data) {
        setReferralPartnerName(data.name);
      }
    })();
  }, [refCode]);

  
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (status === 'submitting') return;

  setStatus('submitting');
  setErrorMsg('');

  try {
    const { data, error } = await supabase.rpc(
      'submit_contact_enquiry',
      {
        p_name: form.name.trim(),
        p_email: form.email.trim(),
        p_phone: form.phone.trim() || null,
        p_company: form.company.trim() || null,
        p_service_type: form.service_type,
        p_message: form.message.trim() || null,
        p_referral_code: refCode || null,
      }
    );

    if (error) {
      console.error('Contact submission error:', error);
      throw error;
    }

    if (!data) {
      throw new Error('Enquiry could not be saved.');
    }

    // Success
    setStatus('success');

    setForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      service_type: 'webDevelopment',
      message: '',
    });

  } catch (error) {
    console.error('Contact form failed:', error);

    setStatus('error');

    setErrorMsg(
      'Unable to submit your enquiry right now. Please try again or contact us directly.'
    );
  }
};

    /*
     * Referral attribution
     */
    if (refCode) {
      const { data: partner } = await supabase
        .from('referral_partners')
        .select('id')
        .eq('referral_code', refCode)
        .maybeSingle();

      if (partner) {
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

        if (clickId) {
          await supabase
            .from('referral_clicks')
            .update({ converted: true })
            .eq('id', clickId);
        }

        await supabase.from('referral_notifications').insert({
          partner_id: partner.id,
          type: 'new_referral',
          title: 'New Referral!',
          message: `${form.name} just submitted a project enquiry through your referral link.`,
        });
      }
    }

    setStatus('success');

    setForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      service_type: 'webDevelopment',
      message: '',
    });
  };

  return (
    <div className="min-h-screen bg-black pt-24">

      {/* Hero */}
      <section className="py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">
            Get In Touch
          </p>

          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Let's Build Something{' '}
            <span className="text-red-500 text-glow-red">
              Great
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a website, web application, e-commerce platform, or
            custom software project in mind? Tell us what you need and
            we'll get back to you to discuss your project.
          </p>

          {referralPartnerName && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/30">
              <Gift className="w-4 h-4 text-red-500" />

              <span className="text-sm text-red-400">
                Referred by {referralPartnerName}
              </span>
            </div>
          )}

        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Contact Information */}
            <div className="space-y-6">

              {/* Email */}
              <div className="card-gradient rounded-2xl p-6">

                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-red-500" />
                </div>

                <h3 className="font-display text-lg text-white mb-2">
                  Email Us
                </h3>

                <a
                  href="mailto:newstack8810@gmail.com"
                  className="text-gray-400 text-sm hover:text-red-500 transition-colors"
                >
                  newstack8810@gmail.com
                </a>

              </div>

              {/* Phone */}
              <div className="card-gradient rounded-2xl p-6">

                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>

                <h3 className="font-display text-lg text-white mb-2">
                  Call Us
                </h3>

                <a
                  href="tel:+918810524651"
                  className="text-gray-400 text-sm hover:text-red-500 transition-colors block"
                >
                  +91 88105 24651
                </a>

                <p className="text-gray-500 text-sm mt-1">
                  Monday - Saturday
                </p>

              </div>

              {/* Address */}
              <div className="card-gradient rounded-2xl p-6">

                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-red-500" />
                </div>

                <h3 className="font-display text-lg text-white mb-2">
                  Business Address
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  A-309, 2nd Floor,
                  <br />
                  Landmark Vijay Vihar Petrol Pump &
                  <br />
                  Mount Abu Junior School,
                  <br />
                  Sector-4, Rohini,
                  <br />
                  Delhi-85, India
                </p>

              </div>

              {/* Business Hours */}
              <div className="card-gradient rounded-2xl p-6">

                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-red-500" />
                </div>

                <h3 className="font-display text-lg text-white mb-2">
                  Business Hours
                </h3>

                <p className="text-gray-400 text-sm">
                  Monday - Saturday
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  10:00 AM - 7:00 PM IST
                </p>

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

                    <h3 className="font-display text-2xl text-white mb-3">
                      Enquiry Submitted!
                    </h3>

                    <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
                      Thank you for contacting Shantanu Bhora.
                      We have received your project enquiry and
                      will get back to you as soon as possible.
                    </p>

                    <button
                      onClick={() => setStatus('idle')}
                      className="btn-outline px-6 py-3 rounded-lg"
                    >
                      Send Another Enquiry
                    </button>

                  </div>
                ) : (

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Full Name *
                        </label>

                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              name: e.target.value,
                            })
                          }
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="Your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Email Address *
                        </label>

                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              email: e.target.value,
                            })
                          }
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="you@example.com"
                        />
                      </div>

                    </div>

                    {/* Phone + Company */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              phone: e.target.value,
                            })
                          }
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Company / Business
                        </label>

                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              company: e.target.value,
                            })
                          }
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="Business or company name"
                        />
                      </div>

                    </div>

                    {/* Service */}
                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Service Required *
                      </label>

                      <select
                        required
                        value={form.service_type}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            service_type: e.target.value,
                          })
                        }
                        className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                      >
                        {serviceOptions.map((service) => (
                          <option
                            key={service}
                            value={serviceValues[service]}
                          >
                            {service}
                          </option>
                        ))}
                      </select>

                    </div>

                    {/* Message */}
                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Project Details
                      </label>

                      <textarea
                        rows={6}
                        value={form.message}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            message: e.target.value,
                          })
                        }
                        className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project, requirements, expected features, budget or timeline..."
                      />

                    </div>

                    {/* Error */}
                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-500 text-sm bg-red-600/10 border border-red-600/20 rounded-lg px-4 py-3">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {errorMsg}
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full py-4 rounded-lg flex items-center justify-center gap-2 text-lg disabled:opacity-50"
                    >
                      {status === 'submitting' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Project Enquiry
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-gray-500 text-center leading-relaxed">
                      By submitting this form, you agree that we may
                      contact you regarding your project enquiry.
                      Please review our Privacy Policy and Terms &
                      Conditions for more information.
                    </p>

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
