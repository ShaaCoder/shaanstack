import { Link } from 'react-router-dom';
import {
  RotateCcw,
  Shield,
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  CreditCard,
  XCircle,
  AlertTriangle,
  RefreshCw,
  FileSearch,
  FileText,
  Ban,
  HelpCircle,
  ArrowLeftRight,
  CheckCircle,
  Copy,
  Hash,
  Receipt,
  Calendar,
  DollarSign,
  Briefcase,
  Handshake,
} from 'lucide-react';

const BUSINESS = {
  name: 'Shantanu Bhora',
  email: 'newstack8810@gmail.com',
  phone: '8810524651',
  address:
    'A-309, 2nd Floor, Landmark Vijay Vihar Petrol Pump & Mount Abu Junior School, Sector-4, Rohini, Delhi-85, India',
  website: 'shantanubhora.in',
  effectiveDate: 'September 25, 2026',
  lastUpdated: 'September 25, 2026',

  /*
   * These values are intentionally written as general business terms
   * instead of course-specific refund rules.
   */
  refundRequestPeriod: '7',
  reviewPeriod: '3-5',
  refundProcessingPeriod: '5-10',
  bankProcessingPeriod: '3-7',

  supportDays: 'Monday to Saturday',
  supportHours: '10:00 AM - 7:00 PM',
  supportTimezone: 'IST',
};

