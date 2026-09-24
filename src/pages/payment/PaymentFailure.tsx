import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  XCircle, CreditCard, AlertTriangle, RefreshCw, ArrowLeft,
  Mail, Shield, Clock, DollarSign, FileText, HelpCircle,
} from 'lucide-react';

export default function PaymentFailure() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const txnId = searchParams.get('txn_id')
    ?? searchParams.get('transaction_id')
    ?? searchParams.get('bank_ref')
    ?? '';
  const courseParam = searchParams.get('course') ?? '';
  const courseIdParam = searchParams.get('course_id') ?? '';
  const amountParam = searchParams.get('amount') ?? '';
  const currencyParam = searchParams.get('currency') ?? 'INR';
  const reasonParam = searchParams.get('reason') ?? searchParams.get('message') ?? '';
  const codeParam = searchParams.get('code') ?? '';
  const backUrl = searchParams.get('back') ?? '';

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const courseName = courseParam || '[Your Course Name]';
  const courseId = courseIdParam || '';

  const formatAmount = () => {
    if (!amountParam) return null;
    const n = Number(amountParam);
    if (Number.isNaN(n)) return amountParam;
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: currencyParam || 'USD',
        minimumFractionDigits: 2,
      }).format(n);
    } catch {
      return `${currencyParam || ''} ${n.toFixed(2)}`;
    }
  };

  const humanReadableReason = () => {
    if (reasonParam) return reasonParam;
    switch (codeParam.toLowerCase()) {
      case 'declined':
        return 'The payment was declined by your card issuer or bank. Please try a different payment method or contact your bank.';
      case 'expired_card':
        return 'The card you used is expired. Please use a different card or update your card details.';
      case 'insufficient_funds':
        return 'Insufficient funds available in your account. Please use a different payment method.';
      case 'timeout':
        return 'The payment session timed out. No amount has been debited; please try again.';
      case 'cancelled':
        return 'The payment was cancelled before it could be completed. No amount has been debited.';
      case '3ds_failed':
      case 'authentication_failed':
        return 'Additional authentication (OTP / 3D Secure) was not completed successfully. Please retry and complete the authentication step.';
      default:
        return 'Your payment could not be completed at this time. You have NOT been enrolled. If money appears debited from your account, see the note below.';
    }
  };

  const handleRetry = () => {
    if (backUrl) {
      // If the checkout page URL was provided in the params, go back to it
      window.location.href = backUrl;
      return;
    }
    // Otherwise, go back in history (to the checkout / course page)
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  const handleBackToCourse = () => {
    if (courseId) {
      navigate(`/courses/${encodeURIComponent(courseId)}`);
      return;
    }
    if (backUrl) {
      window.location.href = backUrl;
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      <section className="py-16 md:py-20 spider-web-bg">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">

          {/* Failure icon + heading */}
          <div className={`text-center mb-10 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="relative inline-flex mb-6">
              <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-red-500/20 to-red-700/10 border border-red-500/40 flex items-center justify-center">
                <XCircle className="w-12 h-12 text-red-400" strokeWidth={2.5} />
              </div>
            </div>
            <p className="text-red-400 font-semibold text-sm uppercase tracking-[0.2em] mb-3">
              Payment Not Completed
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
              Payment <span className="text-red-500 text-glow-red">Failed</span>
            </h1>
            <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Your enrollment has <strong className="text-white">not</strong> been confirmed.
              No course access has been granted. Please retry the payment or use another method.
            </p>
          </div>

          {/* Status card */}
          <div className="card-gradient rounded-3xl p-6 md:p-8 mb-6">
            <h2 className="font-display text-xl text-white mb-5">Payment Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <CreditCard className="w-3.5 h-3.5" />
                  Transaction ID (if available)
                </div>
                <p className="text-white font-mono text-sm break-all">
                  {txnId ? txnId : '—'}
                </p>
                {!txnId && (
                  <p className="text-gray-600 text-[11px] mt-1">
                    No transaction reference was returned. A transaction ID will appear
                    here only if the payment processor returned one.
                  </p>
                )}
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  Course
                </div>
                <p className="text-white text-sm font-medium break-words">{courseName}</p>
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <DollarSign className="w-3.5 h-3.5" />
                  Attempted Amount
                </div>
                <p className="text-white text-sm font-semibold">{formatAmount() ?? '—'}</p>
              </div>

              <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider mb-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Enrollment Status
                </div>
                <p className="text-red-400 text-sm font-semibold">
                  Not Enrolled — payment was not confirmed
                </p>
              </div>
            </div>

            {/* Reason */}
            <div className="bg-red-900/10 border border-red-600/20 rounded-xl p-5 mb-6">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold mb-1 text-sm">Why did this happen?</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{humanReadableReason()}</p>
                </div>
              </div>
            </div>

            {/* Important money-debited note */}
            <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-yellow-400 font-semibold mb-1 text-sm flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    If money was debited despite a "failed" status
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    On rare occasions your bank may place a temporary hold or debit your
                    account even though the payment processor returned a failed status.
                    Such holds usually auto-reverse within 48–72 hours. If the amount is
                    not reversed within that time, or if you see a confirmed debit on your
                    statement, contact our support team <strong>immediately</strong> with
                    the Transaction ID (if any), exact amount, date, and bank statement
                    screenshot. See our <Link to="/refund-cancellation#failed-payment" className="text-red-500 hover:text-red-400 underline">Refund &amp; Cancellation Policy</Link> for details.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <button
              type="button"
              onClick={handleRetry}
              className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Retry Payment
            </button>
            <button
              type="button"
              onClick={handleBackToCourse}
              className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Course
            </button>
          </div>

          {/* Troubleshooting tips */}
          <div className="card-gradient rounded-2xl p-6 md:p-8 mb-6">
            <h3 className="font-display text-lg text-white mb-4">Troubleshooting common issues</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {[
                { t: 'Declined / Insufficient funds', d: 'Try a different card or payment wallet, or contact your bank to approve international / e-commerce transactions.' },
                { t: 'OTP / 3D Secure not received', d: 'Wait 2–3 minutes; some SMS networks have delays. Retry using a different payment method if needed.' },
                { t: 'Timeout or session expired', d: 'Payment sessions have a time limit. Click Retry Payment above to restart the checkout with a fresh session.' },
                { t: 'Payment still showing as failed after retry', d: 'Try a completely different payment method (different card, UPI, wallet, or netbanking) if available.' },
              ].map((tip, i) => (
                <div key={i} className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                  <h4 className="text-white text-sm font-semibold mb-1">{tip.t}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{tip.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact support */}
          <div className="text-center text-sm text-gray-500">
            <p className="mb-3">
              Still having trouble after retrying? Reach out to our team.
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
