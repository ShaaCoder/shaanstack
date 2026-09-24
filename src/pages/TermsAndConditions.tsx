import { Link } from 'react-router-dom';
import {
  FileText, Mail, Phone, MapPin, ChevronRight, Clock, Globe, User, BookOpen, CreditCard,
  Shield, Scale, AlertTriangle, Ban, Gavel, RefreshCw, Monitor, Award, Users,
} from 'lucide-react';

const BUSINESS = {
  name: '[Your Academy Name]',
  email: 'support@[your-academy-domain].com',
  phone: '[+XX XXX XXX XXXX]',
  address: '[Street Address], [City], [State/Region], [Postal Code], [Country]',
  website: '[your-academy-domain].com',
  effectiveDate: '[Month Day, Year]',
  lastUpdated: '[Month Day, Year]',
  governingCountry: '[Country / State / Region]',
  governingCourts: '[Courts of XYZ]',
};

const toc = [
  { id: 'website-usage', label: 'Website Usage', icon: Globe },
  { id: 'student-account', label: 'Student Account', icon: User },
  { id: 'course-enrollment', label: 'Course Enrollment', icon: BookOpen },
  { id: 'course-fees', label: 'Course Fees', icon: CreditCard },
  { id: 'payment-terms', label: 'Payment Terms', icon: CreditCard },
  { id: 'course-access', label: 'Course Access', icon: Monitor },
  { id: 'cancellation-refund', label: 'Cancellation & Refund', icon: RefreshCw },
  { id: 'ip', label: 'Intellectual Property', icon: Award },
  { id: 'prohibited', label: 'Prohibited Activities', icon: Ban },
  { id: 'suspension', label: 'Account Suspension / Termination', icon: Shield },
  { id: 'liability', label: 'Limitation of Liability', icon: Scale },
  { id: 'changes', label: 'Changes to Courses / Services', icon: RefreshCw },
  { id: 'contact', label: 'Contact Information', icon: Mail },
  { id: 'governing', label: 'Governing Law & Jurisdiction', icon: Gavel },
];

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="py-16 md:py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
              <FileText className="w-6 h-6 text-red-500" />
            </div>
            <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em]">
              Legal
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-5">
            Terms &amp; <span className="text-red-500 text-glow-red">Conditions</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
            These Terms and Conditions ("Terms") constitute a legally binding agreement between you
            ("you", "your", the "Student" or "User") and <strong className="text-white">{BUSINESS.name}</strong>
            ("we", "us", "our", the "Academy"). They govern your access to and use of our website,
            online courses, learning platform, and related services (collectively, the "Services").
          </p>
          <div className="mt-8 bg-red-900/10 border border-red-600/30 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-gray-300 text-sm leading-relaxed">
                By registering an account, enrolling in a course, or using any part of our Services,
                you confirm that you have read, understood, and agree to be bound by these Terms in
                full. If you do not agree to any part of these Terms, you must not use our Services.
              </p>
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
            </aside>

            {/* Main content */}
            <div className="space-y-12">
              {/* 1 */}
              <section id="website-usage" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">1. Website Usage</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Our website and platform are provided for your personal, non-commercial, educational
                    use, subject to these Terms. You agree to use our Services only for lawful purposes
                    and in a manner that does not infringe the rights of, or restrict or inhibit the use
                    of, our Services by any third party.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>You must be at least 18 years old, or have the consent of a parent or legal guardian, to create an account and purchase courses.</li>
                    <li>We may, at our sole discretion, update, modify, or discontinue any part of our website or Services at any time without prior notice.</li>
                    <li>Access to our Services may occasionally be restricted to allow for repairs, maintenance, or the introduction of new features.</li>
                    <li>You are responsible for ensuring that all persons who access our Services through your internet connection are aware of these Terms and comply with them.</li>
                  </ul>
                </div>
              </section>

              {/* 2 */}
              <section id="student-account" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">2. Student Account</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    To enroll in a paid course and access certain features of our platform, you must
                    create a student account. When creating an account, you agree to the following:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Provide accurate, current, and complete information during registration.</li>
                    <li>Promptly update your account information to keep it accurate and current.</li>
                    <li>Maintain the security and confidentiality of your login credentials (email and password).</li>
                    <li>Accept responsibility for all activities that occur under your account, whether authorized by you or not.</li>
                    <li>Notify us immediately of any unauthorized use of your account or any other breach of security.</li>
                    <li>You may not transfer, assign, or share your account credentials or account access with any third party.</li>
                  </ul>
                </div>
              </section>

              {/* 3 */}
              <section id="course-enrollment" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">3. Course Enrollment</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    When you enroll in a course on our platform, the following enrollment terms apply
                    in addition to the payment and refund terms described below and in our separate
                    Refund &amp; Cancellation Policy:
                  </p>
                  <div className="space-y-3">
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5 text-sm">Enrollment Confirmation</h5>
                      <p className="text-gray-400 text-sm">
                        Your enrollment in a course is confirmed only after we receive successful payment
                        (or an approved payment arrangement) and you receive an enrollment confirmation
                        from us. Pending or failed payment attempts do not constitute enrollment.
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5 text-sm">Personal, Non-Transferable</h5>
                      <p className="text-gray-400 text-sm">
                        Course enrollment is personal to the enrolled student. Unless explicitly stated
                        otherwise on the course page or in a written agreement, enrollment is not
                        transferable, shareable, or resellable. Sharing your access credentials is a
                        violation of these Terms.
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5 text-sm">Batch &amp; Schedule Changes</h5>
                      <p className="text-gray-400 text-sm">
                        For live, cohort-based, or scheduled courses, we reserve the right to reschedule
                        classes, change instructors, or adjust the batch timing in the event of
                        unforeseen circumstances. Reasonable efforts will be made to notify enrolled
                        students in advance.
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-4 border border-red-600/10">
                      <h5 className="text-white font-semibold mb-1.5 text-sm">Certificates</h5>
                      <p className="text-gray-400 text-sm">
                        Certificates of completion (if offered for a course) will be issued only after
                        you have completed all mandatory course requirements, including lessons,
                        assignments, quizzes, or projects as specified for that course.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4 */}
              <section id="course-fees" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">4. Course Fees</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    All fees displayed on our website, course pages, and checkout process are listed
                    in the currency specified on the relevant page and are subject to the following:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Published fees may be changed at any time without prior notice, but changes do not affect enrollments already completed and confirmed.</li>
                    <li>Unless explicitly stated otherwise, fees do <strong className="text-white">not</strong> include taxes, duties, or payment-processing charges that may be levied by your bank, card issuer, or government. You are responsible for any such additional charges.</li>
                    <li>Promotional discount codes and offers are subject to their stated terms, expiry dates, and eligibility conditions. Discount codes cannot be combined unless explicitly stated.</li>
                    <li>If a pricing or listing error is discovered — even after an order has been placed — we reserve the right to correct the error and either (a) confirm the order at the correct price or (b) cancel the order and refund any amount already paid.</li>
                  </ul>
                </div>
              </section>

              {/* 5 */}
              <section id="payment-terms" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">5. Payment Terms</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    All payments for courses and paid services are processed through our authorized
                    payment service provider(s). The following payment terms apply:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Payment is due in full at the time of enrollment, unless a different payment plan or installment arrangement is expressly offered and agreed in writing.</li>
                    <li>You confirm that the payment method you use (card, wallet, bank transfer, or other) belongs to you, or that you are duly authorized by the owner to use it.</li>
                    <li>We are not liable for any fees, charges, or foreign-exchange losses applied by your card issuer, bank, or payment network during or after the transaction.</li>
                    <li>If a payment is flagged as high-risk, requires additional verification, or is declined by your issuer, enrollment may be delayed or declined until the payment is successfully completed.</li>
                    <li>If you initiate a chargeback or payment dispute without first attempting to resolve the issue with our support team, we may suspend your course access pending resolution.</li>
                  </ul>
                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <p className="text-gray-400 text-sm leading-relaxed">
                      For all payment-related concerns — including debited-but-failed transactions,
                      duplicate payments, refunds, or charge disputes — please first contact our
                      support team before raising a dispute with your bank or payment provider.
                      Our support contact details are listed in the Contact section below and in our
                      separate <Link to="/refund-cancellation" className="text-red-500 hover:text-red-400 underline">Refund &amp; Cancellation Policy</Link>.
                    </p>
                  </div>
                </div>
              </section>

              {/* 6 */}
              <section id="course-access" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">6. Course Access</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Upon confirmed enrollment and successful payment, you will be granted access to
                    the enrolled course content as described on the course page at the time of purchase:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li><strong className="text-white">Self-paced / on-demand courses:</strong> Access duration is stated on the course page. "Lifetime access", where offered, means access for the lifetime that the course is hosted and supported on our platform — or for a minimum period of [X] months / years from the date of purchase, whichever is longer.</li>
                    <li><strong className="text-white">Live / cohort-based courses:</strong> Access to live sessions is limited to the scheduled dates of the enrolled batch. Recordings (if provided) will be made available to enrolled students for the duration stated on the course page.</li>
                    <li>We do not guarantee uninterrupted or error-free access. Scheduled maintenance, temporary outages, or third-party service interruptions may occur.</li>
                    <li>Course content — including lessons, projects, curriculum, and instructors — may be updated, improved, or changed over time without additional charge to already-enrolled students where reasonably possible.</li>
                    <li>If a course is permanently withdrawn before the promised access period ends, we will, at our discretion, either (a) provide equivalent alternative content or (b) offer a pro-rata refund as described in our Refund &amp; Cancellation Policy.</li>
                  </ul>
                </div>
              </section>

              {/* 7 */}
              <section id="cancellation-refund" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">7. Cancellation &amp; Refund</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Cancellations, refund eligibility, non-refundable situations, processing of
                    failed or duplicate payments, and refund timelines are described in our separate
                    and standalone <Link to="/refund-cancellation" className="text-red-500 hover:text-red-400 underline font-medium">Refund &amp; Cancellation Policy</Link>.
                    That policy is incorporated into these Terms by this reference. You should read it
                    carefully before enrolling in or purchasing any course.
                  </p>
                  <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <h5 className="text-white font-semibold mb-2 text-sm">Quick Summary (not a substitute)</h5>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-400 text-sm">
                      <li>Refunds are not automatic and are subject to the eligibility criteria and timelines stated in the Refund &amp; Cancellation Policy.</li>
                      <li>Whether a refund is approved or declined is determined by the Academy in accordance with that policy.</li>
                      <li>Refunds are credited back only to the original payment method used, unless the Academy explicitly agrees otherwise in writing.</li>
                      <li>All refund requests must be submitted through the support channels specified in the Refund &amp; Cancellation Policy and must include the required transaction details.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 8 */}
              <section id="ip" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">8. Intellectual Property</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    All intellectual property rights in and to our website, platform, course materials,
                    and Services — including videos, lectures, slides, notes, assignments, projects,
                    quizzes, source-code examples, design files, logos, trademarks, and other content
                    produced by or for the Academy — are owned by or licensed to <strong className="text-white">{BUSINESS.name}</strong>
                    and are protected by applicable copyright, trademark, and other intellectual-property laws.
                  </p>
                  <h5 className="text-white font-semibold mt-3 mb-2">What you are permitted to do:</h5>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Access, view, and study the course materials for your own personal, non-commercial learning purposes.</li>
                    <li>Download personal copies of materials where a download feature is explicitly provided, solely for your own offline study.</li>
                    <li>Create and share your own work product that you build while learning from the course (e.g., your own portfolio projects, code you write as part of assignments), provided you do not reproduce or substantially copy the course's teaching materials themselves.</li>
                  </ul>
                  <h5 className="text-white font-semibold mt-4 mb-2">What you are NOT permitted to do:</h5>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Reproduce, copy, distribute, re-upload, publicly display, publicly perform, or stream any course material without prior written consent.</li>
                    <li>Record, screenshot (for sharing), mirror, or re-host course videos or lectures on any other platform, website, drive, or network.</li>
                    <li>Use course logos, trademarks, branding, or the Academy's name in a way that suggests endorsement or affiliation without written consent.</li>
                    <li>Create derivative works, compilations, or competing training courses that are substantially based on our course materials or structure.</li>
                  </ul>
                </div>
              </section>

              {/* 9 */}
              <section id="prohibited" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Ban className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">9. Prohibited Activities</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>You agree that you will not, and will not assist or permit any third party to:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Reverse engineer, decompile, disassemble, or attempt to derive the source code of our platform or its software components.',
                      'Use any automated tool, bot, scraper, crawler, or script to access, copy, or extract content from our platform without our written permission.',
                      'Circumvent, disable, or interfere with security, authentication, or access-control features of the platform.',
                      'Upload or transmit malware, viruses, spyware, ransomware, or any malicious code or harmful material.',
                      'Engage in fraudulent activity, including fake accounts, impersonation, referral abuse, or payment fraud.',
                      'Harass, abuse, threaten, or discriminate against instructors, other students, or staff, whether in comments, forums, messages, or elsewhere.',
                      'Post, share, or submit content that is illegal, defamatory, obscene, hateful, discriminatory, infringing, or otherwise objectionable.',
                      'Use the platform to send unsolicited messages, spam, advertisements, or commercial solicitations to instructors or other students.',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2 bg-black/40 rounded-xl p-3 border border-red-600/10">
                        <Ban className="w-3.5 h-3.5 text-red-500 mt-1 shrink-0" />
                        <span className="text-gray-400 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 10 */}
              <section id="suspension" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">10. Account Suspension &amp; Termination</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    We reserve the right, in our sole discretion and without refund unless a refund
                    is separately required by applicable law, to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li><strong className="text-white">Suspend</strong> your account or restrict specific features, temporarily or permanently, if we reasonably suspect a breach of these Terms, fraud, abuse, or illegal activity.</li>
                    <li><strong className="text-white">Terminate</strong> your account entirely for repeated or serious breaches of these Terms.</li>
                    <li><strong className="text-white">Remove</strong> any content, comment, forum post, or submitted material that we believe violates these Terms or is otherwise harmful.</li>
                  </ul>
                  <p className="text-gray-400 text-sm">
                    Where practicable, we will attempt to provide prior notice and an opportunity to
                    remedy the issue before taking permanent action, except where immediate action
                    is reasonably necessary to protect the Academy, its users, or third parties.
                  </p>
                  <p className="text-gray-400 text-sm">
                    You may also terminate your own account at any time by contacting support.
                    Account termination does not relieve you of any obligations accrued before
                    termination or entitle you to a refund except as expressly provided in our
                    Refund &amp; Cancellation Policy.
                  </p>
                </div>
              </section>

              {/* 11 */}
              <section id="liability" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Scale className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">11. Limitation of Liability</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <div className="bg-yellow-900/10 border border-yellow-700/30 rounded-xl p-5">
                    <p className="text-yellow-400 text-sm font-semibold mb-2">
                      Read this section carefully — it limits the Academy's legal liability.
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Our Services are provided on an "as is" and "as available" basis, without
                      warranties of any kind, either express or implied, including but not limited
                      to implied warranties of merchantability, fitness for a particular purpose,
                      or non-infringement. We do not warrant that our Services will be uninterrupted,
                      error-free, secure, or free from viruses or other harmful components.
                    </p>
                  </div>
                  <p>To the maximum extent permitted by applicable law:</p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>In no event shall <strong className="text-white">{BUSINESS.name}</strong>, its instructors, directors, employees, or partners be liable for any indirect, incidental, special, consequential, or punitive damages — including but not limited to loss of profits, revenue, data, business opportunity, or reputation — arising out of or in connection with your use of (or inability to use) our Services.</li>
                    <li>Our <strong className="text-white">total aggregate liability</strong> for any direct claim arising out of or related to these Terms, a specific course, or our Services, shall not exceed the total fees actually paid by you to us for the specific course or service that is the subject of the claim, or [X local currency units], whichever is lower, during the [12]-month period immediately preceding the claim.</li>
                    <li>Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under applicable law, including liability for death or personal injury caused by our negligence, or for our fraud or fraudulent misrepresentation.</li>
                  </ul>
                </div>
              </section>

              {/* 12 */}
              <section id="changes" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">12. Changes to Courses &amp; Services</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    We constantly improve and refine our offering. Therefore, we may — at our
                    reasonable discretion and without incurring liability to you — do any of the
                    following:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-400">
                    <li>Update, revise, add to, or remove lessons, modules, projects, or content from an existing course.</li>
                    <li>Change the instructor for a course, including for already-enrolled batches, provided the change does not materially reduce the course scope.</li>
                    <li>Discontinue or retire a course or a specific course version at any time (subject to the access-duration commitments in Section 6 above).</li>
                    <li>Add, modify, or remove features of the platform or Services, including features provided at no extra charge.</li>
                    <li>Introduce new pricing, fees, or charges for existing or new features or services.</li>
                  </ul>
                  <p className="text-gray-400 text-sm">
                    Where any such change has a materially negative impact on a course you have already
                    enrolled in and paid for, we will offer a reasonable remedy — which may include
                    supplemental content, an alternative course, or a pro-rata refund as determined by
                    us in good faith and in accordance with our Refund &amp; Cancellation Policy.
                  </p>
                </div>
              </section>

              {/* 13 */}
              <section id="contact" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">13. Contact Information</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8">
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    If you have any questions about these Terms, need help with a course, or would
                    like to contact our support team for any reason, please reach us through any of
                    the following channels:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Mail className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Email Support</h5>
                      <p className="text-gray-400 text-sm break-all">{BUSINESS.email}</p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Phone className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Phone</h5>
                      <p className="text-gray-400 text-sm">{BUSINESS.phone}</p>
                    </div>
                    <div className="bg-black/40 rounded-xl p-5 border border-red-600/10">
                      <Users className="w-5 h-5 text-red-500 mb-3" />
                      <h5 className="text-white font-semibold mb-1">Support Hours</h5>
                      <p className="text-gray-400 text-sm">Mon - Fri (excluding public holidays)<br />[XX:XX AM - XX:XX PM] [Timezone]</p>
                    </div>
                  </div>
                  <div className="mt-6 bg-black/40 rounded-xl p-5 border border-red-600/10">
                    <h5 className="text-white font-semibold mb-2">Registered Address</h5>
                    <p className="text-gray-400 text-sm">
                      <strong className="text-white">{BUSINESS.name}</strong><br />
                      {BUSINESS.address}<br />
                      Website: <span className="text-red-400">{BUSINESS.website}</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* 14 */}
              <section id="governing" className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <Gavel className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-white">14. Governing Law &amp; Jurisdiction</h2>
                </div>
                <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    These Terms, their subject matter, their formation, and any dispute or claim
                    (including non-contractual disputes or claims) arising out of or in connection
                    with them, shall be governed by and construed in accordance with the laws of
                    <strong className="text-white"> {BUSINESS.governingCountry}</strong>.
                  </p>
                  <p>
                    Any legal suit, action, or proceeding arising out of, or related to, these Terms
                    or the Services shall be instituted exclusively in the competent courts of
                    <strong className="text-white"> {BUSINESS.governingCourts}</strong>. Each party
                    irrevocably submits to the personal and exclusive jurisdiction of such courts for
                    the purposes of any such suit, action, or proceeding.
                  </p>
                  <p className="text-gray-400 text-sm">
                    If any provision of these Terms is held to be unenforceable or invalid, that
                    provision will be limited or eliminated to the minimum extent necessary so that
                    the remaining provisions of these Terms remain in full force and effect.
                  </p>
                  <p className="text-gray-400 text-sm">
                    No failure or delay by the Academy in exercising any right, power, or remedy
                    under these Terms shall operate as a waiver thereof.
                  </p>
                </div>
              </section>

              {/* Footer CTA */}
              <div className="card-gradient rounded-2xl p-6 md:p-8 text-center">
                <p className="text-gray-400 text-sm mb-4">
                  Still have questions about these Terms, a course, or a recent payment?
                  Reach out to our support team.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    to="/contact"
                    className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Support
                  </Link>
                  <Link
                    to="/refund-cancellation"
                    className="px-6 py-3 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
                  >
                    Read Refund Policy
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
