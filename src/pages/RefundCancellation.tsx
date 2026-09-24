import { Link } from 'react-router-dom';
import {
  RotateCcw, Shield, Mail, Phone, MapPin, Clock, ChevronRight, CreditCard,
  XCircle, AlertTriangle, RefreshCw, FileSearch, FileText, Ban, HelpCircle,
  ArrowLeftRight, CheckCircle, Copy, Hash, Receipt, Calendar, DollarSign,
} from 'lucide-react';

const BUSINESS = {
  name: '[Your Academy Name]',
  email: 'support@[your-academy-domain].com',
  refundEmail: 'refunds@[your-academy-domain].com',
  phone: '[+XX XXX XXX XXXX]',
  address: '[Street Address], [City], [State/Region], [Postal Code], [Country]',
  website: '[your-academy-domain].com',
  effectiveDate: '[Month Day, Year]',
  lastUpdated: '[Month Day, Year]',
  refundWindowDays: '[7]',
  courseProgressLimit: '[≤ 25%]',
  refundProcessingDays: '[5-10]',
  bankRefundDays: '[3-7]',
  supportDays: '[Monday to Friday (excluding public holidays)]',
  supportHours: '[9:00 AM - 6:00 PM]',
  supportTimezone: '[Your Local Timezone]',
};

const toc = [
  { id: 'course-cancellation', label: 'Course Cancellation Rules', icon: XCircle },
  { id: 'refund-eligibility', label: 'Refund Eligibility', icon: Shield },
  { id: 'non-refundable', label: 'Non-Refundable Situations', icon: Ban },
  { id: 'failed-payment', label: 'Failed Payment (Money Debited)', icon: AlertTriangle },
  { id: 'duplicate-payment', label: 'Duplicate Payment', icon: Copy },
  { id: 'process', label: 'Refund Initiation Process', icon: RefreshCw },
  { id: 'timeline', label: 'Expected Processing Time', icon: Clock },
  { id: 'contact-support', label: 'Contacting Support', icon: Mail },
  { id: 'required-details', label: 'Required Transaction Details', icon: FileSearch },
];

