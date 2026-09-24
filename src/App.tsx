import { BrowserRouter, Routes, Route } from 'react-router-dom';
import type { ReactNode } from 'react';

import { AuthProvider } from '@/context/AuthContext';

import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';
import ProtectedRoute from '@/components/ProtectedRoute';

// Public Pages
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import Portfolio from '@/pages/Portfolio';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';

// Legal Pages
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsAndConditions from '@/pages/TermsAndConditions';
import RefundCancellation from '@/pages/RefundCancellation';

// Payment Pages
import PaymentSuccess from '@/pages/payment/PaymentSuccess';
import PaymentFailure from '@/pages/payment/PaymentFailure';
import PaymentPending from '@/pages/payment/PaymentPending';

// Admin Pages
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminLayout from '@/pages/admin/AdminLayout';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminLeads from '@/pages/admin/AdminLeads';
import AdminClients from '@/pages/admin/AdminClients';
import AdminProjects from '@/pages/admin/AdminProjects';
import AdminPipeline from '@/pages/admin/AdminPipeline';
import AdminTasks from '@/pages/admin/AdminTasks';
import AdminBlog from '@/pages/admin/AdminBlog';
import AdminReferrals from '@/pages/admin/AdminReferrals';
import AdminSettings from '@/pages/admin/AdminSettings';

// Referral Pages
import ReferralAuth from '@/pages/referral/ReferralAuth';
import ReferralDashboard from '@/pages/referral/ReferralDashboard';

/**
 * Public layout
 * Includes navigation and footer on public-facing pages.
 */
function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PublicNav />

      <main>{children}</main>

      <PublicFooter />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* =====================================================
              PUBLIC ROUTES
          ===================================================== */}

          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />

          <Route
            path="/services"
            element={
              <PublicLayout>
                <Services />
              </PublicLayout>
            }
          />

          <Route
            path="/portfolio"
            element={
              <PublicLayout>
                <Portfolio />
              </PublicLayout>
            }
          />

          <Route
            path="/about"
            element={
              <PublicLayout>
                <About />
              </PublicLayout>
            }
          />

          <Route
            path="/contact"
            element={
              <PublicLayout>
                <Contact />
              </PublicLayout>
            }
          />

          {/* Blog */}
          <Route
            path="/blog"
            element={
              <PublicLayout>
                <Blog />
              </PublicLayout>
            }
          />

          <Route
            path="/blog/:slug"
            element={
              <PublicLayout>
                <BlogPost />
              </PublicLayout>
            }
          />

          {/* =====================================================
              LEGAL / POLICY ROUTES
          ===================================================== */}

          <Route
            path="/privacy-policy"
            element={
              <PublicLayout>
                <PrivacyPolicy />
              </PublicLayout>
            }
          />

          <Route
            path="/terms-and-conditions"
            element={
              <PublicLayout>
                <TermsAndConditions />
              </PublicLayout>
            }
          />

          <Route
            path="/refund-cancellation"
            element={
              <PublicLayout>
                <RefundCancellation />
              </PublicLayout>
            }
          />

          {/* =====================================================
              PAYMENT ROUTES
          ===================================================== */}

          <Route
            path="/payment/success"
            element={
              <PublicLayout>
                <PaymentSuccess />
              </PublicLayout>
            }
          />

          <Route
            path="/payment/failure"
            element={
              <PublicLayout>
                <PaymentFailure />
              </PublicLayout>
            }
          />

          <Route
            path="/payment/pending"
            element={
              <PublicLayout>
                <PaymentPending />
              </PublicLayout>
            }
          />

          {/* =====================================================
              REFERRAL PARTNER ROUTES
          ===================================================== */}

          <Route
            path="/referral"
            element={<ReferralAuth />}
          />

          <Route
            path="/referral/dashboard"
            element={<ReferralDashboard />}
          />

          {/* =====================================================
              ADMIN LOGIN
          ===================================================== */}

          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* =====================================================
              PROTECTED ADMIN ROUTES
          ===================================================== */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="leads"
              element={<AdminLeads />}
            />

            <Route
              path="clients"
              element={<AdminClients />}
            />

            <Route
              path="projects"
              element={<AdminProjects />}
            />

            <Route
              path="pipeline"
              element={<AdminPipeline />}
            />

            <Route
              path="tasks"
              element={<AdminTasks />}
            />

            <Route
              path="blog"
              element={<AdminBlog />}
            />

            <Route
              path="referrals"
              element={<AdminReferrals />}
            />

            <Route
              path="settings"
              element={<AdminSettings />}
            />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;