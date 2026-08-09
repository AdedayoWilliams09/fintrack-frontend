// FILE: frontend/src/router.jsx
// UPDATED - With MaintenancePage

import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Link } from 'react-router-dom';
import Spinner from './components/common/Spinner';
import RootLayout from './components/layout/RootLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';
import AdminProtectedRoute from './components/auth/AdminProtectedRoute';

// ============================================
//  LAZY LOAD PAGES
// ============================================

// Public Pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const SupportPage = lazy(() => import('./pages/SupportPage'));

// Auth Pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const VerifyEmailPage = lazy(() => import('./pages/auth/VerifyEmailPage'));

// Protected User Pages
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'));
const TransactionsPage = lazy(() => import('./pages/TransactionsPage'));
const AddTransactionPage = lazy(() => import('./pages/AddTransactionPage'));
const TransactionDetailPage = lazy(() => import('./pages/TransactionDetailPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));
const BudgetPage = lazy(() => import('./pages/BudgetPage'));
const SavingsPage = lazy(() => import('./pages/SavingsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));

// Admin Pages
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('./pages/AdminUsersPage'));
const AdminSettingsPage = lazy(() => import('./pages/AdminSettingsPage'));

// Error Pages
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ServerErrorPage = lazy(() => import('./pages/ServerErrorPage'));

// 🆕 Utility Pages
const MaintenancePage = lazy(() => import('./pages/MaintenancePage'));

// ============================================
//  LOADING FALLBACK
// ============================================

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Spinner size="lg" />
  </div>
);

// ============================================
//  ROUTER CONFIGURATION
// ============================================

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // ==========================================
      //  PUBLIC ROUTES
      // ==========================================
      {
        path: '/',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: '/about',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <AboutPage />
          </Suspense>
        ),
      },
      {
        path: '/features',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <FeaturesPage />
          </Suspense>
        ),
      },
      {
        path: '/pricing',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <PricingPage />
          </Suspense>
        ),
      },
      {
        path: '/faq',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <FAQPage />
          </Suspense>
        ),
      },
      {
        path: '/contact',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ContactPage />
          </Suspense>
        ),
      },
      {
        path: '/privacy',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <PrivacyPolicyPage />
          </Suspense>
        ),
      },
      {
        path: '/terms',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <TermsPage />
          </Suspense>
        ),
      },
      {
        path: '/support',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <SupportPage />
          </Suspense>
        ),
      },
      {
        path: '/login',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: '/register',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <RegisterPage />
          </Suspense>
        ),
      },
      {
        path: '/forgot-password',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ForgotPasswordPage />
          </Suspense>
        ),
      },
      {
        path: '/reset-password/:token',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ResetPasswordPage />
          </Suspense>
        ),
      },
      {
        path: '/verify-email/:token',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <VerifyEmailPage />
          </Suspense>
        ),
      },
      {
        path: '/maintenance',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <MaintenancePage />
          </Suspense>
        ),
      },

      // ==========================================
      //  PROTECTED USER ROUTES
      // ==========================================
      {
        path: '/dashboard',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <DashboardPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/onboarding',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <OnboardingPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/transactions',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <TransactionsPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/transactions/add',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <AddTransactionPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/transactions/:id/edit',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <AddTransactionPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/transactions/:id',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <TransactionDetailPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/reports',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <ReportsPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/budget',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <BudgetPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/savings',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <SavingsPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/profile',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <ProfilePage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/settings',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <SettingsPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '/notifications',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <NotificationsPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },

      // ==========================================
      //  ADMIN ROUTES
      // ==========================================
      {
        path: '/admin',
        element: (
          <AdminProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <AdminLayout />
            </Suspense>
          </AdminProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <AdminDashboardPage />
              </Suspense>
            ),
          },
          {
            path: 'users',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <AdminUsersPage />
              </Suspense>
            ),
          },
          {
            path: 'settings',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <AdminSettingsPage />
              </Suspense>
            ),
          },
        ],
      },

      // ==========================================
      //  ERROR ROUTES
      // ==========================================
      {
        path: '/404',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
      {
        path: '/500',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ServerErrorPage />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: <Navigate to="/404" replace />,
      },
    ],
  },
]);