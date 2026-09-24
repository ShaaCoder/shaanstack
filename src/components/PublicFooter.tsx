import { Link } from 'react-router-dom';
import {
  Shield,
  Github,
  Twitter,
  Linkedin,
  Mail,
} from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer className="bg-black border-t border-red-600/20 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 mb-4"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
                <Shield
                  className="w-6 h-6 text-white"
                  strokeWidth={2.5}
                />
              </div>

              <span className="font-display text-xl text-white">
                WEB<span className="text-red-500">SPIDER</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              We build websites, web apps, custom development solutions,
              and AI tools that help businesses scale. From concept to
              deployment, we've got you covered.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-gray-900 hover:bg-red-600 flex items-center justify-center transition-colors"
              >
                <Github className="w-5 h-5 text-white" />
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-lg bg-gray-900 hover:bg-red-600 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-gray-900 hover:bg-red-600 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>

              <a
                href="mailto:contact@webspideragency.com"
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-gray-900 hover:bg-red-600 flex items-center justify-center transition-colors"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>

            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-wider mb-4">
              Services
            </h4>

            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Web Development
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-red-500 transition-colors"
                >
                  Web Apps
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
                  AI Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-wider mb-4">
              Company
            </h4>

            <ul className="space-y-2 text-sm text-gray-400">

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
                  Contact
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
                  Become a Partner
                </Link>
              </li>

              <li>
                <Link
                  to="/admin"
                  className="hover:text-red-500 transition-colors"
                >
                  Admin Panel
                </Link>
              </li>

            </ul>
          </div>
        </div>

        {/* Legal Section */}
        <div className="border-t border-gray-800 mt-10 pt-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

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

              </div>
            </div>

            {/* Payment Notice */}
            <div className="text-sm text-gray-500 md:text-right">
              <p>
                Secure payments supported through our payment gateway.
              </p>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} WebSpider Agency.
          {' '}
          All rights reserved.
        </div>

      </div>
    </footer>
  );
}