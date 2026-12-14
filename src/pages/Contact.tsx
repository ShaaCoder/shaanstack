
import { useState } from 'react';
import type { FormEvent } from 'react';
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

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service_type: 'Website Development',
  message: '',
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [searchParams] = useSearchParams();

  const refCode =
    searchParams.get('ref') || getReferralCookie() || '';

  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState<FormStatus>('idle');

  const [errorMsg, setErrorMsg] = useState('');

  // Update form fields
  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  // Submit contact enquiry
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'submitting') return;

    // Basic validation
    if (!form.name.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!form.email.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const { data, error } = await supabase.rpc(
        'submit_contact_enquiry',
        {
          p_name: form.name.trim(),
          p_email: form.email.trim().toLowerCase(),
          p_phone: form.phone.trim() || null,
          p_company: form.company.trim() || null,
          p_service_type: form.service_type,
          p_message: form.message.trim() || null,
          p_referral_code: refCode || null,
        }
      );

      if (error) {
        console.error('Supabase contact submission error:', error);
        throw error;
      }

      if (!data) {
        throw new Error('Enquiry was not saved.');
      }

      // Successfully submitted
      setStatus('success');
      setForm(initialForm);

    } catch (error) {
      console.error('Contact form submission failed:', error);

      setStatus('error');

      setErrorMsg(
        'Unable to submit your enquiry right now. Please try again or contact us directly.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24">

      {/* HERO SECTION */}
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

          {refCode && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/30">
              <Gift className="w-4 h-4 text-red-500" />

              <span className="text-sm text-red-400">
                Referral link applied successfully
              </span>
            </div>
          )}

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT CONTACT INFORMATION */}
            <div className="space-y-6">

              {/* EMAIL */}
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

              {/* PHONE */}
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

              {/* ADDRESS */}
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

              {/* BUSINESS HOURS */}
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

            {/* RIGHT CONTACT FORM */}
            <div className="lg:col-span-2">

              <div className="card-gradient rounded-2xl p-8">

                {status === 'success' ? (

                  /* SUCCESS SCREEN */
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
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setErrorMsg('');
                      }}
                      className="btn-outline px-6 py-3 rounded-lg"
                    >
                      Send Another Enquiry
                    </button>

                  </div>

                ) : (

                  /* CONTACT FORM */
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >

                    {/* NAME AND EMAIL */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Full Name *
                        </label>

                        <input
                          type="text"
                          required
                          maxLength={100}
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) =>
                            updateField('name', e.target.value)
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
                          maxLength={254}
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) =>
                            updateField('email', e.target.value)
                          }
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="you@example.com"
                        />
                      </div>

                    </div>

                    {/* PHONE AND COMPANY */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          maxLength={20}
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) =>
                            updateField('phone', e.target.value)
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
                          maxLength={150}
                          autoComplete="organization"
                          value={form.company}
                          onChange={(e) =>
                            updateField('company', e.target.value)
                          }
                          className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                          placeholder="Business or company name"
                        />
                      </div>

                    </div>

                    {/* SERVICE REQUIRED */}
                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Service Required *
                      </label>

                      <select
                        required
                        value={form.service_type}
                        onChange={(e) =>
                          updateField('service_type', e.target.value)
                        }
                        className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                      >
                        {serviceOptions.map((service) => (
                          <option
                            key={service}
                            value={service}
                          >
                            {service}
                          </option>
                        ))}
                      </select>

                    </div>

                    {/* PROJECT DETAILS */}
                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Project Details
                      </label>

                      <textarea
                        rows={6}
                        maxLength={5000}
                        value={form.message}
                        onChange={(e) =>
                          updateField('message', e.target.value)
                        }
                        className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project, requirements, expected features, budget or timeline..."
                      />

                      <p className="text-xs text-gray-500 text-right mt-1">
                        {form.message.length}/5000
                      </p>

                    </div>

                    {/* ERROR MESSAGE */}
                    {status === 'error' && (

                      <div
                        role="alert"
                        className="flex items-center gap-2 text-red-500 text-sm bg-red-600/10 border border-red-600/20 rounded-lg px-4 py-3"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />

                        {errorMsg}
                      </div>

                    )}

                    {/* SUBMIT BUTTON */}
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full py-4 rounded-lg flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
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

                    {/* PRIVACY TEXT */}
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
