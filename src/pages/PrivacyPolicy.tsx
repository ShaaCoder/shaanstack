import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, ChevronRight, Clock, RefreshCw, UserCheck, CreditCard, Cookie, Eye, Lock, Database, FileText } from 'lucide-react';

const BUSINESS = {
  name: '[Your Academy Name]',
  email: 'support@[your-academy-domain].com',
  phone: '[+XX XXX XXX XXXX]',
  address: '[Street Address], [City], [State/Region], [Postal Code], [Country]',
  website: '[your-academy-domain].com',
  effectiveDate: '[Month Day, Year]',
  lastUpdated: '[Month Day, Year]',
};

const toc = [
  { id: 'information-collected', label: 'Information We Collect', icon: Database },
  { id: 'account-info', label: 'Account Information', icon: UserCheck },
  { id: 'course-info', label: 'Student, Course & Enrollment', icon: FileText },
  { id: 'payment-info', label: 'Payment-Related Information', icon: CreditCard },
  { id: 'usage-info', label: 'Website Usage Information', icon: Eye },
  { id: 'cookies', label: 'Cookies & Similar Technologies', icon: Cookie },
  { id: 'how-used', label: 'How Information Is Used', icon: RefreshCw },
  { id: 'data-sharing', label: 'Data Sharing & Service Providers', icon: Shield },
  { id: 'data-security', label: 'Data Security', icon: Lock },
  { id: 'data-retention', label: 'Data Retention', icon: Clock },
  { id: 'user-rights', label: 'Your Rights as a User', icon: UserCheck },
  { id: 'contact', label: 'Contact Information', icon: Mail },
  { id: 'policy-updates', label: 'Policy Updates', icon: RefreshCw },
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
            Privacy <span className="text-red-500 text-glow-red">Policy</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
            This Privacy Policy describes how <strong className="text-white">{BUSINESS.name}</strong> ("we", "us", "our")
            collects, uses, stores, shares, and protects your personal information when you use our website, courses,
            and related services. Please read this policy carefully.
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
            </aside>

            {/* Main content */}
            <div className="space-y-12">
              {/* 1 */}
              <section id="information-collected" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Database className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">1. Information We Collect</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    We collect information you provide directly to us and information that is collected automatically
                    when you use our services. We only collect information that is reasonably necessary for the
                    operation of our academy and the delivery of our courses.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Information you voluntarily submit when creating an account, enrolling in a course, or contacting support.</li>
                    <li>Payment and billing information (processed through our payment processors; we do not store full card numbers).</li>
                    <li>Information about your use of our website, courses, and learning tools.</li>
                    <li>Information from cookies and similar technologies as described in this policy.</li>
                  </ul>
                </div>
              </section>

              {/* 2 */}
              <section id="account-info" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">2. Account Information</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>When you create a student account on our platform, we may collect the following account information:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h4 className="text-white font-semibold mb-2">Required</h4>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400 text-sm">
                        <li>Full name</li>
                        <li>Email address</li>
                        <li>Password (stored in hashed form)</li>
                      </ul>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h4 className="text-white font-semibold mb-2">Optional</h4>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400 text-sm">
                        <li>Profile photo</li>
                        <li>Phone number</li>
                        <li>Biography / About section</li>
                        <li>Social media links</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">
                    You are responsible for maintaining the confidentiality of your account credentials and for all
                    activities conducted under your account. Notify us immediately of any unauthorized account use.
                  </p>
                </div>
              </section>

              {/* 3 */}
              <section id="course-info" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">3. Student, Course & Enrollment Information</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>When you enroll in or participate in a course, we may collect and process the following:</p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Course enrollments, access history, and progress (lessons completed, quizzes, assignments).</li>
                    <li>Test and assessment results, grades, and certificates earned.</li>
                    <li>Assignments submitted, projects uploaded, and comments in course discussion forums.</li>
                    <li>Messages exchanged with instructors, teaching assistants, or support staff.</li>
                    <li>Refund or cancellation requests and their outcomes.</li>
                    <li>Referral information (if you joined through a referral link).</li>
                  </ul>
                  <p className="text-gray-400 text-sm">
                    This information is used to deliver course content, track your progress, issue certificates,
                    improve the quality of teaching, and provide educational support.
                  </p>
                </div>
              </section>

              {/* 4 */}
              <section id="payment-info" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">4. Payment-Related Information</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    When you purchase a course or paid service, we collect information necessary to process your payment
                    and maintain a record of the transaction.
                  </p>
                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10 space-y-3">
                    <h4 className="text-white font-semibold">Information we collect:</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-400 text-sm">
                      <li>Billing name, billing email, and billing address (when applicable).</li>
                      <li>Payment amount, currency, course or item purchased.</li>
                      <li>Order ID, Transaction ID / Payment Reference, and payment status.</li>
                      <li>Invoice records and payment history.</li>
                      <li>Refund status, refund amount, and refund transaction references (if applicable).</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">Important</p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      We do <strong className="text-white">NOT</strong> store full payment card numbers, CVV, or
                      sensitive card authentication data on our servers. All card processing is performed by our
                      PCI-DSS compliant payment service provider(s). We only receive limited confirmation data such
                      as the transaction status, transaction reference, last 4 digits, and card brand where provided
                      by the processor.
                    </p>
                  </div>
                </div>
              </section>

              {/* 5 */}
              <section id="usage-info" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">5. Website Usage Information</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    When you visit our website or use our platform, certain information is collected automatically to
                    help us understand how our services are used and to improve performance and security.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>IP address (may be used for approximate geolocation and fraud prevention).</li>
                    <li>Device type, operating system, browser type and version, and screen resolution.</li>
                    <li>Referring website or source, exit pages, and pages visited.</li>
                    <li>Timestamps, session duration, and click/navigation data.</li>
                    <li>Error logs for debugging and service improvement.</li>
                  </ul>
                </div>
              </section>

              {/* 6 */}
              <section id="cookies" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Cookie className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">6. Cookies & Similar Technologies</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    We use cookies and similar storage technologies (such as local storage) to operate, secure, and
                    improve our website. A cookie is a small text file stored on your device that helps us recognize
                    you on return visits.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h4 className="text-white font-semibold mb-2">Necessary Cookies</h4>
                      <p className="text-gray-400 text-sm mb-2">Required for the website to function:</p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400 text-sm">
                        <li>Authentication / session cookies</li>
                        <li>CSRF / security tokens</li>
                        <li>Cart / enrollment state</li>
                        <li>Language / region preferences</li>
                      </ul>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h4 className="text-white font-semibold mb-2">Analytics / Performance</h4>
                      <p className="text-gray-400 text-sm mb-2">Used to improve the service (if enabled):</p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400 text-sm">
                        <li>Page visit tracking</li>
                        <li>Traffic source analysis</li>
                        <li>Performance monitoring</li>
                        <li>A/B testing data</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">
                    You can manage or delete cookies through your browser settings. Blocking all cookies may disable
                    some features of our platform (such as staying signed in).
                  </p>
                </div>
              </section>

              {/* 7 */}
              <section id="how-used" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">7. How Information Is Used</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>We use the information we collect for the following purposes:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Providing course access, enrollment, and learning features',
                      'Processing payments, invoices, and refunds',
                      'Sending account, order, and transaction confirmations',
                      'Delivering course updates, announcements, and support responses',
                      'Improving course content, platform UX, and teaching methods',
                      'Preventing fraud, abuse, unauthorized access, and policy violations',
                      'Complying with legal, tax, and accounting obligations',
                      'Sending marketing communications (only where legally permitted and with consent when required)',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2 bg-black/40 rounded-xl p-3 border border-red-600/10">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                        <span className="text-gray-400 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 8 */}
              <section id="data-sharing" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">8. Data Sharing & Service Providers</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    We do <strong className="text-white">not sell</strong> your personal information to third parties.
                    We only share information in the limited circumstances described below:
                  </p>
                  <div className="space-y-3">
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5">Payment Processors</h5>
                      <p className="text-gray-400 text-sm">
                        Payment information is shared with our PCI-DSS compliant payment processor(s) for the sole
                        purpose of completing your transaction, processing refunds, and responding to chargebacks or
                        payment disputes.
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5">Infrastructure & Technology Providers</h5>
                      <p className="text-gray-400 text-sm">
                        We rely on trusted providers (such as our database/hosting provider Supabase, email delivery
                        services, analytics services, and support tools) whose services are necessary to run the
                        platform. Each provider is contractually required to protect your data.
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5">Legal Requirements</h5>
                      <p className="text-gray-400 text-sm">
                        We may disclose information if required by law, court order, government request, or to
                        protect our rights, users, or the public.
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5">Business Transfer</h5>
                      <p className="text-gray-400 text-sm">
                        In the event of a merger, acquisition, or sale of assets, your information may be transferred
                        as part of the transaction, subject to the same or equivalent privacy protections.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 9 */}
              <section id="data-security" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">9. Data Security</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    We take reasonable and appropriate technical and organizational measures to protect the personal
                    information we process against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>HTTPS / TLS encryption for all traffic between your browser and our servers.</li>
                    <li>Encrypted storage for sensitive fields in our database.</li>
                    <li>Hashed and salted passwords (never stored in plain text).</li>
                    <li>Role-based access controls limiting internal access to personal data.</li>
                    <li>Regular security reviews and automated vulnerability scanning.</li>
                  </ul>
                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-1">No method is 100% secure</p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      While we work hard to protect your personal information, no method of transmission over the
                      Internet or method of electronic storage is absolutely secure. We cannot guarantee absolute
                      security. If you believe your account has been compromised, please contact us immediately.
                    </p>
                  </div>
                </div>
              </section>

              {/* 10 */}
              <section id="data-retention" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">10. Data Retention</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    We retain your personal information only for as long as reasonably necessary to fulfill the
                    purposes for which it was collected, including satisfying legal, accounting, or reporting
                    requirements. General retention guidelines are:
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-red-600/20">
                          <th className="text-left py-3 px-4 text-red-500 font-semibold">Data Type</th>
                          <th className="text-left py-3 px-4 text-red-500 font-semibold">Retention Period</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-400">
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">Account records</td>
                          <td className="py-3 px-4">While account is active, plus [X] years after deletion request or closure</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">Enrollment & course progress</td>
                          <td className="py-3 px-4">While enrolled, plus [X] years after course completion or withdrawal</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">Payment & invoice records</td>
                          <td className="py-3 px-4">[X] years from the date of transaction (as required by tax/accounting law)</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-white">Support correspondence</td>
                          <td className="py-3 px-4">[X] years from resolution of the issue</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-white">Analytics / logs</td>
                          <td className="py-3 px-4">Up to [X] months / as applicable</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* 11 */}
              <section id="user-rights" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">11. Your Rights as a User</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Depending on your jurisdiction, you may have certain rights regarding your personal information.
                    These may include:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { title: 'Access', desc: 'Receive a copy of the personal data we hold about you.' },
                      { title: 'Correction', desc: 'Request correction of inaccurate or incomplete data.' },
                      { title: 'Deletion', desc: 'Request deletion of your data, subject to legal exceptions.' },
                      { title: 'Restriction', desc: 'Request restriction of processing in certain cases.' },
                      { title: 'Data Portability', desc: 'Receive your data in a structured, machine-readable format.' },
                      { title: 'Objection', desc: 'Object to certain kinds of processing (e.g., direct marketing).' },
                      { title: 'Withdraw Consent', desc: 'Withdraw consent where processing is based on consent.' },
                      { title: 'Lodge Complaint', desc: 'File a complaint with your local data protection authority.' },
                    ].map((r) => (
                      <div key={r.title} className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                        <h5 className="text-white font-semibold mb-1 text-sm">{r.title}</h5>
                        <p className="text-gray-400 text-sm">{r.desc}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-400 text-sm">
                    To exercise any of these rights, please contact us using the details in the Contact section below.
                    We will respond to legitimate requests within the time period required by applicable law.
                  </p>
                </div>
              </section>

              {/* 12 */}
              <section id="contact" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">12. Contact Information</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8">
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    If you have questions, concerns, or requests related to this Privacy Policy or our handling of
                    your personal information, please contact our Data Protection / Privacy team:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Mail className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Email</h5>
                      <p className="text-gray-400 text-sm break-all">{BUSINESS.email}</p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Phone className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Phone</h5>
                      <p className="text-gray-400 text-sm">{BUSINESS.phone}</p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <MapPin className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Address</h5>
                      <p className="text-gray-400 text-sm">{BUSINESS.address}</p>
                    </div>
                  </div>
                  <div className="mt-6 bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <h5 className="text-white font-semibold mb-2">Business Identity</h5>
                    <p className="text-gray-400 text-sm">
                      <strong className="text-white">{BUSINESS.name}</strong><br />
                      Website: <span className="text-red-400">{BUSINESS.website}</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* 13 */}
              <section id="policy-updates" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">13. Policy Updates</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-5 text-gray-300 leading-relaxed">
                  <p>
                    We may update this Privacy Policy from time to time to reflect changes in our practices, legal
                    requirements, or the services we offer.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>When we make changes, we will update the "Last updated" date at the top of this page.</li>
                    <li>For material changes, we will provide reasonable notice — for example, via email to your registered address or a prominent notice on our website — before the changes take effect.</li>
                    <li>Your continued use of our services after the updated policy takes effect constitutes your acceptance of the revised policy.</li>
                    <li>We encourage you to review this page periodically for the latest information on our privacy practices.</li>
                  </ul>
                </div>
              </section>

              {/* Footer CTA */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 text-center">
                <p className="text-gray-400 text-sm mb-4">
                  Have questions about our privacy practices? Contact our support team.
                </p>
                <Link
                  to="/contact"
                  className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
