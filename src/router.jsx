// FILE: frontend/src/router.jsx


import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Spinner from './components/common/Spinner';
import RootLayout from './components/layout/RootLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';


//  Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const VerifyEmailPage = lazy(() => import('./pages/auth/VerifyEmailPage'));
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
const SupportPage = lazy(() => import('./pages/SupportPage'));



//  Loading fallback
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Spinner size="lg" />
  </div>
);

/**
 *  Router Configuration
 * 
 *  Child Explanation:
 * "This is like a map that shows which page to display for each URL.
 * When someone goes to /, they see the HomePage. When they go to /about, they see AboutPage."
 * 
 *  Technical Explanation:
 * "React Router configuration with lazy loading for code splitting.
 * Each route is wrapped with Suspense for loading states."
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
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
  path: '/support',
  element: (
    <Suspense fallback={<LoadingFallback />}>
      <SupportPage />
    </Suspense>
  ),
},

 // Protected Routes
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

  {
    path: '/404',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <div>404 - Page Not Found</div>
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