import { Link } from 'react-router-dom';
import type { ReactNode, ReactElement } from 'react';
import {
  FileText,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Clock,
  Globe,
  User,
  Briefcase,
  CreditCard,
  Shield,
  Scale,
  AlertTriangle,
  Ban,
  Gavel,
  RefreshCw,
  Award,
  Users,
  Handshake,
  Wallet,
  CheckCircle,
} from 'lucide-react';

const BUSINESS = {
  name: 'Shantanu Bhora',
  email: 'newstack8810@gmail.com',
  phone: '8810524651',
  address:
    'A-309, 2nd Floor, Landmark Vijay Vihar Petrol Pump & Mount Abu Junior School, Sector-4, Rohini, Delhi-85, India',
  website: 'shantanubhora.in',
  lastUpdated: 'September 25, 2026',
  country: 'India',
};

const sections = [
  {
    id: 'website-usage',
    title: 'Website Usage',
    icon: Globe,
  },
  {
    id: 'web-development-services',
    title: 'Web Development Services',
    icon: Briefcase,
  },
  {
    id: 'client-engagement',
    title: 'Client Engagement',
    icon: Handshake,
  },
  {
    id: 'pricing',
    title: 'Pricing & Quotations',
    icon: CreditCard,
  },
  {
    id: 'payments',
    title: 'Payment Terms',
    icon: Wallet,
  },
  {
    id: 'project-scope',
    title: 'Project Scope & Deliverables',
    icon: CheckCircle,
  },
  {
    id: 'client-responsibilities',
    title: 'Client Responsibilities',
    icon: User,
  },
  {
    id: 'revisions',
    title: 'Revisions & Change Requests',
    icon: RefreshCw,
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: Shield,
  },
  {
    id: 'referral-program',
    title: 'Referral Program',
    icon: Users,
  },
  {
    id: 'referral-commission',
    title: 'Referral Commission & Payouts',
    icon: Award,
  },
  {
    id: 'prohibited',
    title: 'Prohibited Activities',
    icon: Ban,
  },
  {
    id: 'cancellation',
    title: 'Cancellation & Refunds',
    icon: RefreshCw,
  },
  {
    id: 'termination',
    title: 'Suspension & Termination',
    icon: AlertTriangle,
  },
  {
    id: 'liability',
    title: 'Limitation of Liability',
    icon: Scale,
  },
  {
    id: 'changes',
    title: 'Changes to Services & Referral Program',
    icon: FileText,
  },
  {
    id: 'contact',
    title: 'Contact Information',
    icon: Mail,
  },
  {
    id: 'governing-law',
    title: 'Governing Law & Jurisdiction',
    icon: Gavel,
  },
];

function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
        <Icon className="w-5 h-5 text-purple-400" />
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-white">
        {title}
      </h2>
    </div>
  );
}

