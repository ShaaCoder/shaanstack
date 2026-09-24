import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2, CreditCard, GraduationCap, DollarSign, FileText,
  LayoutDashboard, BookOpen, AlertCircle, Loader2, Shield, Clock, Mail,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type EnrollmentStatus =
  | 'loading'
  | 'verifying'
  | 'enrolled'
  | 'paid_pending_enrollment'
  | 'not_found'
  | 'error';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();

  const txnId = searchParams.get('txn_id')
    ?? searchParams.get('transaction_id')
    ?? searchParams.get('order_id')
    ?? '';

  const courseParam = searchParams.get('course') ?? '';
  const amountParam = searchParams.get('amount') ?? '';
  const currencyParam = searchParams.get('currency') ?? 'INR';
  const orderParam = searchParams.get('order_id') ?? searchParams.get('order') ?? '';

  const [status, setStatus] = useState<EnrollmentStatus>('loading');
  const [serverCourse, setServerCourse] = useState<string | null>(null);
  const [serverAmount, setServerAmount] = useState<number | null>(null);
  const [serverCurrency, setServerCurrency] = useState<string | null>(null);
  const [serverTxn, setServerTxn] = useState<string | null>(null);
  const [serverOrderId, setServerOrderId] = useState<string | null>(null);
  const [enrollmentStatusText, setEnrollmentStatusText] = useState<string>('Verifying…');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [serverFetched, setServerFetched] = useState(false);

  // =========================================================
  // SECURITY: This page does NOT mark anything as paid.
  // It ONLY reads the server-verified payment/enrollment status
  // from Supabase. All enrollment-marking and payment-verification
  // logic must happen on the server (webhook / RPC / backend).
  // =========================================================
  useEffect(() => {
    let cancelled = false;

    (async () => {
      setStatus('verifying');

      // We need at least one identifier to look up the record.
      const lookup = txnId || orderParam;

      if (!lookup) {
        if (!cancelled) {
          setStatus('not_found');
          setEnrollmentStatusText('Status unavailable');
        }
        return;
      }

      try {
        // Example lookup pattern. Adapt the table/column names to your
        // actual schema once you add the payments and enrollments tables.
        // Suggested tables:
        //   - course_enrollments (id, user_id, course_id, order_id,
        //       transaction_id, amount, currency, payment_status,
        //       enrollment_status, created_at ...)
        //   - student_payments (id, order_id, transaction_id, ...)
        //
        // This code uses `maybeSingle` so it never errors on "no rows".

        const { data: enrollmentData, error: enrollmentError } = await supabase
          .from('course_enrollments')
          .select(
            'id, course_id, order_id, transaction_id, amount, currency,'
            + ' payment_status, enrollment_status, created_at',
          )
          .or(
            `transaction_id.eq.${lookup},order_id.eq.${lookup}`,
          )
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        // If `course_enrollments` table doesn't exist yet, Supabase will
        // return an error. We fall back to just reading a payments table.
        let paymentsData: any = null;
        let paymentsError: any = null;

        if (!enrollmentData || enrollmentError) {
          const res = await supabase
            .from('student_payments')
            .select(
              'id, order_id, transaction_id, course_id, amount, currency,'
              + ' status, created_at',
            )
            .or(
              `transaction_id.eq.${lookup},order_id.eq.${lookup}`,
            )
            .order('created_at', { ascending: false })
            .limit(1)
            .maybeSingle();
          paymentsData = res.data;
          paymentsError = res.error;
        }

        if (cancelled) return;

        const record = enrollmentData ?? paymentsData;

        if (!record) {
          // Neither table has a record yet (or tables don't exist).
          // We rely on the URL params for display only, and clearly show
          // that the enrollment status is still being verified.
          setServerFetched(true);
          setStatus('verifying');
          setEnrollmentStatusText(
            'Payment confirmation pending — enrollment status will update'
            + ' once the server verifies the transaction.',
          );
          return;
        }

        // We got a server record — prefer it over anything in the URL.
        setServerFetched(true);

        const courseId = record.course_id ?? record.course ?? courseParam;
        const amount = typeof record.amount === 'number'
          ? record.amount
          : amountParam
            ? Number(amountParam)
            : null;
        const currency = record.currency ?? currencyParam;
        const orderId = record.order_id ?? orderParam;
        const transactionId = record.transaction_id ?? txnId;

        setServerCourse(courseId);
        setServerAmount(amount);
        setServerCurrency(currency);
        setServerTxn(transactionId);
        setServerOrderId(orderId);

        const pmtStatus = (record.payment_status ?? record.status ?? '').toString().toLowerCase();
        const enrStatus = (record.enrollment_status ?? '').toString().toLowerCase();

        if (pmtStatus === 'paid' || pmtStatus === 'success' || pmtStatus === 'captured') {
          if (enrStatus === 'enrolled' || enrStatus === 'active') {
            setStatus('enrolled');
            setEnrollmentStatusText('Enrollment confirmed — course access is now active.');
          } else {
            setStatus('paid_pending_enrollment');
            setEnrollmentStatusText(
              'Payment verified on the server. Enrollment is being finalized;'
              + ' your course access will be activated shortly.',
            );
          }
        } else if (pmtStatus === 'pending' || pmtStatus === 'processing' || !pmtStatus) {
          setStatus('verifying');
          setEnrollmentStatusText(
            'Payment verification is in progress on the server. Enrollment'
            + ' status will update as soon as confirmation is received.',
          );
        } else {
          setStatus('verifying');
          setEnrollmentStatusText(
            `Payment status (${pmtStatus}) is being reviewed. Contact support`
            + ' if this status does not change within 24 hours.',
          );
        }

        void enrollmentError;
        void paymentsError;
      } catch (err: any) {
        if (cancelled) return;
        setStatus('error');
        setErrorMsg(err?.message ?? 'Unable to verify payment status at this time.');
        setEnrollmentStatusText(
          'Status lookup encountered a temporary issue. Please visit My Courses'
          + ' or contact support if the problem persists.',
        );
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [txnId, orderParam]);

  // Decide what to display — prefer server-verified data over URL params.
  const displayTxn = serverTxn || txnId || '—';
  const displayCourse = serverCourse || courseParam || '—';
  const displayAmount = serverAmount != null ? serverAmount : (amountParam ? Number(amountParam) : null);
  const displayCurrency = serverCurrency || currencyParam || '';
  const displayOrder = serverOrderId || orderParam || '—';

  const formatAmount = () => {
    if (displayAmount == null) return '—';
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: displayCurrency || 'USD',
        minimumFractionDigits: 2,
      }).format(displayAmount);
    } catch {
      return `${displayCurrency || ''} ${displayAmount.toFixed(2)}`;
    }
  };

  const statusBadge = () => {
    switch (status) {
      case 'enrolled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-500/10 border border-green-500/30 text-green-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Enrolled &amp; Paid
          </span>
        );
      case 'paid_pending_enrollment':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <Clock className="w-3.5 h-3.5" />
            Paid — Enrollment Pending
          </span>
        );
      case 'verifying':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-yellow-500/10 border border-yellow-500/30 text-yellow-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Verifying on Server
          </span>
        );
      case 'error':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400">
            <AlertCircle className="w-3.5 h-3.5" />
            Lookup Error
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-500/10 border border-gray-500/30 text-gray-400">
            <FileText className="w-3.5 h-3.5" />
            Status Unavailable
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      <section className="py-16 md:py-20 spider-web-bg">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">

          {/* Success icon + heading */}
          <div className="text-center mb-10">
            <div className="relative inline-flex mb-6">
              <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-full" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-green-500/20 to-green-700/10 border border-green-500/40 flex items-center justify-center animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-green-400" strokeWidth={2.5} />
              </div>
            </div>
            <p className="text-green-400 font-semibold text-sm uppercase tracking-[0.2em] mb-3">
              Payment Received
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
              Thank You!
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              We have received your payment attempt. Your enrollment status below is loaded
              directly from our server and reflects the actual verified state.
            </p>
          </div>

          {/* Status card */}
          <div className="card-gradient rounded-3xl p-6 md:p-8 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h2 className="font-display text-xl text-white">Payment &amp; Enrollment Status</h2>
              {statusBadge()}
            </div>

            <div className="flex items-start gap-3 bg-black/50 border border-red-600/10 rounded-xl p-4 mb-6">
              <Shield className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-gray-400 text-sm leading-relaxed">
                The status shown here is <strong className="text-white">server-verified</strong>.
                This page never marks an enrollment as paid on its own. If the status below
                shows "Verifying" for longer than expected, please contact our support team.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <HashIcon />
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
                <p className="text-white text-sm font-medium">{displayCourse}</p>
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <DollarSign className="w-3.5 h-3.5" />
                  Amount Paid
                </div>
                <p className="text-white text-sm font-semibold">
                  {formatAmount()}
                  {!serverFetched && displayAmount != null && (
                    <span className="ml-1.5 text-[10px] text-gray-500 font-normal">(from checkout)</span>
                  )}
                </p>
              </div>

              <div className="sm:col-span-2 bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <CreditCard className="w-3.5 h-3.5" />
                  Enrollment Status
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">{enrollmentStatusText}</p>
                {status === 'verifying' && !serverFetched && (
                  <p className="text-yellow-400 text-xs mt-2 leading-relaxed">
                    Note: No matching server record was found using the provided
                    transaction/order ID yet. This can happen if the webhook confirmation
                    hasn't arrived yet — refresh this page after a short while, or check
                    My Courses in your dashboard.
                  </p>
                )}
                {status === 'error' && errorMsg && (
                  <p className="text-red-400 text-xs mt-2 leading-relaxed">
                    Details: {errorMsg}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <Link
              to="/dashboard"
              className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              Go to Dashboard
            </Link>
            <Link
              to="/my-courses"
              className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
            >
              <BookOpen className="w-4 h-4" />
              My Courses
            </Link>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-gray-700 text-gray-300 hover:bg-gray-900/50 hover:border-gray-600 transition-all"
            >
              <Loader2 className="w-4 h-4" />
              Refresh Status
            </button>
          </div>

          {/* Next steps */}
          <div className="card-gradient rounded-2xl p-6 md:p-8 mb-6">
            <h3 className="font-display text-lg text-white mb-4">What happens next</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  t: 'Check your email',
                  d: 'You should receive a payment acknowledgment and enrollment confirmation shortly.',
                },
                {
                  t: 'Visit My Courses',
                  d: 'If enrollment is confirmed, your course will appear under My Courses in the dashboard.',
                },
                {
                  t: 'Need help?',
                  d: 'If the status does not update after 24 hours, contact our support team.',
                },
              ].map((step, i) => (
                <div key={i} className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                  <div className="w-7 h-7 rounded-full bg-red-600/15 border border-red-600/30 flex items-center justify-center text-red-400 font-display text-xs mb-2">
                    {i + 1}
                  </div>
                  <h4 className="text-white text-sm font-semibold mb-1">{step.t}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{step.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact support */}
          <div className="text-center text-sm text-gray-500">
            <p className="mb-3">
              Have questions about your payment or enrollment?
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
                to="/refund-cancellation"
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white underline underline-offset-2"
              >
                Refund &amp; Cancellation Policy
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

function HashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <line x1="4" y1="9" x2="20" y2="9" />
      <line x1="4" y1="15" x2="20" y2="15" />
      <line x1="10" y1="3" x2="8" y2="21" />
      <line x1="16" y1="3" x2="14" y2="21" />
    </svg>
  );
}
