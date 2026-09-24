import { Link } from 'react-router-dom';
import {
  Shield,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

export default function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-red-600/20 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-5"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg shadow-red-900/20">
                <Shield
                  className="w-6 h-6 text-white"
                  strokeWidth={2.5}
                />
              </div>

              <span className="font-display text-xl text-white">
                Shantanu<span className="text-red-500">Bhora</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm max-w-lg leading-relaxed">
              We provide professional web development and custom software
              solutions for businesses, startups and individuals. From
              websites and web applications to custom development and
              AI-powered tools, we build practical digital solutions
              from concept to deployment.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">

              {/* GitHub */}
              <a
                href="https://github.com/ShaaCoder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 hover:border-red-600 hover:bg-red-600 flex items-center justify-center transition-all duration-200"
              >
                <Github className="w-5 h-5 text-white" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 hover:border-red-600 hover:bg-red-600 flex items-center justify-center transition-all duration-200"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>

              {/* Email */}
              <a
                href="mailto:newstack8810@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 hover:border-red-600 hover:bg-red-600 flex items-center justify-center transition-all duration-200"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>

            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-wider mb-5">
              Services
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">

              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Website Development
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Web Applications
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Custom Development
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  AI Tools & Solutions
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Maintenance & Support
                </Link>
              </li>

            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-wider mb-5">
              Company
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">

              <li>
                <Link
                  to="/about"
                  className="hover:text-red-500 transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-red-500 transition-colors"
                >
                  Portfolio
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-red-500 transition-colors"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/blog"
                  className="hover:text-red-500 transition-colors"
                >
                  Blog
                </Link>
              </li>

              <li>
                <Link
                  to="/referral"
                  className="hover:text-red-500 transition-colors"
                >
                  Become a Referral Partner
                </Link>
              </li>

            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Email */}
            <a
              href="mailto:newstack8810@gmail.com"
              className="flex items-start gap-3 group"
            >
              <div className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
                <Mail className="w-4 h-4 text-red-500 group-hover:text-white" />
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Email
                </p>
                <p className="text-sm text-gray-300 mt-1 group-hover:text-white transition-colors">
                  newstack8810@gmail.com
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+918810524651"
              className="flex items-start gap-3 group"
            >
              <div className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
                <Phone className="w-4 h-4 text-red-500 group-hover:text-white" />
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Phone
                </p>
                <p className="text-sm text-gray-300 mt-1 group-hover:text-white transition-colors">
                  +91 88105 24651
                </p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-red-500" />
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Business Address
                </p>

                <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                  A-309, 2nd Floor, Landmark Vijay Vihar Petrol Pump &
                  Mount Abu Junior School, Sector-4, Rohini,
                  Delhi-85, India
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Legal Section */}
        <div className="border-t border-gray-800 mt-10 pt-8">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

            {/* Legal Links */}
            <div>
              <h4 className="text-white text-sm font-medium mb-3">
                Legal
              </h4>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">

                <Link
                  to="/privacy-policy"
                  className="hover:text-red-500 transition-colors"
                >
                  Privacy Policy
                </Link>

                <Link
                  to="/terms-and-conditions"
                  className="hover:text-red-500 transition-colors"
                >
                  Terms & Conditions
                </Link>

                <Link
                  to="/refund-cancellation"
                  className="hover:text-red-500 transition-colors"
                >
                  Refund / Cancellation
                </Link>

                <Link
                  to="/contact"
                  className="hover:text-red-500 transition-colors"
                >
                  Contact
                </Link>

              </div>
            </div>

            {/* Payment Notice */}
            <div className="flex items-start gap-3 max-w-md">
              <div className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4 text-red-500" />
              </div>

              <div>
                <p className="text-sm text-gray-300">
                  Secure Online Payments
                </p>

                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Payments for our services are processed through
                  authorized payment gateway providers using secure
                  payment infrastructure.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Referral Program */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="rounded-xl bg-gradient-to-r from-red-950/30 to-gray-900/30 border border-red-600/10 p-5">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>
                <h4 className="text-white font-medium">
                  Referral Partner Program
                </h4>

                <p className="text-sm text-gray-500 mt-1">
                  Refer clients for eligible web development projects
                  and earn referral commissions according to our
                  referral program terms.
                </p>
              </div>

              <Link
                to="/referral"
                className="inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-400 transition-colors whitespace-nowrap"
              >
                Become a Partner
                <ArrowUpRight className="w-4 h-4" />
              </Link>

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-gray-500">

          <p>
            &copy; {currentYear} Shantanu Bhora. All rights reserved.
          </p>

          <p>
            Website:{' '}
            <a
              href="https://shantanubhora.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              shantanubhora.in
            </a>
          </p>

        </div>

      </div>
    </footer>
  );
}