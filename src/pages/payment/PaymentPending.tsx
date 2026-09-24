import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Clock, Shield, Loader2, RefreshCw, LayoutDashboard, Mail,
  CreditCard, FileText, GraduationCap, DollarSign, AlertTriangle,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type PendingStatus =
  | 'loading'
  | 'pending'
  | 'paid'
  | 'failed'
  | 'error'
  | 'no_info';

export default function PaymentPending() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const txnId = searchParams.get('txn_id')
    ?? searchParams.get('transaction_id')
    ?? searchParams.get('order_id')
    ?? '';
  const courseParam = searchParams.get('course') ?? '';
  const amountParam = searchParams.get('amount') ?? '';
  const currencyParam = searchParams.get('currency') ?? 'INR';
  const orderParam = searchParams.get('order_id') ?? searchParams.get('order') ?? '';

  const [lookupStatus, setLookupStatus] = useState<PendingStatus>('loading');
  const [statusText, setStatusText] = useState(
    'Checking the latest payment status on our server…',
  );

  const [displayTxn, setDisplayTxn] = useState<string>(txnId || '—');
  const [displayOrder, setDisplayOrder] = useState<string>(orderParam || '—');
  const [displayCourse, setDisplayCourse] = useState<string>(courseParam || '—');
  const [displayAmount, setDisplayAmount] = useState<number | null>(
    amountParam ? Number(amountParam) : null,
  );
  const [displayCurrency, setDisplayCurrency] = useState<string>(currencyParam);
  const [isChecking, setIsChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  // ============================================================
  // SECURITY: Just like the success page — this page only READS
  // the payment status from Supabase. It never marks anything
  // paid or changes any enrollment state. All mutations must
  // happen on the server via webhook / trusted RPC only.
  // ============================================================
  const doCheck = async () => {
    const lookup = txnId || orderParam;
    if (!lookup) {
      setLookupStatus('no_info');
      setStatusText(
        'No transaction ID or order ID was provided. We cannot check the'
        + ' payment status without a reference. Please visit My Courses in'
        + ' your dashboard or contact support.',
      );
      return;
    }

    setIsChecking(true);

    try {
      // Try course_enrollments first
      const { data: enrollmentData } = await supabase
        .from('course_enrollments')
        .select(
          'id, course_id, order_id, transaction_id, amount, currency,'
          + ' payment_status, enrollment_status, created_at',
        )
        .or(`transaction_id.eq.${lookup},order_id.eq.${lookup}`)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      // Fallback to student_payments if enrollments has nothing
      let paymentsData: any = null;
      if (!enrollmentData) {
        const res = await supabase
          .from('student_payments')
          .select(
            'id, order_id, transaction_id, course_id, amount, currency,'
            + ' status, created_at',
          )
          .or(`transaction_id.eq.${lookup},order_id.eq.${lookup}`)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();
        paymentsData = res.data;
      }

      const record = enrollmentData ?? paymentsData;

      if (record) {
        setDisplayCourse(record.course_id ?? record.course ?? courseParam ?? '—');
        setDisplayTxn(record.transaction_id ?? txnId ?? '—');
        setDisplayOrder(record.order_id ?? orderParam ?? '—');
        setDisplayCurrency(record.currency ?? currencyParam);
        setDisplayAmount(
          typeof record.amount === 'number' ? record.amount : (amountParam ? Number(amountParam) : null),
        );

        const pmtStatus = (record.payment_status ?? record.status ?? '').toString().toLowerCase();

        if (pmtStatus === 'paid' || pmtStatus === 'success' || pmtStatus === 'captured') {
          setLookupStatus('paid');
          setStatusText(
            'Your payment has been verified on the server. Redirecting to the'
            + ' payment success page…',
          );
          // Redirect to success page so the user sees the full success UI
          const qs = new URLSearchParams({
            txn_id: record.transaction_id ?? txnId ?? '',
            order_id: record.order_id ?? orderParam ?? '',
            course: record.course_id ?? courseParam ?? '',
            amount:
              typeof record.amount === 'number' ? record.amount.toString() : (amountParam ?? ''),
            currency: record.currency ?? currencyParam,
          }).toString();
          setTimeout(() => navigate(`/payment/success?${qs}`, { replace: true }), 1500);
          return;
        }

        if (pmtStatus === 'failed' || pmtStatus === 'declined' || pmtStatus === 'cancelled') {
          setLookupStatus('failed');
          setStatusText(
            'Our server confirmed that this payment was not completed successfully.'
            + ' Redirecting to the payment failure page…',
          );
          const qs = new URLSearchParams({
            txn_id: record.transaction_id ?? txnId ?? '',
            order_id: record.order_id ?? orderParam ?? '',
            course: record.course_id ?? courseParam ?? '',
            amount:
              typeof record.amount === 'number' ? record.amount.toString() : (amountParam ?? ''),
            currency: record.currency ?? currencyParam,
          }).toString();
          setTimeout(() => navigate(`/payment/failure?${qs}`, { replace: true }), 1500);
          return;
        }

        // Otherwise, it's still pending/processing on the server
        setLookupStatus('pending');
        setStatusText(
          'The payment is still being processed on our server. This usually'
          + ' completes within a few minutes. Please check again shortly.',
        );
      } else {
        // No record yet on the server for this transaction
        setLookupStatus('pending');
        setStatusText(
          'Payment verification is in progress. No server record was found for'
          + ' this reference yet — the webhook confirmation may still be on its way.'
          + ' This is normal and usually resolves within a few minutes.',
        );
      }
    } catch (err: any) {
      setLookupStatus('error');
      setStatusText(
        `Status lookup failed: ${err?.message ?? 'unknown error'}. You can still'
        + ' view your dashboard or contact our team.`,
      );
    } finally {
      setIsChecking(false);
      setLastChecked(new Date());
    }
  };

  useEffect(() => {
    doCheck();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatAmount = () => {
    if (displayAmount == null) return '—';
    const n = displayAmount;
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: displayCurrency || 'USD',
        minimumFractionDigits: 2,
      }).format(n);
    } catch {
      return `${displayCurrency || ''} ${n.toFixed(2)}`;
    }
  };

  const statusBadge = () => {
    switch (lookupStatus) {
      case 'paid':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-500/10 border border-green-500/30 text-green-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Confirmed — Redirecting
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Failed — Redirecting
          </span>
        );
      case 'no_info':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-500/10 border border-gray-500/30 text-gray-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            No Reference
          </span>
        );
      case 'error':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            Lookup Error
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-yellow-500/10 border border-yellow-500/30 text-yellow-400">
            {isChecking
              ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
              : <Clock className="w-3.5 h-3.5" />}
            {isChecking ? 'Checking Status…' : 'Verification in Progress'}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      <section className="py-16 md:py-20 spider-web-bg">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">

          {/* Pending hero */}
          <div className="text-center mb-10 animate-fade-in">
            <div className="relative inline-flex mb-6">
              <div className="absolute inset-0 bg-yellow-500/20 blur-2xl rounded-full animate-pulse" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-700/10 border border-yellow-500/40 flex items-center justify-center">
                <Clock className="w-12 h-12 text-yellow-400" strokeWidth={2} />
              </div>
            </div>
            <p className="text-yellow-400 font-semibold text-sm uppercase tracking-[0.2em] mb-3">
              Do NOT Close This Page Yet
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
              Payment <span className="text-yellow-400">Verification</span> in Progress
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Your payment is being securely verified by our server. Please wait
              — this normally takes just a few seconds to a few minutes.
            </p>
          </div>

          {/* Status card */}
          <div className="card-gradient rounded-3xl p-6 md:p-8 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h2 className="font-display text-xl text-white">Payment &amp; Enrollment Overview</h2>
              {statusBadge()}
            </div>

            <div className="flex items-start gap-3 bg-black/50 border border-red-600/10 rounded-xl p-4 mb-6">
              <Shield className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-gray-400 text-sm leading-relaxed">
                This page only <strong className="text-white">reads</strong> the status from our
                server. It will never mark a payment as paid or change your enrollment by itself.
                Once the server confirms success or failure, you will be automatically redirected
                to the appropriate page.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <CreditCard className="w-3.5 h-3.5" />
                  Transaction ID
                </div>
                <p className="text-white font-mono text-sm break-all">{displayTxn}</p>
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  Order ID
                </div>
                <p className="text-white font-mono text-sm break-all">{displayOrder}</p>
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Course
                </div>
                <p className="text-white text-sm font-medium break-words">{displayCourse}</p>
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <DollarSign className="w-3.5 h-3.5" />
                  Amount
                </div>
                <p className="text-white text-sm font-semibold">{formatAmount()}</p>
              </div>
            </div>

            <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center shrink-0">
                  {isChecking
                    ? <Loader2 className="w-4 h-4 text-yellow-400 animate-spin" />
                    : <Clock className="w-4 h-4 text-yellow-400" />}
                </div>
                <div className="flex-1">
                  <h4 className="text-yellow-400 font-semibold mb-1 text-sm">
                    Current Status
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{statusText}</p>
                  {lastChecked && (
                    <p className="text-gray-500 text-xs mt-2">
                      Last checked: {lastChecked.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <button
              type="button"
              onClick={doCheck}
              disabled={isChecking || lookupStatus === 'paid' || lookupStatus === 'failed'}
              className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
              Check Payment Status
            </button>
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              Go to Dashboard
            </Link>
            <Link
              to="/my-courses"
              className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-gray-700 text-gray-300 hover:bg-gray-900/50 hover:border-gray-600 transition-all"
            >
              <GraduationCap className="w-4 h-4" />
              My Courses
            </Link>
          </div>

          {/* What-to-know */}
          <div className="card-gradient rounded-2xl p-6 md:p-8 mb-6">
            <h3 className="font-display text-lg text-white mb-4">What you should know</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              {[
                {
                  t: 'Verification is automatic',
                  d: 'Once our server receives the final confirmation from the payment processor, the status updates itself.',
                },
                {
                  t: 'You are not enrolled yet',
                  d: 'Enrollment will be activated only after the server confirms a successful payment.',
                },
                {
                  t: 'How long should I wait?',
                  d: 'Most pending payments complete within 10 minutes. If you see no change after 1–2 hours, contact support.',
                },
              ].map((c, i) => (
                <div key={i} className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                  <div className="w-7 h-7 rounded-full bg-red-600/15 border border-red-600/30 flex items-center justify-center text-red-400 font-display text-xs mb-2">
                    {i + 1}
                  </div>
                  <h4 className="text-white text-sm font-semibold mb-1">{c.t}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{c.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact support */}
          <div className="text-center text-sm text-gray-500">
            <p className="mb-3">
              Concerned about the delay, or saw money debited without status change?
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-red-500 hover:text-red-400 underline underline-offset-2"
              >
                <Mail className="w-4 h-4" />
                Contact Support
              </Link>
              <span className="text-gray-700">|</span>
              <Link
                to="/refund-cancellation#failed-payment"
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white underline underline-offset-2"
              >
                Failed / Debited FAQ
              </Link>
              <span className="text-gray-700">|</span>
              <Link
                to="/terms-and-conditions"
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white underline underline-offset-2"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