function ContentBox({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="card-gradient rounded-2xl p-6 md:p-8 space-y-4 text-gray-300 leading-relaxed">
      {Array.isArray(children)
        ? children.map((child, index) => {
            if (
              child &&
              typeof child === 'object' &&
              'type' in child &&
              (child as ReactElement).type === 'ul'
            ) {
              return (
                <div
                  key={index}
                  className="list-disc pl-6 space-y-2 text-gray-400"
                >
                  {(child as ReactElement<{ children?: ReactNode }>).props
                    .children}
                </div>
              );
            }

            return <div key={index}>{child}</div>;
          })
        : children}
    </div>
  );
}

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-950 to-blue-900/10" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link
              to="/"
              className="hover:text-white transition-colors"
            >
              Home
            </Link>

            <ChevronRight className="w-4 h-4" />

            <span className="text-gray-200">
              Terms & Conditions
            </span>
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-6">
              <FileText className="w-4 h-4" />
              Legal Information
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Terms & Conditions
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-400 leading-relaxed">
              These Terms & Conditions govern your use of{' '}
              <span className="text-white font-medium">
                {BUSINESS.website}
              </span>{' '}
              and the web development services and referral program provided
              by <span className="text-white font-medium">{BUSINESS.name}</span>.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Last Updated: {BUSINESS.lastUpdated}
              </div>

              <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-600" />

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {BUSINESS.country}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          {/* Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card-gradient rounded-2xl p-5 border border-white/5">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Contents
              </h3>

              <nav className="space-y-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <section.icon className="w-4 h-4 shrink-0" />

                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="space-y-8">
            {/* Introduction */}
            <div className="card-gradient rounded-2xl p-6 md:p-8 border border-purple-500/10">
              <p className="text-gray-300 leading-relaxed">
                Welcome to{' '}
                <span className="text-white font-semibold">
                  {BUSINESS.website}
                </span>
                . These Terms & Conditions constitute a legally binding
                agreement between you and{' '}
                <span className="text-white font-semibold">
                  {BUSINESS.name}
                </span>
                . By accessing this website, requesting our services,
                purchasing services, or participating in our referral program,
                you agree to comply with these Terms & Conditions.
              </p>

              <p className="text-gray-400 leading-relaxed mt-4">
                If you do not agree with any part of these terms, please do
                not use our website or services.
              </p>
            </div>

            {/* 1 */}
            <section id="website-usage">
              <SectionHeader
                icon={Globe}
                title="1. Website Usage"
              />

              <ContentBox>
                <p>
                  You may use this website for lawful purposes only. You agree
                  not to use the website in any manner that may damage,
                  disable, overburden, or impair the website or interfere with
                  another user's access.
                </p>

                <p>
                  You must not attempt to gain unauthorized access to any
                  account, server, database, or other systems connected to this
                  website.
                </p>

                <ul>
                  <li>
                    Do not use the website for fraudulent or unlawful
                    activities.
                  </li>
                  <li>
                    Do not upload malicious code, viruses, or harmful
                    software.
                  </li>
                  <li>
                    Do not attempt to compromise website security.
                  </li>
                  <li>
                    Do not copy or misuse website content without permission.
                  </li>
                </ul>
              </ContentBox>
            </section>

            {/* 2 */}
            <section id="web-development-services">
              <SectionHeader
                icon={Briefcase}
                title="2. Web Development Services"
              />

              <ContentBox>
                <p>
                  {BUSINESS.name} provides web development and related digital
                  services. Services may include, but are not limited to:
                </p>

                <ul>
                  <li>Website design and development</li>
                  <li>Business websites</li>
                  <li>Landing pages</li>
                  <li>E-commerce websites</li>
                  <li>Web applications</li>
                  <li>Frontend and backend development</li>
                  <li>Website maintenance</li>
                  <li>Website updates and modifications</li>
                  <li>Database integration</li>
                  <li>Payment gateway integration</li>
                  <li>Third-party API integration</li>
                  <li>Hosting and deployment assistance</li>
                </ul>

                <p>
                  The exact services provided will depend on the project
                  requirements agreed upon between the client and{' '}
                  {BUSINESS.name}.
                </p>
              </ContentBox>
            </section>

            {/* 3 */}
            <section id="client-engagement">
              <SectionHeader
                icon={Handshake}
                title="3. Client Engagement"
              />

              <ContentBox>
                <p>
                  Before starting a project, the client and{' '}
                  {BUSINESS.name} may agree upon the project requirements,
                  scope, estimated timeline, pricing, deliverables, and
                  payment schedule.
                </p>

                <p>
                  Project communication may take place through email, phone,
                  WhatsApp, meetings, or other communication methods agreed
                  upon by both parties.
                </p>

                <p>
                  A project may begin only after the required information,
                  approvals, and applicable advance payment have been received.
                </p>
              </ContentBox>
            </section>

            {/* 4 */}
            <section id="pricing">
              <SectionHeader
                icon={CreditCard}
                title="4. Pricing & Quotations"
              />

              <ContentBox>
                <p>
                  Pricing for each project depends on the project's scope,
                  features, complexity, technology requirements, integrations,
                  and estimated development effort.
                </p>

                <p>
                  Any quotation provided to a client may include the agreed
                  development scope and applicable charges.
                </p>

                <p>
                  Additional features or requirements that are outside the
                  original agreed scope may result in additional charges.
                </p>

                <p>
                  A quotation may have a validity period specified in the
                  quotation or proposal.
                </p>
              </ContentBox>
            </section>

            {/* 5 */}
            <section id="payments">
              <SectionHeader
                icon={Wallet}
                title="5. Payment Terms"
              />

              <ContentBox>
                <p>
                  Clients are required to make payments according to the
                  payment schedule agreed for the project.
                </p>

                <ul>
                  <li>
                    An advance payment may be required before development
                    begins.
                  </li>
                  <li>
                    Milestone payments may be required for larger projects.
                  </li>
                  <li>
                    Final payment may be required before final delivery,
                    deployment, or transfer of specified project assets.
                  </li>
                  <li>
                    Payment gateway or transaction charges, where applicable,
                    may be borne by the client if agreed in advance.
                  </li>
                </ul>

                <p>
                  Work may be paused if an agreed payment becomes overdue.
                </p>
              </ContentBox>
            </section>

            {/* 6 */}
            <section id="project-scope">
              <SectionHeader
                icon={CheckCircle}
                title="6. Project Scope & Deliverables"
              />

              <ContentBox>
                <p>
                  Development work will be performed according to the scope
                  agreed with the client.
                </p>

                <p>
                  The project scope may specify the pages, features,
                  integrations, design requirements, technology, and other
                  deliverables.
                </p>

                <p>
                  Features or functionality that are not included in the
                  agreed scope may be treated as additional work.
                </p>

                <p>
                  Third-party services such as hosting, domain registration,
                  payment gateways, APIs, plugins, email services, or other
                  external platforms may be subject to separate fees and their
                  own terms.
                </p>
              </ContentBox>
            </section>

            {/* 7 */}
            <section id="client-responsibilities">
              <SectionHeader
                icon={User}
                title="7. Client Responsibilities"
              />

              <ContentBox>
                <p>
                  The client is responsible for providing accurate and
                  necessary information required for the project.
                </p>

                <ul>
                  <li>
                    Providing content, images, logos, documents, and other
                    required materials.
                  </li>
                  <li>
                    Providing accurate business and contact information.
                  </li>
                  <li>
                    Providing timely feedback and approvals.
                  </li>
                  <li>
                    Ensuring that supplied content does not violate applicable
                    laws or third-party rights.
                  </li>
                  <li>
                    Providing required access to hosting, domains, APIs, or
                    third-party services when necessary.
                  </li>
                </ul>

                <p>
                  Delays in receiving required information or approvals may
                  affect the project timeline.
                </p>
              </ContentBox>
            </section>

            {/* 8 */}
            <section id="revisions">
              <SectionHeader
                icon={RefreshCw}
                title="8. Revisions & Change Requests"
              />

              <ContentBox>
                <p>
                  The number of revisions included in a project may depend on
                  the quotation or project agreement.
                </p>

                <p>
                  Minor changes within the agreed scope may be included where
                  applicable.
                </p>

                <p>
                  Major design changes, new features, additional pages,
                  functionality changes, or requirements introduced after
                  approval may be treated as additional work.
                </p>

                <p>
                  Additional charges and timelines for such work will be
                  communicated to the client where applicable.
                </p>
              </ContentBox>
            </section>

            {/* 9 */}
            <section id="intellectual-property">
              <SectionHeader
                icon={Shield}
                title="9. Intellectual Property"
              />

              <ContentBox>
                <p>
                  Ownership and usage rights for project-specific deliverables
                  will depend on the agreement between the client and{' '}
                  {BUSINESS.name}.
                </p>

                <p>
                  Unless otherwise agreed, pre-existing code, reusable
                  components, frameworks, libraries, development tools,
                  templates, techniques, and third-party materials remain
                  subject to their respective ownership and licensing terms.
                </p>

                <p>
                  Third-party software, libraries, fonts, images, APIs, and
                  other resources may be governed by their own licenses.
                </p>

                <p>
                  The client is responsible for ensuring that materials
                  supplied by the client can legally be used in the project.
                </p>
              </ContentBox>
            </section>

            {/* 10 */}
            <section id="referral-program">
              <SectionHeader
                icon={Users}
                title="10. Referral Program"
              />

              <ContentBox>
                <p>
                  {BUSINESS.name} may operate a referral program for individuals
                  or partners who introduce potential clients for web
                  development services.
                </p>

                <p>
                  A referral partner may receive a commission when an eligible
                  referral becomes a qualifying paid client, subject to the
                  applicable referral rules.
                </p>

                <p>
                  Participation in the referral program does not guarantee
                  that every referral will result in a commission.
                </p>

                <ul>
                  <li>
                    The referred person must be a genuine potential client.
                  </li>
                  <li>
                    Duplicate or previously known leads may not qualify.
                  </li>
                  <li>
                    Self-referrals may not qualify unless specifically
                    approved.
                  </li>
                  <li>
                    The referral must be attributable to the registered
                    referral partner.
                  </li>
                  <li>
                    The resulting client must complete the applicable payment
                    requirements.
                  </li>
                </ul>

                <p>
                  {BUSINESS.name} may review and validate referrals before
                  approving commission eligibility.
                </p>
              </ContentBox>
            </section>

            {/* 11 */}
            <section id="referral-commission">
              <SectionHeader
                icon={Award}
                title="11. Referral Commission & Payouts"
              />

              <ContentBox>
                <p>
                  Referral commission rates and eligibility requirements may
                  vary depending on the applicable referral offer or agreement.
                </p>

                <p>
                  A commission becomes payable only after the referred client
                  has completed the qualifying payment and the referral has
                  been verified.
                </p>

                <p>
                  Referral payouts may be processed through the payment method
                  supported by the referral program.
                </p>

                <ul>
                  <li>
                    Referral information must be accurate and complete.
                  </li>
                  <li>
                    The referral partner must provide valid payout details when
                    requested.
                  </li>
                  <li>
                    Incorrect bank or payment details may delay the payout.
                  </li>
                  <li>
                    Pending, cancelled, refunded, disputed, or fraudulent
                    transactions may not qualify for commission.
                  </li>
                  <li>
                    Commission calculations may be subject to applicable
                    deductions, taxes, or adjustments where required.
                  </li>
                </ul>

                <p>
                  {BUSINESS.name} reserves the right to verify referral
                  activity before processing a payout.
                </p>
              </ContentBox>
            </section>

            {/* 12 */}
            <section id="prohibited">
              <SectionHeader
                icon={Ban}
                title="12. Prohibited Activities"
              />

              <ContentBox>
                <p>
                  Users and referral partners must not use the website,
                  services, or referral program for fraudulent, abusive, or
                  unlawful activities.
                </p>

                <ul>
                  <li>Creating fake referrals or fake client accounts.</li>
                  <li>Submitting duplicate or misleading leads.</li>
                  <li>Using spam to generate referrals.</li>
                  <li>
                    Making false claims about {BUSINESS.name} or its services.
                  </li>
                  <li>
                    Misrepresenting yourself as an employee or authorized
                    representative.
                  </li>
                  <li>
                    Using unauthorized promotional material or trademarks.
                  </li>
                  <li>
                    Attempting to manipulate referral tracking or commissions.
                  </li>
                  <li>
                    Using automated methods to abuse the referral system.
                  </li>
                </ul>

                <p>
                  Suspected fraudulent activity may result in commission
                  cancellation, account suspension, or termination.
                </p>
              </ContentBox>
            </section>

            {/* 13 */}
            <section id="cancellation">
              <SectionHeader
                icon={RefreshCw}
                title="13. Cancellation & Refunds"
              />

              <ContentBox>
                <p>
                  Cancellation and refund eligibility depends on the nature of
                  the service, work already completed, project stage, and the
                  agreed payment terms.
                </p>

                <p>
                  Once development work has started, payments for completed
                  work, allocated development time, third-party expenses, or
                  delivered work may not be refundable unless otherwise agreed.
                </p>

                <p>
                  If a project is cancelled before work begins, any applicable
                  refund will be considered according to the specific project
                  agreement and applicable expenses.
                </p>

                <p>
                  Referral commissions associated with cancelled, refunded, or
                  reversed client payments may be cancelled or adjusted.
                </p>

                <p>
                  For more information about cancellations and refunds, please
                  refer to the{' '}
                  <Link
                    to="/refund-cancellation"
                    className="text-purple-400 hover:text-purple-300 underline"
                  >
                    Refund & Cancellation Policy
                  </Link>
                  .
                </p>
              </ContentBox>
            </section>

            {/* 14 */}
            <section id="termination">
              <SectionHeader
                icon={AlertTriangle}
                title="14. Suspension & Termination"
              />

              <ContentBox>
                <p>
                  We may suspend or terminate access to the website, referral
                  program, or related services where necessary, including in
                  cases involving:
                </p>

                <ul>
                  <li>Fraudulent activity.</li>
                  <li>Violation of these Terms & Conditions.</li>
                  <li>Abuse of the referral program.</li>
                  <li>Unlawful activity.</li>
                  <li>Security risks.</li>
                  <li>False or misleading information.</li>
                </ul>

                <p>
                  Termination does not remove any payment obligations or other
                  rights and responsibilities that arose before termination.
                </p>
              </ContentBox>
            </section>

            {/* 15 */}
            <section id="liability">
              <SectionHeader
                icon={Scale}
                title="15. Limitation of Liability"
              />

              <ContentBox>
                <p>
                  {BUSINESS.name} will make reasonable efforts to provide
                  agreed services professionally and within the agreed scope.
                </p>

                <p>
                  However, we are not responsible for failures or delays caused
                  by circumstances outside our reasonable control, including
                  third-party hosting providers, payment gateways, APIs,
                  internet outages, domain providers, external software, or
                  other third-party services.
                </p>

                <p>
                  We are not responsible for losses resulting from inaccurate
                  information, unauthorized access caused by the client's own
                  credentials, misuse of the delivered website, or third-party
                  service failures.
                </p>
              </ContentBox>
            </section>

            {/* 16 */}
            <section id="changes">
              <SectionHeader
                icon={FileText}
                title="16. Changes to Services & Referral Program"
              />

              <ContentBox>
                <p>
                  {BUSINESS.name} may modify, update, suspend, or discontinue
                  any website feature, service, pricing structure, or referral
                  program rule.
                </p>

                <p>
                  Where appropriate, significant changes to these Terms &
                  Conditions may be published on this page with an updated
                  effective date.
                </p>

                <p>
                  Continued use of the website or participation in the
                  referral program after changes are published constitutes
                  acceptance of the updated terms.
                </p>
              </ContentBox>
            </section>

            {/* 17 */}
            <section id="contact">
              <SectionHeader
                icon={Mail}
                title="17. Contact Information"
              />

              <ContentBox>
                <p>
                  If you have questions regarding these Terms & Conditions,
                  web development services, payments, cancellations, or the
                  referral program, you can contact us using the information
                  below.
                </p>

                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  {/* Email */}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="card-gradient rounded-xl p-5 border border-white/5 hover:border-purple-500/40 transition-colors"
                  >
                    <Mail className="w-6 h-6 text-purple-400 mb-3" />

                    <p className="text-sm text-gray-400 mb-1">
                      Email
                    </p>

                    <p className="text-white break-all">
                      {BUSINESS.email}
                    </p>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="card-gradient rounded-xl p-5 border border-white/5 hover:border-purple-500/40 transition-colors"
                  >
                    <Phone className="w-6 h-6 text-purple-400 mb-3" />

                    <p className="text-sm text-gray-400 mb-1">
                      Phone
                    </p>

                    <p className="text-white">
                      {BUSINESS.phone}
                    </p>
                  </a>

                  {/* Address */}
                  <div className="card-gradient rounded-xl p-5 border border-white/5">
                    <MapPin className="w-6 h-6 text-purple-400 mb-3" />

                    <p className="text-sm text-gray-400 mb-1">
                      Business Address
                    </p>

                    <p className="text-white text-sm leading-relaxed">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>

                <div className="mt-6 p-5 rounded-xl bg-purple-500/5 border border-purple-500/10">
                  <p className="text-gray-300">
                    <span className="font-semibold text-white">
                      Website:
                    </span>{' '}
                    {BUSINESS.website}
                  </p>
                </div>
              </ContentBox>
            </section>

            {/* 18 */}
            <section id="governing-law">
              <SectionHeader
                icon={Gavel}
                title="18. Governing Law & Jurisdiction"
              />

              <ContentBox>
                <p>
                  These Terms & Conditions shall be governed by and interpreted
                  in accordance with the applicable laws of India.
                </p>

                <p>
                  Any dispute arising from the use of this website, the
                  services, payments, or the referral program shall be subject
                  to the applicable courts and legal jurisdiction in India.
                </p>

                <p>
                  Nothing in these Terms & Conditions is intended to limit any
                  rights or protections that cannot legally be excluded under
                  applicable law.
                </p>
              </ContentBox>
            </section>

            {/* Final Contact Card */}
            <div className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-900/20 via-gray-900 to-blue-900/10 p-8 md:p-10">
              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    Questions About These Terms?
                  </h2>
                </div>

                <p className="text-gray-400 leading-relaxed max-w-2xl">
                  If you have any questions about our web development
                  services, payment terms, referral program, cancellations, or
                  these Terms & Conditions, please contact us.
                </p>

                <div className="flex flex-wrap gap-4 mt-6">
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email Us
                  </a>

                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call Us
                  </a>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                    Contact Page
                  </Link>
                </div>
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-6 border-t border-white/10">
              <Link
                to="/privacy-policy"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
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

            {/* Copyright */}
            <div className="text-center text-sm text-gray-500 pt-2">
              © {new Date().getFullYear()} {BUSINESS.name}. All rights
              reserved.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}