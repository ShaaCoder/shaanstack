import { Link } from 'react-router-dom';
import {
  Shield,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Clock,
  RefreshCw,
  UserCheck,
  CreditCard,
  Cookie,
  Eye,
  Lock,
  Database,
  FileText,
  Briefcase,
  Users,
  Handshake,
  Globe,
  Server,
  CheckCircle,
  Gavel,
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
};

const toc = [
  {
    id: 'information-collected',
    label: 'Information We Collect',
    icon: Database,
  },
  {
    id: 'contact-information',
    label: 'Contact & Client Information',
    icon: UserCheck,
  },
  {
    id: 'project-information',
    label: 'Project Information',
    icon: Briefcase,
  },
  {
    id: 'payment-information',
    label: 'Payment Information',
    icon: CreditCard,
  },
  {
    id: 'website-usage',
    label: 'Website Usage Information',
    icon: Eye,
  },
  {
    id: 'cookies',
    label: 'Cookies & Similar Technologies',
    icon: Cookie,
  },
  {
    id: 'how-used',
    label: 'How We Use Information',
    icon: RefreshCw,
  },
  {
    id: 'referral-information',
    label: 'Referral Program Information',
    icon: Users,
  },
  {
    id: 'data-sharing',
    label: 'Data Sharing & Service Providers',
    icon: Shield,
  },
  {
    id: 'data-security',
    label: 'Data Security',
    icon: Lock,
  },
  {
    id: 'data-retention',
    label: 'Data Retention',
    icon: Clock,
  },
  {
    id: 'your-rights',
    label: 'Your Privacy Rights',
    icon: UserCheck,
  },
  {
    id: 'contact',
    label: 'Contact Information',
    icon: Mail,
  },
  {
    id: 'policy-updates',
    label: 'Policy Updates',
    icon: RefreshCw,
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="py-16 md:py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-red-500" />
            </div>

            <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em]">
              Legal
            </p>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-5">
            Privacy{' '}
            <span className="text-red-500 text-glow-red">
              Policy
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
            This Privacy Policy explains how{' '}
            <strong className="text-white">
              {BUSINESS.name}
            </strong>{' '}
            collects, uses, stores, shares, and protects information when you
            visit {BUSINESS.website}, contact us, purchase our web development
            services, or participate in our referral program.
          </p>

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
            </aside>

            {/* Main Content */}
            <div className="space-y-12">

              {/* Introduction */}
              <div className="card-gradient rounded-2xl p-6 md:p-8">
                <p className="text-gray-300 leading-relaxed">
                  Your privacy is important to us. This Privacy Policy
                  describes how we handle personal information collected through
                  our website and in connection with our web development
                  services and referral program.
                </p>

                <p className="text-gray-400 leading-relaxed mt-4">
                  By using our website or providing information to us, you
                  acknowledge that you have read and understood this Privacy
                  Policy.
                </p>

                <p className="text-gray-400 leading-relaxed mt-4">
                  This policy applies to information collected through{' '}
                  <span className="text-white">
                    {BUSINESS.website}
                  </span>{' '}
                  and through direct communication with us.
                </p>
              </div>

              {/* 1 */}
              <section
                id="information-collected"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Database}
                  title="1. Information We Collect"
                />

                <ContentBox>
                  <p>
                    We may collect information that you provide directly to us
                    and information that is automatically collected when you
                    interact with our website or services.
                  </p>

                  <p>
                    The information we collect depends on how you interact
                    with us.
                  </p>

                  <ul>
                    <li>
                      Information provided through contact forms.
                    </li>
                    <li>
                      Information provided when requesting a quotation.
                    </li>
                    <li>
                      Information provided when purchasing our services.
                    </li>
                    <li>
                      Information provided when registering for the referral
                      program.
                    </li>
                    <li>
                      Payment and transaction-related information.
                    </li>
                    <li>
                      Website usage and technical information.
                    </li>
                    <li>
                      Information provided during project communication.
                    </li>
                  </ul>
                </ContentBox>
              </section>

              {/* 2 */}
              <section
                id="contact-information"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={UserCheck}
                  title="2. Contact & Client Information"
                />

                <ContentBox>
                  <p>
                    When you contact us, request a quotation, or discuss a
                    project, we may collect information necessary to respond to
                    your request.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoCard
                      title="Contact Details"
                      items={[
                        'Full name',
                        'Email address',
                        'Phone number',
                        'Business name',
                        'Business address, where applicable',
                      ]}
                    />

                    <InfoCard
                      title="Communication Information"
                      items={[
                        'Project requirements',
                        'Messages and enquiries',
                        'Quotation requests',
                        'Feedback',
                        'Support requests',
                      ]}
                    />
                  </div>

                  <p className="text-gray-400 text-sm">
                    We use this information to communicate with you and provide
                    the requested services.
                  </p>
                </ContentBox>
              </section>

              {/* 3 */}
              <section
                id="project-information"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Briefcase}
                  title="3. Project Information"
                />

                <ContentBox>
                  <p>
                    When you hire us for web development or related services,
                    we may collect and process information required to complete
                    your project.
                  </p>

                  <ul>
                    <li>
                      Website and application requirements.
                    </li>
                    <li>
                      Business information supplied for the project.
                    </li>
                    <li>
                      Logos, images, documents, and other client-provided
                      content.
                    </li>
                    <li>
                      Domain and hosting information where access is required.
                    </li>
                    <li>
                      API and third-party integration information where
                      applicable.
                    </li>
                    <li>
                      Project communication and approvals.
                    </li>
                  </ul>

                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">
                      Important
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      Clients should not provide passwords, payment card
                      details, authentication codes, or other highly sensitive
                      credentials through ordinary contact forms or unsecured
                      communication channels unless specifically required
                      through an appropriate secure method.
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* 4 */}
              <section
                id="payment-information"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={CreditCard}
                  title="4. Payment Information"
                />

                <ContentBox>
                  <p>
                    When you make a payment for our services, we may receive
                    information necessary to identify and reconcile the
                    transaction.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoCard
                      title="Transaction Information"
                      items={[
                        'Customer name',
                        'Email address',
                        'Payment amount',
                        'Currency',
                        'Order or invoice reference',
                        'Transaction ID',
                        'Payment status',
                        'Refund information, where applicable',
                      ]}
                    />

                    <InfoCard
                      title="Payment Processing"
                      items={[
                        'Payment gateway response',
                        'Transaction confirmation',
                        'Payment reference',
                        'Refund status',
                        'Payment-related communication',
                      ]}
                    />
                  </div>

                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <p className="text-white font-semibold mb-2">
                      Payment Card Security
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      We do not intentionally store complete debit card,
                      credit card, CVV, PIN, or other sensitive card
                      authentication information on our website servers.
                      Payment processing is handled by the applicable payment
                      service provider.
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* 5 */}
              <section
                id="website-usage"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Eye}
                  title="5. Website Usage Information"
                />

                <ContentBox>
                  <p>
                    When you visit our website, certain technical information
                    may be collected automatically.
                  </p>

                  <ul>
                    <li>
                      IP address.
                    </li>
                    <li>
                      Browser type and version.
                    </li>
                    <li>
                      Operating system and device type.
                    </li>
                    <li>
                      Pages visited.
                    </li>
                    <li>
                      Referring website or source.
                    </li>
                    <li>
                      Approximate session information.
                    </li>
                    <li>
                      Error and diagnostic information.
                    </li>
                  </ul>

                  <p>
                    This information may be used to maintain website security,
                    understand website usage, troubleshoot technical problems,
                    and improve website performance.
                  </p>
                </ContentBox>
              </section>

              {/* 6 */}
              <section
                id="cookies"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Cookie}
                  title="6. Cookies & Similar Technologies"
                />

                <ContentBox>
                  <p>
                    We may use cookies, local storage, session storage, and
                    similar technologies to operate and improve our website.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoCard
                      title="Necessary Technologies"
                      items={[
                        'Authentication and session management',
                        'Security features',
                        'Website preferences',
                        'Form and session state',
                      ]}
                    />

                    <InfoCard
                      title="Analytics & Performance"
                      items={[
                        'Website traffic analysis',
                        'Performance monitoring',
                        'Error monitoring',
                        'Understanding user interaction',
                      ]}
                    />
                  </div>

                  <p className="text-gray-400 text-sm">
                    You can manage or delete cookies through your browser
                    settings. Disabling certain cookies may affect some
                    website functionality.
                  </p>
                </ContentBox>
              </section>

              {/* 7 */}
              <section
                id="how-used"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={RefreshCw}
                  title="7. How We Use Information"
                />

                <ContentBox>
                  <p>
                    We may use collected information for the following
                    purposes:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Responding to enquiries and contact requests',
                      'Preparing quotations and proposals',
                      'Providing web development services',
                      'Managing client projects',
                      'Processing payments and maintaining transaction records',
                      'Issuing invoices and payment confirmations',
                      'Providing customer support',
                      'Managing the referral program',
                      'Processing eligible referral commissions',
                      'Preventing fraud and unauthorized activity',
                      'Improving website functionality and user experience',
                      'Maintaining website security',
                      'Complying with applicable legal and accounting obligations',
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 bg-black/40 rounded-xl p-3 border border-red-600/10"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />

                        <span className="text-gray-400 text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </ContentBox>
              </section>

              {/* 8 */}
              <section
                id="referral-information"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Users}
                  title="8. Referral Program Information"
                />

                <ContentBox>
                  <p>
                    If you participate in our referral program, we may collect
                    information necessary to manage referrals and commission
                    payments.
                  </p>

                  <ul>
                    <li>
                      Referral partner name.
                    </li>
                    <li>
                      Email address and phone number.
                    </li>
                    <li>
                      Referral partner account information.
                    </li>
                    <li>
                      Referred client's name and contact details.
                    </li>
                    <li>
                      Referral source or referral code.
                    </li>
                    <li>
                      Referral status.
                    </li>
                    <li>
                      Commission amount and payout status.
                    </li>
                    <li>
                      Payment or bank details where required for payout.
                    </li>
                  </ul>

                  <p>
                    Referral information is used to verify referrals,
                    calculate eligible commissions, prevent duplicate or
                    fraudulent referrals, and process payouts.
                  </p>

                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">
                      Referral Privacy
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      Referral partners should only submit personal
                      information of another person where they have a
                      legitimate reason and, where required by applicable law,
                      the appropriate permission or authorization to do so.
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* 9 */}
              <section
                id="data-sharing"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Shield}
                  title="9. Data Sharing & Service Providers"
                />

                <ContentBox>
                  <p>
                    We do not sell personal information as a business
                    activity. We may share information with trusted third
                    parties when reasonably necessary to provide our services,
                    process transactions, maintain our website, or comply with
                    legal obligations.
                  </p>

                  <ProviderCard
                    icon={CreditCard}
                    title="Payment Providers"
                    text="Payment-related information may be processed by our payment gateway or payment service provider to complete transactions, refunds, and payment-related requests."
                  />

                  <ProviderCard
                    icon={Server}
                    title="Hosting & Infrastructure Providers"
                    text="We may use hosting, database, storage, security, and infrastructure providers to operate our website and applications."
                  />

                  <ProviderCard
                    icon={Mail}
                    title="Communication Providers"
                    text="We may use email, messaging, or communication services to respond to enquiries, provide project updates, and deliver transactional messages."
                  />

                  <ProviderCard
                    icon={Globe}
                    title="Third-Party Services"
                    text="Projects may use third-party APIs, analytics tools, hosting providers, domain services, or other integrations where required by the project."
                  />

                  <ProviderCard
                    icon={GavelIcon}
                    title="Legal Requirements"
                    text="Information may be disclosed where required by applicable law, legal process, court order, government request, or to protect our legal rights, users, property, or security."
                  />
                </ContentBox>
              </section>

              {/* 10 */}
              <section
                id="data-security"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Lock}
                  title="10. Data Security"
                />

                <ContentBox>
                  <p>
                    We take reasonable technical and organizational measures
                    to protect personal information against unauthorized
                    access, loss, misuse, alteration, or disclosure.
                  </p>

                  <ul>
                    <li>
                      HTTPS/TLS encryption where supported.
                    </li>
                    <li>
                      Access controls for administrative systems.
                    </li>
                    <li>
                      Authentication controls for accounts.
                    </li>
                    <li>
                      Reasonable security practices for databases and
                      applications.
                    </li>
                    <li>
                      Limited access to personal information based on
                      operational requirements.
                    </li>
                  </ul>

                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">
                      Important
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      No method of transmission over the Internet or method of
                      electronic storage is completely secure. Therefore, we
                      cannot guarantee absolute security of information.
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* 11 */}
              <section
                id="data-retention"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Clock}
                  title="11. Data Retention"
                />

                <ContentBox>
                  <p>
                    We retain personal information only for as long as
                    reasonably necessary for the purposes described in this
                    Privacy Policy, including providing services, maintaining
                    records, resolving disputes, preventing fraud, and
                    satisfying legal, accounting, or regulatory requirements.
                  </p>

                  <div className="space-y-4">
                    <RetentionCard
                      title="Client & Contact Information"
                      text="Generally retained while required for communication, service delivery, support, or legitimate business records."
                    />

                    <RetentionCard
                      title="Project Information"
                      text="May be retained for the duration of the project and for a reasonable period afterwards for support, maintenance, records, or dispute resolution."
                    />

                    <RetentionCard
                      title="Payment & Invoice Records"
                      text="May be retained for the period required for accounting, taxation, legal, fraud prevention, and business record purposes."
                    />

                    <RetentionCard
                      title="Referral Records"
                      text="May be retained for referral verification, commission processing, accounting, fraud prevention, and dispute resolution."
                    />

                    <RetentionCard
                      title="Website Technical Logs"
                      text="May be retained for a reasonable period depending on security, operational, and technical requirements."
                    />
                  </div>
                </ContentBox>
              </section>

              {/* 12 */}
              <section
                id="your-rights"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={UserCheck}
                  title="12. Your Privacy Rights"
                />

                <ContentBox>
                  <p>
                    Depending on applicable law and your circumstances, you
                    may have rights regarding your personal information.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        title: 'Access',
                        desc: 'Request access to personal information we hold about you.',
                      },
                      {
                        title: 'Correction',
                        desc: 'Request correction of inaccurate or incomplete information.',
                      },
                      {
                        title: 'Deletion',
                        desc: 'Request deletion of information where legally applicable.',
                      },
                      {
                        title: 'Withdrawal of Consent',
                        desc: 'Withdraw consent where processing is based on consent.',
                      },
                      {
                        title: 'Marketing Preferences',
                        desc: 'Opt out of certain marketing communications.',
                      },
                      {
                        title: 'Information Requests',
                        desc: 'Ask questions about how your information is processed.',
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="bg-black/40 rounded-xl p-4 border border-red-600/10"
                      >
                        <h5 className="text-white font-semibold mb-1 text-sm">
                          {item.title}
                        </h5>

                        <p className="text-gray-400 text-sm">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-gray-400 text-sm">
                    To make a privacy request, contact us using the details
                    provided below. We may need to verify your identity before
                    processing certain requests.
                  </p>

                  <p className="text-gray-400 text-sm">
                    Some requests may be subject to legal, contractual,
                    security, accounting, or other applicable limitations.
                  </p>
                </ContentBox>
              </section>

              {/* 13 */}
              <section
                id="contact"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={Mail}
                  title="13. Contact Information"
                />

                <ContentBox>
                  <p>
                    If you have questions, concerns, or requests regarding
                    this Privacy Policy or our handling of your information,
                    please contact us.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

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
                    <h5 className="text-white font-semibold mb-2">
                      Business Identity
                    </h5>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      <strong className="text-white">
                        {BUSINESS.name}
                      </strong>
                      <br />

                      Website:{' '}
                      <span className="text-red-400">
                        {BUSINESS.website}
                      </span>
                      <br />

                      Email:{' '}
                      <span className="text-red-400">
                        {BUSINESS.email}
                      </span>
                    </p>
                  </div>
                </ContentBox>
              </section>

              {/* 14 */}
              <section
                id="policy-updates"
                className="scroll-mt-28"
              >
                <SectionHeader
                  icon={RefreshCw}
                  title="14. Policy Updates"
                />

                <ContentBox>
                  <p>
                    We may update this Privacy Policy from time to time to
                    reflect changes in our services, website, business
                    practices, technology, or applicable legal requirements.
                  </p>

                  <ul>
                    <li>
                      The "Last updated" date will be updated when this policy
                      changes.
                    </li>
                    <li>
                      Material changes may be communicated through the website
                      or other appropriate communication channels where
                      necessary.
                    </li>
                    <li>
                      We encourage you to review this page periodically.
                    </li>
                  </ul>

                  <p>
                    The updated Privacy Policy will become effective when
                    published on this page unless otherwise stated.
                  </p>
                </ContentBox>
              </section>

              {/* Final CTA */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-red-500" />
                </div>

                <h3 className="font-display text-xl md:text-2xl text-white mb-3">
                  Questions About Your Privacy?
                </h3>

                <p className="text-gray-400 text-sm mb-5 max-w-xl mx-auto">
                  If you have any questions about how we collect or use
                  information, please contact us.
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Email Us
                  </a>

                  <Link
                    to="/contact"
                    className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                    Contact Page
                  </Link>
                </div>
              </div>

              {/* Legal Links */}
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-6 border-t border-white/10">
                <Link
                  to="/terms-and-conditions"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>

                <Link
                  to="/refund-cancellation"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Refund & Cancellation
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

function InfoCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
      <h4 className="text-white font-semibold mb-3">
        {title}
      </h4>

      <ul className="list-disc pl-5 space-y-1.5 text-gray-400 text-sm">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ProviderCard({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 shrink-0 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-red-500" />
        </div>

        <div>
          <h5 className="text-white font-semibold mb-1.5">
            {title}
          </h5>

          <p className="text-gray-400 text-sm leading-relaxed">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

function RetentionCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-black/40 rounded-xl p-4 border border-red-600/10">
      <CheckCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />

      <div>
        <h5 className="text-white font-semibold text-sm mb-1">
          {title}
        </h5>

        <p className="text-gray-400 text-sm leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
}

function GavelIcon({
  className,
}: {
  className?: string;
}) {
  return <Gavel className={className} />;
}