const toc = [
  {
    id: 'scope',
    label: 'Scope of This Policy',
    icon: Briefcase,
  },
  {
    id: 'cancellation',
    label: 'Project Cancellation',
    icon: XCircle,
  },
  {
    id: 'refund-eligibility',
    label: 'Refund Eligibility',
    icon: Shield,
  },
  {
    id: 'non-refundable',
    label: 'Non-Refundable Situations',
    icon: Ban,
  },
  {
    id: 'failed-payment',
    label: 'Failed Payment',
    icon: AlertTriangle,
  },
  {
    id: 'duplicate-payment',
    label: 'Duplicate Payment',
    icon: Copy,
  },
  {
    id: 'process',
    label: 'Refund Process',
    icon: RefreshCw,
  },
  {
    id: 'timeline',
    label: 'Processing Timeline',
    icon: Clock,
  },
  {
    id: 'referral',
    label: 'Referral Commission',
    icon: Handshake,
  },
  {
    id: 'contact-support',
    label: 'Contact Support',
    icon: Mail,
  },
  {
    id: 'required-details',
    label: 'Required Transaction Details',
    icon: FileSearch,
  },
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
              Payments & Services
            </p>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-5">
            Refund &{' '}
            <span className="text-red-500 text-glow-red">
              Cancellation
            </span>{' '}
            Policy
          </h1>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
            This Refund & Cancellation Policy explains how{' '}
            <strong className="text-white">
              {BUSINESS.name}
            </strong>{' '}
            handles cancellations, refunds, payment issues, duplicate
            transactions, and referral commission adjustments related to our
            web development and digital services.
          </p>

          <div className="mt-8 bg-red-900/10 border border-red-600/30 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />

              <div className="text-gray-300 text-sm leading-relaxed">
                <p className="mb-2">
                  <strong className="text-white">
                    Important:
                  </strong>{' '}
                  Refund eligibility depends on the stage of the project,
                  services already delivered, third-party costs, payment
                  status, and the specific terms agreed with the client.
                </p>

                <p>
                  This policy applies to payments made directly to{' '}
                  {BUSINESS.name} for web development and related services.
                  Payment service providers only process transactions on our
                  behalf and do not determine our refund eligibility.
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

      {/* Content */}
      <section className="py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-14 items-start">

            {/* Sidebar */}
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

              {/* Quick Summary */}
              <div className="mt-4 card-gradient rounded-2xl p-5">
                <h5 className="font-display text-white text-sm uppercase tracking-wider mb-3">
                  Quick Summary
                </h5>

                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      Refund requests should generally be raised within{' '}
                      {BUSINESS.refundRequestPeriod} days where applicable.
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      Completed or delivered work may not be refundable.
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      Refund review generally takes {BUSINESS.reviewPeriod}{' '}
                      business days.
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <DollarSign className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      Approved refunds are normally returned to the original
                      payment method.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Main Content */}
            <div className="space-y-12">

              {/* Introduction */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4">
                <h3 className="font-display text-xl text-white">
                  About This Policy
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  {BUSINESS.name} provides web development and related digital
                  services. Because these services involve development time,
                  project planning, design, coding, third-party services, and
                  other work performed specifically for a client, cancellation
                  and refund terms can differ from those applicable to ordinary
                  physical products.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  The purpose of this policy is to explain the general rules
                  applicable to cancellations, refunds, payment errors, and
                  referral commission adjustments.
                </p>
              </div>

              {/* 1 */}
              <section id="scope" className="scroll-mt-28">
                <SectionHeader
                  icon={Briefcase}
                  title="1. Scope of This Policy"
                />

                <ContentBox>
                  <p>
                    This policy applies to payments made for services provided
                    through {BUSINESS.website}, including:
                  </p>

                  <ul>
                    <li>
                      Website design and development.
                    </li>

                    <li>
                      Business websites.
                    </li>

                    <li>
                      Landing pages.
                    </li>

                    <li>
                      E-commerce websites.
                    </li>

                    <li>
                      Web applications.
                    </li>

                    <li>
                      Frontend and backend development.
                    </li>

                    <li>
                      Website maintenance and updates.
                    </li>

                    <li>
                      Database and API integration.
                    </li>

                    <li>
                      Payment gateway integration.
                    </li>

                    <li>
                      Hosting and deployment assistance.
                    </li>

                    <li>
                      Other digital services agreed with the client.
                    </li>
                  </ul>

                  <p>
                    The specific quotation, proposal, invoice, project
                    agreement, or written communication may contain additional
                    terms applicable to a particular project.
                  </p>
                </ContentBox>
              </section>

              {/* 2 */}
              <section id="cancellation" className="scroll-mt-28">
                <SectionHeader
                  icon={XCircle}
                  title="2. Project Cancellation"
                />

                <ContentBox>
                  <p>
                    A client may request cancellation of a project by
                    contacting us through the official contact details
                    provided on this website.
                  </p>

                  <h4 className="text-white font-semibold">
                    Before development begins
                  </h4>

                  <p>
                    If the client requests cancellation before development
                    work has started, the refund will be considered based on
                    whether any work, planning, design, research, third-party
                    purchases, or other project-related expenses have already
                    been incurred.
                  </p>

                  <h4 className="text-white font-semibold">
                    After development begins
                  </h4>

                  <p>
                    Once development, design, research, configuration,
                    integration, or other project work has started, the amount
                    already paid may be used to cover work performed and costs
                    incurred.
                  </p>

                  <p>
                    Any refundable amount will therefore depend on the
                    completed work, project stage, expenses, and specific
                    agreement between the client and {BUSINESS.name}.
                  </p>

                  <h4 className="text-white font-semibold">
                    After delivery or deployment
                  </h4>

                  <p>
                    Payments relating to work that has already been delivered,
                    approved, deployed, or substantially completed are
                    generally not refundable unless otherwise agreed in
                    writing.
                  </p>
                </ContentBox>
              </section>

              {/* 3 */}
              <section id="refund-eligibility" className="scroll-mt-28">
                <SectionHeader
                  icon={Shield}
                  title="3. Refund Eligibility"
                />

                <ContentBox>
                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" />
                      Refunds are not automatic
                    </p>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      A payment does not automatically become refundable merely
                      because a client requests cancellation. Each request is
                      reviewed based on the project status, work completed,
                      payment terms, and applicable agreement.
                    </p>
                  </div>

                  <p>
                    A refund may be considered where one or more of the
                    following circumstances apply:
                  </p>

                  <ul>
                    <li>
                      The payment was made but the agreed service could not be
                      started due to an issue attributable to us.
                    </li>

                    <li>
                      A payment was collected in error.
                    </li>

                    <li>
                      A duplicate payment was successfully confirmed.
                    </li>

                    <li>
                      The project was cancelled by {BUSINESS.name} before
                      meaningful work commenced.
                    </li>

                    <li>
                      A specific written agreement provides for a refund.
                    </li>
                  </ul>

                  <p>
                    Where development work has already been completed, the
                    refundable amount may be reduced to account for work
                    already performed and non-recoverable expenses.
                  </p>
                </ContentBox>
              </section>

              {/* 4 */}
              <section id="non-refundable" className="scroll-mt-28">
                <SectionHeader
                  icon={Ban}
                  title="4. Non-Refundable Situations"
                />

                <ContentBox>
                  <p>
                    Subject to applicable law and any specific written
                    agreement, a refund may not be available in situations
                    including:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'The requested work has already been completed or substantially completed.',
                      'The website or agreed deliverables have already been delivered or deployed.',
                      'The client has approved the completed design, feature, milestone, or deliverable.',
                      'The payment covers development work, research, configuration, or other work already performed.',
                      'Third-party expenses have already been incurred on behalf of the client.',
                      'The client changes their mind after development has substantially started.',
                      'The client delays the project or fails to provide required content, approvals, credentials, or information.',
                      'The requested refund relates to additional work that was already completed at the client’s request.',
                      'The issue is caused by a third-party service such as hosting, domain provider, API provider, or payment provider.',
                      'The client violates the applicable Terms & Conditions or project agreement.',
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 bg-black/40 rounded-xl p-3.5 border border-red-600/10"
                      >
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />

                        <span className="text-gray-400 text-sm leading-relaxed">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </ContentBox>
              </section>

              {/* 5 */}
              <section id="failed-payment" className="scroll-mt-28">
                <SectionHeader
                  icon={AlertTriangle}
                  title="5. Failed Payment Where Money Is Debited"
                />

                <ContentBox>
                  <p>
                    In some cases, a bank or payment provider may debit or
                    temporarily hold an amount even though our website shows
                    the payment as failed, pending, or not confirmed.
                  </p>

                  <h4 className="text-white font-semibold">
                    If money is debited but the payment shows failed:
                  </h4>

                  <ol>
                    <li>
                      Check your bank statement and payment confirmation.
                    </li>

                    <li>
                      Do not repeatedly attempt the same payment until the
                      status is clear.
                    </li>

                    <li>
                      Wait for the payment provider or bank to complete its
                      status update or automatic reversal.
                    </li>

                    <li>
                      If the amount remains debited and the payment has not
                      been confirmed, contact us with your transaction details.
                    </li>

                    <li>
                      We will verify the transaction against our payment
                      records and, where applicable, with the payment provider.
                    </li>
                  </ol>

                  <p>
                    If we confirm that the payment was received but the service
                    could not be provided because of a technical issue on our
                    side, we may either complete the service or initiate an
                    applicable refund.
                  </p>

                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">
                      Please contact us before raising a chargeback
                    </p>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      If there is a payment issue, please contact us first so
                      that we can investigate the transaction and attempt to
                      resolve it directly.
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* 6 */}
              <section id="duplicate-payment" className="scroll-mt-28">
                <SectionHeader
                  icon={Copy}
                  title="6. Duplicate Payment"
                />

                <ContentBox>
                  <p>
                    If you accidentally make more than one successful payment
                    for the same service or invoice, please contact us as soon
                    as possible.
                  </p>

                  <ol>
                    <li>
                      Do not make additional payment attempts.
                    </li>

                    <li>
                      Check your payment confirmation or bank statement.
                    </li>

                    <li>
                      Send us both transaction references.
                    </li>

                    <li>
                      We will verify whether the transactions are actually
                      duplicate payments.
                    </li>

                    <li>
                      Once a duplicate payment is confirmed, the additional
                      eligible amount may be refunded to the original payment
                      method.
                    </li>
                  </ol>

                  <p>
                    A duplicate payment does not automatically mean that two
                    separate services will be provided.
                  </p>
                </ContentBox>
              </section>

              {/* 7 */}
              <section id="process" className="scroll-mt-28">
                <SectionHeader
                  icon={RefreshCw}
                  title="7. Refund Initiation Process"
                />

                <ContentBox>
                  <p>
                    To request a refund or cancellation, follow these steps:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {[
                      {
                        n: 1,
                        t: 'Submit Request',
                        d: 'Contact us through email, phone, or the official contact page.',
                      },
                      {
                        n: 2,
                        t: 'Acknowledgement',
                        d: 'We review the request and confirm receipt of the relevant information.',
                      },
                      {
                        n: 3,
                        t: 'Verification',
                        d: 'We verify the payment, project status, work completed, and applicable terms.',
                      },
                      {
                        n: 4,
                        t: 'Decision',
                        d: 'We communicate whether the refund is approved, partially approved, or declined.',
                      },
                      {
                        n: 5,
                        t: 'Settlement',
                        d: 'If approved, the refund is initiated to the applicable original payment method.',
                      },
                    ].map((step) => (
                      <div
                        key={step.n}
                        className="bg-black/40 rounded-xl p-4 border border-red-600/10"
                      >
                        <div className="w-8 h-8 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center font-display text-red-500 text-sm mb-2">
                          {step.n}
                        </div>

                        <h5 className="text-white font-semibold text-sm mb-1">
                          {step.t}
                        </h5>

                        <p className="text-gray-400 text-xs leading-relaxed">
                          {step.d}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <h5 className="text-white font-semibold text-sm mb-3">
                      Important
                    </h5>

                    <ul>
                      <li>
                        Refund requests should be submitted by the person who
                        made the payment or an authorized representative.
                      </li>

                      <li>
                        We may request additional information to verify the
                        transaction.
                      </li>

                      <li>
                        Approved refunds are normally sent to the original
                        payment method.
                      </li>

                      <li>
                        Bank and payment-provider processing times are outside
                        our direct control.
                      </li>
                    </ul>
                  </div>
                </ContentBox>
              </section>

              {/* 8 */}
              <section id="timeline" className="scroll-mt-28">
                <SectionHeader
                  icon={Clock}
                  title="8. Expected Processing Timeline"
                />

                <ContentBox>
                  <p>
                    Refund processing generally involves two stages: our
                    internal review and the processing time of the payment
                    provider or bank.
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-red-600/20">
                          <th className="text-left py-3 px-4 text-red-500 font-semibold">
                            Step
                          </th>

                          <th className="text-left py-3 px-4 text-red-500 font-semibold">
                            Typical Timeline
                          </th>

                          <th className="text-left py-3 px-4 text-red-500 font-semibold">
                            Details
                          </th>
                        </tr>
                      </thead>

                      <tbody className="text-gray-400">
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">
                            Request acknowledgement
                          </td>

                          <td className="py-3 px-4">
                            Within 1-2 business days
                          </td>

                          <td className="py-3 px-4">
                            Confirms that the request has been received.
                          </td>
                        </tr>

                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">
                            Review & decision
                          </td>

                          <td className="py-3 px-4">
                            {BUSINESS.reviewPeriod} business days
                          </td>

                          <td className="py-3 px-4">
                            May take longer if additional information or
                            transaction verification is required.
                          </td>
                        </tr>

                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">
                            Refund initiated
                          </td>

                          <td className="py-3 px-4">
                            {BUSINESS.refundProcessingPeriod} business days
                          </td>

                          <td className="py-3 px-4">
                            Depends on approval and payment processing.
                          </td>
                        </tr>

                        <tr>
                          <td className="py-3 px-4 text-white">
                            Amount credited
                          </td>

                          <td className="py-3 px-4">
                            Additional {BUSINESS.bankProcessingPeriod} business
                            days
                          </td>

                          <td className="py-3 px-4">
                            Controlled by the bank, card issuer, UPI provider,
                            wallet, or payment provider.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="text-gray-400 text-sm">
                    The timelines above are estimates and are not a guarantee
                    of a specific settlement date. Delays caused by banks,
                    payment processors, weekends, public holidays, technical
                    issues, or verification requirements may extend the actual
                    timeline.
                  </p>
                </ContentBox>
              </section>

              {/* 9 */}
              <section id="referral" className="scroll-mt-28">
                <SectionHeader
                  icon={Handshake}
                  title="9. Referral Commission & Refund Adjustments"
                />

                <ContentBox>
                  <p>
                    If a client payment was generated through our referral
                    program, the corresponding referral commission may be
                    affected by a cancellation or refund.
                  </p>

                  <ul>
                    <li>
                      A referral commission is normally payable only after the
                      referred client's qualifying payment has been verified.
                    </li>

                    <li>
                      If the client's payment is cancelled or refunded before
                      the commission is finalized, the commission may not
                      become payable.
                    </li>

                    <li>
                      If a commission has already been paid and the underlying
                      client payment is subsequently refunded, the commission
                      may be adjusted or recovered according to the applicable
                      referral terms.
                    </li>

                    <li>
                      Fraudulent, duplicate, reversed, or disputed transactions
                      may result in cancellation of the associated referral
                      commission.
                    </li>
                  </ul>

                  <p>
                    Referral partners should review the{' '}
                    <Link
                      to="/terms-and-conditions"
                      className="text-red-400 hover:text-red-300 underline"
                    >
                      Terms & Conditions
                    </Link>{' '}
                    for the complete referral program rules.
                  </p>
                </ContentBox>
              </section>

              {/* 10 */}
              <section id="contact-support" className="scroll-mt-28">
                <SectionHeader
                  icon={Mail}
                  title="10. How to Contact Us for Refunds"
                />

                <ContentBox>
                  <p>
                    To request a refund, report a duplicate payment, or ask
                    about a failed payment, contact us using the official
                    details below.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Email */}
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="bg-black/40 rounded-xl p-5 border border-red-600/10 hover:border-red-500/40 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-red-500 mb-3" />

                      <h5 className="text-white font-semibold mb-1">
                        Email
                      </h5>

                      <p className="text-gray-400 text-sm break-all">
                        {BUSINESS.email}
                      </p>
                    </a>

                    {/* Phone */}
                    <a
                      href={`tel:${BUSINESS.phone}`}
                      className="bg-black/40 rounded-xl p-5 border border-red-600/10 hover:border-red-500/40 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-red-500 mb-3" />

                      <h5 className="text-white font-semibold mb-1">
                        Phone
                      </h5>

                      <p className="text-gray-400 text-sm">
                        {BUSINESS.phone}
                      </p>
                    </a>

                    {/* Address */}
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <MapPin className="w-5 h-5 text-red-500 mb-3" />

                      <h5 className="text-white font-semibold mb-1">
                        Address
                      </h5>

                      <p className="text-gray-400 text-sm leading-relaxed">
                        {BUSINESS.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />

                      <div>
                        <h5 className="text-white font-semibold mb-1">
                          Support Timings
                        </h5>

                        <p className="text-gray-400 text-sm">
                          {BUSINESS.supportDays},{' '}
                          {BUSINESS.supportHours}{' '}
                          {BUSINESS.supportTimezone}.
                        </p>

                        <p className="text-gray-500 text-xs mt-2">
                          Requests received outside these hours may be
                          processed on the next working day.
                        </p>
                      </div>
                    </div>
                  </div>
                </ContentBox>
              </section>

              {/* 11 */}
              <section id="required-details" className="scroll-mt-28">
                <SectionHeader
                  icon={FileSearch}
                  title="11. Required Transaction Details"
                />

                <ContentBox>
                  <p>
                    To help us investigate a refund or payment issue quickly,
                    please provide as much of the following information as
                    applicable:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Customer */}
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Hash className="w-4 h-4 text-red-500" />
                        Customer Details
                      </h5>

                      <ul>
                        <li>
                          Full name.
                        </li>

                        <li>
                          Email address used for the purchase.
                        </li>

                        <li>
                          Phone number, if applicable.
                        </li>
                      </ul>
                    </div>

                    {/* Project */}
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Receipt className="w-4 h-4 text-red-500" />
                        Project Details
                      </h5>

                      <ul>
                        <li>
                          Project or service name.
                        </li>

                        <li>
                          Invoice or quotation number, if available.
                        </li>

                        <li>
                          Project start date, if applicable.
                        </li>

                        <li>
                          Description of the issue.
                        </li>
                      </ul>
                    </div>

                    {/* Payment */}
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-red-500" />
                        Payment Details
                      </h5>

                      <ul>
                        <li>
                          Transaction ID / payment reference.
                        </li>

                        <li>
                          Amount paid.
                        </li>

                        <li>
                          Date of payment.
                        </li>

                        <li>
                          Payment method.
                        </li>
                      </ul>
                    </div>

                    {/* Evidence */}
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <ArrowLeftRight className="w-4 h-4 text-red-500" />
                        Supporting Information
                      </h5>

                      <ul>
                        <li>
                          Payment confirmation or receipt.
                        </li>

                        <li>
                          Relevant bank/payment statement screenshot.
                        </li>

                        <li>
                          Clear reason for the refund request.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1 flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Payment Security
                    </p>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      Never send your full card number, CVV, PIN, OTP,
                      internet banking password, UPI PIN, or account password
                      to us by email, phone, or chat. If you provide a payment
                      screenshot, mask sensitive information and leave only
                      necessary transaction details visible.
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* Final CTA */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 text-center">
                <p className="text-gray-400 text-sm mb-4">
                  Have a question about a payment, cancellation, or refund?
                  Contact us with your transaction details and we will review
                  the matter.
                </p>

                <div className="flex flex-wrap justify-center gap-3">

                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Us
                  </a>

                  <Link
                    to="/terms-and-conditions"
                    className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
                  >
                    Terms & Conditions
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

              {/* Footer Legal Links */}
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-6 border-t border-white/10">
                <Link
                  to="/privacy-policy"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>

                <Link
                  to="/terms-and-conditions"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>

                <Link
                  to="/contact"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>

                <Link
                  to="/"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </div>

              <div className="text-center text-sm text-gray-600 pt-2">
                © {new Date().getFullYear()} {BUSINESS.name}. All rights
                reserved.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Reusable Components                                                        */
/* -------------------------------------------------------------------------- */

function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
        <Icon className="w-5 h-5 text-red-500" />
      </div>

      <h2 className="font-display text-2xl md:text-3xl text-white">
        {title}
      </h2>
    </div>
  );
}

function ContentBox({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
      {children}
    </div>
  );
}