export default function RefundCancellation() {
  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="py-16 md:py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
              <RotateCcw className="w-6 h-6 text-red-500" />
            </div>
            <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em]">
              Payments &amp; Courses
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-5">
            Refund &amp; <span className="text-red-500 text-glow-red">Cancellation</span> Policy
          </h1>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
            This policy describes how <strong className="text-white">{BUSINESS.name}</strong> ("the Academy",
            "we", "us", "our") handles course cancellations, refunds, failed payments, duplicate charges,
            and refund requests for courses purchased through our platform. It applies to all paid courses
            and paid services offered by the Academy.
          </p>
          <div className="mt-8 bg-red-900/10 border border-red-600/30 rounded-2xl p-5 space-y-2">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div className="text-gray-300 text-sm leading-relaxed">
                <p className="mb-1">
                  <strong className="text-white">Important:</strong> This policy is issued and administered
                  solely by {BUSINESS.name}. The Academy is responsible for all customer-facing refund and
                  cancellation decisions.
                </p>
                <p>
                  Our payment service provider(s) process transactions on our behalf, but their involvement
                  does not make them responsible for our refund policy or for decisions regarding your
                  refund eligibility. All refund questions should be directed to our support team.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Effective: {BUSINESS.effectiveDate}
            </span>
            <span className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Last updated: {BUSINESS.lastUpdated}
            </span>
          </div>
        </div>
      </section>

      {/* Content + TOC */}
      <section className="py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-14 items-start">
            {/* Sidebar TOC */}
            <aside className="lg:sticky lg:top-28">
              <div className="card-gradient rounded-2xl p-5">
                <h4 className="font-display text-white text-sm uppercase tracking-wider mb-4">
                  Table of Contents
                </h4>
                <ul className="space-y-1">
                  {toc.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-red-600/10 transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span>{item.label}</span>
                          <ChevronRight className="w-3 h-3 ml-auto opacity-50" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="mt-4 card-gradient rounded-2xl p-5">
                <h5 className="font-display text-white text-sm uppercase tracking-wider mb-3">
                  Quick Summary
                </h5>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Cooling-off: {BUSINESS.refundWindowDays} days from enrollment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileText className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Progress limit: {BUSINESS.courseProgressLimit} of course content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Processing: {BUSINESS.refundProcessingDays} business days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <DollarSign className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Refunded to original payment method only</span>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Main content */}
            <div className="space-y-12">
              {/* Section 0 — Separation note */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4">
                <h3 className="font-display text-xl text-white">Two separate areas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <BookIcon />
                    <h4 className="text-white font-semibold mb-1.5 mt-3">Educational Course Terms</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Rules about canceling or withdrawing from an enrolled course — including the
                      cooling-off window, course-progress limits, and situations where a refund is
                      not available for course-consumption reasons.
                    </p>
                  </div>
                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <CreditCard className="w-6 h-6 text-red-500" />
                    <h4 className="text-white font-semibold mb-1.5 mt-3">Payment &amp; Refund Terms</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Rules about how refunds are processed when money has been paid — including
                      failed transactions where money was debited, duplicate charges, refund
                      initiation steps, timelines, and what details you need to provide to support.
                    </p>
                  </div>
                </div>
              </div>

              {/* 1 */}
              <section id="course-cancellation" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">1. Course Cancellation Rules</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    "Cancellation" means you voluntarily cancel your enrollment in a course before
                    completing it. The cancellation rules below determine whether you may be eligible
                    for a refund (see Section 2) or whether a cancellation results in no refund.
                  </p>

                  <h4 className="text-white font-semibold mt-2">1.1 Self-paced / On-demand courses</h4>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>You may cancel your enrollment in a self-paced on-demand course at any time from your account dashboard or by contacting support.</li>
                    <li>Whether cancellation results in a refund depends on the Refund Eligibility criteria in Section 2.</li>
                    <li>After cancellation (whether refunded or not), access to the course content and any course-specific community features will be revoked.</li>
                  </ul>

                  <h4 className="text-white font-semibold mt-4">1.2 Live / Cohort-based / Scheduled courses</h4>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>If you cancel <strong className="text-white">before</strong> the first live class, the standard refund eligibility in Section 2 applies.</li>
                    <li>If you cancel <strong className="text-white">after</strong> the first live class or after accessing downloadable pre-recorded materials released for the batch, refund eligibility may be reduced or declined on a pro-rata basis depending on how many sessions have already been delivered and accessed.</li>
                    <li>Transfer from one batch to another is at the Academy's sole discretion and is not guaranteed. A transfer is not a refund.</li>
                  </ul>

                  <h4 className="text-white font-semibold mt-4">1.3 Cancellation by the Academy</h4>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>If the Academy must cancel a scheduled course or batch due to insufficient enrollment, instructor unavailability, or other unforeseen reasons, we will offer you the choice of (a) a full refund of fees paid, or (b) enrollment in the next available batch, or (c) an equivalent alternative course of comparable value.</li>
                    <li>If a course is permanently withdrawn before the access period promised on the course page, we will offer a pro-rata refund or equivalent alternative content.</li>
                  </ul>
                </div>
              </section>

              {/* 2 */}
              <section id="refund-eligibility" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">2. Refund Eligibility</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" /> Not all cancellations result in a refund
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Refunds are <strong className="text-white">not automatic, not guaranteed, and not an entitlement</strong>.
                      Each refund request is evaluated by the Academy against the criteria below. Approval or
                      denial of a refund request is a decision made solely by the Academy in good faith.
                    </p>
                  </div>

                  <h4 className="text-white font-semibold mt-2">2.1 Cooling-off period — general eligibility</h4>
                  <p>
                    A refund request may be considered if <strong className="text-white">all</strong> of the
                    following conditions are met at the time the request is submitted to support:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>The request is submitted within <strong className="text-white">{BUSINESS.refundWindowDays} calendar days</strong> from the date of confirmed enrollment / successful payment.</li>
                    <li>You have consumed <strong className="text-white">{BUSINESS.courseProgressLimit}</strong> or less of the total course content (measured by lessons completed, videos viewed, and assessments submitted).</li>
                    <li>You have not downloaded, copied, redistributed, or shared course materials with any third party.</li>
                    <li>You have not been issued a certificate or completed the course (even partially where certificates are issued for partial milestones).</li>
                    <li>Your account is in good standing and is not suspended or restricted for any Terms of Service violation.</li>
                  </ul>

                  <h4 className="text-white font-semibold mt-4">2.2 How refund amount is calculated</h4>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>If you are fully eligible under Section 2.1, the refund amount will be the actual course fee paid, <em>excluding</em> any payment-processing charges, bank charges, foreign-exchange losses, or taxes that are not recoverable by the Academy from its service providers.</li>
                    <li>If your request is received after the cooling-off period but before significant progress, the Academy may, at its sole discretion, offer a partial pro-rata refund based on the portion of course content already consumed, value delivered, and administrative costs incurred.</li>
                    <li>Where a discount, coupon, or scholarship was applied, the refund amount is calculated on the net amount actually paid — not on the original list price.</li>
                  </ul>
                </div>
              </section>

              {/* 3 */}
              <section id="non-refundable" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Ban className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">3. Non-Refundable Situations</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-3 text-gray-300 leading-relaxed">
                  <p>A refund will <strong className="text-white">not</strong> be approved in any of the following situations:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      `Request submitted more than ${BUSINESS.refundWindowDays} days after enrollment, unless the Academy agrees otherwise in writing.`,
                      `More than ${BUSINESS.courseProgressLimit} of the course has been completed, lessons accessed, videos watched, or assignments submitted.`,
                      'A certificate, badge, or completion credential has already been issued for the course or any milestone of it.',
                      'You have been found sharing, distributing, leaking, selling, or publicly posting any course materials (paid or unpaid).',
                      'Your account was suspended or terminated due to a violation of our Terms and Conditions, academic integrity policy, or community guidelines.',
                      'You purchased the course during a special "non-refundable" / "final sale" / "early bird" promotion where non-refundable status was clearly stated on the checkout page before payment.',
                      'You are requesting a refund because you changed your mind after substantially participating in the course.',
                      'You purchased a course through an unauthorized reseller, discount marketplace, or third party (instead of directly through our official platform or authorized partners).',
                      'The refund request is due to a mismatch between your expectations and the actual course curriculum, where the curriculum was accurately described on the course sales page before purchase.',
                      'You have already received a refund for the same course or transaction, or are requesting a refund in combination with a disputed chargeback filed directly with your bank or payment provider.',
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-black/40 rounded-xl p-3.5 border border-red-600/10">
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <span className="text-gray-400 text-sm leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 4 */}
              <section id="failed-payment" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">4. Failed Payment Where Money Is Debited</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    In rare cases, your bank or card issuer may debit money from your account even though
                    our payment status page shows the payment as failed, pending, or not confirmed.
                    This typically happens because of a hold placed by your bank or a late callback from
                    the payment network.
                  </p>
                  <h4 className="text-white font-semibold">What to do if money is debited but the platform shows "failed" or "not enrolled":</h4>
                  <ol className="list-decimal pl-6 space-y-2 text-gray-400">
                    <li>Wait up to <strong className="text-white">[48]</strong> hours — many bank holds auto-reverse and the transaction either (a) succeeds and completes enrollment, or (b) the hold is released back to your account automatically by your bank.</li>
                    <li>If the money is still debited and enrollment is not confirmed after <strong className="text-white">[48]</strong> hours, contact our refund/support team immediately using the channels in Section 8. Include the required transaction details listed in Section 9.</li>
                    <li>Our team will cross-check the transaction with our payment service provider's records and your account.</li>
                    <li><strong className="text-white">Possible outcomes:</strong>
                      <ul className="list-disc pl-6 mt-1.5 space-y-1.5">
                        <li>If we confirm the payment was received but not applied to your account due to a technical issue, we will complete your enrollment within [24] hours.</li>
                        <li>If no valid payment was received by us and the charge is still held by your bank, we will provide you with the payment-provider reference you need to expedite auto-reversal with your bank.</li>
                        <li>If we confirmed receipt of funds and cannot complete enrollment for any reason, we will initiate a full refund to the original payment method within the processing timeline in Section 7.</li>
                      </ul>
                    </li>
                  </ol>
                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">Before raising a chargeback</p>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Please <strong className="text-white">always</strong> contact our support team first.
                      Chargebacks can delay resolution significantly, while contacting us directly usually
                      resolves failed-but-debited cases much faster. Raising a chargeback without first
                      contacting us may result in temporary suspension of your account pending resolution.
                    </p>
                  </div>
                </div>
              </section>

              {/* 5 */}
              <section id="duplicate-payment" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Copy className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">5. Duplicate Payment</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    If you were charged more than once for the same course enrollment (because the
                    checkout page was submitted twice, the payment retried automatically, or due to
                    a payment-processor error), please follow the process below:
                  </p>
                  <ol className="list-decimal pl-6 space-y-2 text-gray-400">
                    <li>Do NOT submit any further payment attempts. Stop and verify your account order history and your bank / card statement.</li>
                    <li>Contact our support team (Section 8) as soon as possible and provide <em>both</em> transaction IDs / references (the original and the duplicate) plus the other details listed in Section 9.</li>
                    <li>Our team will compare our records with our payment service provider to confirm the duplicate charge.</li>
                    <li>Once confirmed, we will initiate a full refund of the duplicate amount to the original payment method. Only one enrollment is created per course purchase; the duplicate amount will be refunded — not converted to another course or credit, unless you specifically request it.</li>
                    <li>If the duplicate charge also generated a second enrollment, we will close the duplicate enrollment.</li>
                  </ol>
                  <p className="text-gray-400 text-sm">
                    Duplicate-payment refunds are not subject to the cooling-off period in Section 2
                    because no additional course access was intended or purchased. They are, however,
                    subject to the same processing timelines in Section 7.
                  </p>
                </div>
              </section>

              {/* 6 */}
              <section id="process" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">6. Refund Initiation Process</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>To initiate a refund, cancellation, or payment-investigation request:</p>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {[
                      { n: 1, t: 'Submit Request', d: 'Email our refund team or use the support contact channels in Section 8. Include all required details from Section 9.' },
                      { n: 2, t: 'Acknowledgement', d: 'You will receive an automated or manual acknowledgement from our team within [24-48] business hours confirming receipt of your request.' },
                      { n: 3, t: 'Review & Verification', d: 'Our team reviews eligibility and verifies transaction, course progress, and your account status against the criteria above.' },
                      { n: 4, t: 'Decision', d: 'You will be notified of approval, partial approval, or denial with clear reasons. If approved, refund is initiated to the original payment method.' },
                      { n: 5, t: 'Settlement', d: 'Refund reaches your account through your bank / card issuer, typically within the timeline in Section 7.' },
                    ].map((step) => (
                      <div key={step.n} className="bg-black/40 rounded-xl p-4 border border-red-600/10 relative">
                        <div className="w-8 h-8 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center font-display text-red-500 text-sm mb-2">
                          {step.n}
                        </div>
                        <h5 className="text-white font-semibold text-sm mb-1">{step.t}</h5>
                        <p className="text-gray-400 text-xs leading-relaxed">{step.d}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10 space-y-3">
                    <h5 className="text-white font-semibold text-sm">Important notes about the process</h5>
                    <ul className="list-disc pl-6 space-y-1.5 text-gray-400 text-sm">
                      <li>All refund requests must be submitted directly by the enrolled student / account holder. We cannot process requests from a third party unless they are explicitly authorized in writing.</li>
                      <li>Refunds are credited back <strong className="text-white">only to the original payment method</strong> used for purchase (same card, same bank account, same wallet). We cannot refund to a different person, card, or account, except in rare cases where the original method is no longer available and the Academy approves it in writing.</li>
                      <li>Approved refunds are processed in the same currency as the original purchase. Any currency conversion difference on return is the responsibility of your bank or card issuer, and the Academy cannot control it.</li>
                      <li>Appeals of a denial decision may be resubmitted with additional relevant information, but a second denial on the same grounds is final.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 7 */}
              <section id="timeline" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">7. Expected Refund Processing Time</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    The total time between submitting your request and receiving the refunded amount in
                    your account depends on two parts — our internal review and your payment provider's
                    settlement cycle. Approximate timelines are as follows:
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-red-600/20">
                          <th className="text-left py-3 px-4 text-red-500 font-semibold whitespace-nowrap">Step</th>
                          <th className="text-left py-3 px-4 text-red-500 font-semibold whitespace-nowrap">Typical Timeline</th>
                          <th className="text-left py-3 px-4 text-red-500 font-semibold">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-400">
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white whitespace-nowrap">Initial acknowledgement</td>
                          <td className="py-3 px-4 whitespace-nowrap">Within [24-48] business hours</td>
                          <td className="py-3 px-4">Confirms request received and ticket created.</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white whitespace-nowrap">Review &amp; decision</td>
                          <td className="py-3 px-4 whitespace-nowrap">[3-5] business days</td>
                          <td className="py-3 px-4">May be longer if additional information or payment-provider investigation is needed.</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white whitespace-nowrap">Refund initiated (if approved)</td>
                          <td className="py-3 px-4 whitespace-nowrap">[{BUSINESS.refundProcessingDays}] business days from approval</td>
                          <td className="py-3 px-4">Refund instruction sent from our side to the original payment processor.</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-white whitespace-nowrap">Credit appears in your account</td>
                          <td className="py-3 px-4 whitespace-nowrap">Additional [{BUSINESS.bankRefundDays}] business days</td>
                          <td className="py-3 px-4">Controlled entirely by your card issuer, bank, or wallet provider. International cards may take slightly longer.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-gray-400 text-sm">
                    The total end-to-end time is therefore typically between <strong className="text-white">
                    [{BUSINESS.refundProcessingDays} + {BUSINESS.bankRefundDays}] business days</strong> for
                    straightforward cases, and longer for cases requiring payment-provider investigation,
                    international settlement, or missing documentation from the student. We will provide
                    you with a refund reference number once the refund has been initiated on our side.
                  </p>
                </div>
              </section>

              {/* 8 */}
              <section id="contact-support" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">8. How to Contact Support for Refunds</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>To request a refund, report a duplicate charge, or ask about a failed-but-debited payment, contact our support team using any of the following channels:</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Mail className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Refund Email (preferred)</h5>
                      <p className="text-gray-400 text-sm mb-2">Please use this for all refund requests</p>
                      <p className="text-red-400 text-sm break-all font-mono">{BUSINESS.refundEmail}</p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Mail className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">General Support</h5>
                      <p className="text-gray-400 text-sm mb-2">Other account/course questions</p>
                      <p className="text-red-400 text-sm break-all font-mono">{BUSINESS.email}</p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Phone className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Phone</h5>
                      <p className="text-gray-400 text-sm mb-2">{BUSINESS.supportDays}</p>
                      <p className="text-red-400 text-sm font-mono">{BUSINESS.phone}</p>
                    </div>
                  </div>

                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-white font-semibold mb-1">Support Timings</h5>
                        <p className="text-gray-400 text-sm">
                          Our support team works on <strong className="text-white">{BUSINESS.supportDays}</strong>, between
                          <strong className="text-white"> {BUSINESS.supportHours} {BUSINESS.supportTimezone}</strong>.
                          Requests sent outside these hours will be processed on the next business day.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-white font-semibold mb-1">Registered Address</h5>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">{BUSINESS.name}</strong><br />
                          {BUSINESS.address}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 9 */}
              <section id="required-details" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <FileSearch className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">9. Required Transaction / Order Details</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    To process your refund or payment-investigation request quickly and without delays,
                    you <strong className="text-white">must include all of the following details</strong>
                    when you contact our refund/support team. Missing details will extend the processing
                    time and may result in the request being closed if information is not provided within
                    a reasonable period.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Hash className="w-4 h-4 text-red-500" />
                        Student &amp; Account Details
                      </h5>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Full name on the account</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Email address used to register / enroll</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Account / User ID (if shown in your profile)</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Receipt className="w-4 h-4 text-red-500" />
                        Order &amp; Course Details
                      </h5>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Exact course name and batch (if applicable)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Order ID (from your order history / confirmation email)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Date of enrollment / date of purchase</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-red-500" />
                        Payment Details
                      </h5>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Transaction ID / Payment Reference (critical — shown on your payment confirmation, receipt, or bank statement)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Amount paid and currency</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Payment method used (card brand ending in last 4 digits, UPI ID, wallet name, etc.)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Date and approximate time of the charge</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <ArrowLeftRight className="w-4 h-4 text-red-500" />
                        Request &amp; Evidence
                      </h5>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Type of request: Course refund / Failed-but-debited / Duplicate charge / Other</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Clear reason for the request (1-3 sentences)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-1" />
                          <span className="text-gray-400">Screenshot or PDF of the payment confirmation, bank / card statement showing the charge (partial screenshots are okay — do NOT share full card number, CVV, or OTP)</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1 flex items-center gap-2">
                      <Shield className="w-4 h-4" /> Security note when sending payment evidence
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      When sharing bank or card screenshots for verification, always mask or redact
                      sensitive information such as the full card number (leave only the last 4 digits
                      visible), CVV, expiry date, OTP, internet banking password, and any balances or
                      unrelated transactions. We will never ask you for full card numbers, CVV, OTP, or
                      login passwords by email, chat, or phone.
                    </p>
                  </div>
                </div>
              </section>

              {/* Footer CTA */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 text-center">
                <p className="text-gray-400 text-sm mb-4">
                  Still unsure whether your situation qualifies? Send us the details above and our team
                  will guide you. You can also review our other legal pages.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    to={`mailto:${BUSINESS.refundEmail}`}
                    className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Email Refund Team
                  </Link>
                  <Link
                    to="/terms-and-conditions"
                    className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
                  >
                    Terms &amp; Conditions
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/privacy-policy"
                    className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
                  >
                    Privacy Policy
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-red-500">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}
