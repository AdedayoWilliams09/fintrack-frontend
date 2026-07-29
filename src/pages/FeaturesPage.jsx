// FILE: frontend/src/pages/FeaturesPage.jsx

import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiTrendingUp, 
  FiPieChart, 
  FiTarget, 
  FiShield,
  FiDollarSign,
  FiCalendar,
  FiClock,
  FiSearch,
  FiDownload,
  FiBell,
  FiUsers,
  FiBarChart2,
  FiGrid,
  FiCreditCard,
  FiArrowRight,
  FiCheckCircle
} from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import FeatureCard from '../components/home/FeatureCard';
import FeatureHighlight from '../components/features/FeatureHighlight';
import ComparisonTable from '../components/features/ComparisonTable';
import dashboardScreenshot from '../assets/images/dashboard-screenshot.jpg';
import reportsScreenshot from '../assets/images/reports-screenshot.jpg';
import budgetScreenshot from '../assets/images/budget-screenshot.jpg';

/**
 *  Feature Data
 */
const featureCategories = [
  {
    category: 'Tracking',
    features: [
      {
        icon: <FiTrendingUp className="w-6 h-6" />,
        title: 'Track Every Transaction',
        description: 'Log income and expenses with automatic categorization that learns your spending patterns.',
      },
      {
        icon: <FiDollarSign className="w-6 h-6" />,
        title: 'Income Management',
        description: 'Track multiple income sources, view income history, and analyze earning patterns.',
      },
      {
        icon: <FiCreditCard className="w-6 h-6" />,
        title: 'Expense Management',
        description: 'Record and categorize expenses with support for 10+ default categories.',
      },
      {
        icon: <FiGrid className="w-6 h-6" />,
        title: 'Custom Categories',
        description: 'Create custom categories with colors and icons to match your spending habits.',
      },
    ],
  },
  {
    category: 'Analysis',
    features: [
      {
        icon: <FiPieChart className="w-6 h-6" />,
        title: 'Visual Reports',
        description: 'Interactive pie charts and bar graphs show exactly where your money is going.',
      },
      {
        icon: <FiBarChart2 className="w-6 h-6" />,
        title: 'Spending Trends',
        description: 'Track monthly and yearly spending patterns with line charts and trend analysis.',
      },
      {
        icon: <FiClock className="w-6 h-6" />,
        title: 'Cash Flow Analysis',
        description: 'Monitor your cash flow with income vs expense comparisons over time.',
      },
      {
        icon: <FiCalendar className="w-6 h-6" />,
        title: 'Monthly Overview',
        description: 'Get a snapshot of your financial health with monthly summaries and insights.',
      },
    ],
  },
  {
    category: 'Planning',
    features: [
      {
        icon: <FiTarget className="w-6 h-6" />,
        title: 'Budget Planning',
        description: 'Set monthly budgets for categories and get alerts when you\'re overspending.',
      },
      {
        icon: <FiUsers className="w-6 h-6" />,
        title: 'Savings Goals',
        description: 'Set financial goals and track progress toward milestones like vacations or new purchases.',
      },
      {
        icon: <FiCheckCircle className="w-6 h-6" />,
        title: 'Recurring Transactions',
        description: 'Automate recurring income and expenses like salaries, rent, and subscriptions.',
      },
    ],
  },
  {
    category: 'Security',
    features: [
      {
        icon: <FiShield className="w-6 h-6" />,
        title: 'Bank-Grade Security',
        description: 'Your data is encrypted with industry-standard protocols to keep it safe.',
      },
      {
        icon: <FiShield className="w-6 h-6" />,
        title: 'JWT Authentication',
        description: 'Secure login with JWT tokens and session management for your protection.',
      },
      {
        icon: <FiShield className="w-6 h-6" />,
        title: 'Privacy Controls',
        description: 'You control who sees your data. Your financial information stays private.',
      },
    ],
  },
  {
    category: 'Convenience',
    features: [
      {
        icon: <FiSearch className="w-6 h-6" />,
        title: 'Search & Filters',
        description: 'Quickly find transactions with powerful search and filter capabilities.',
      },
      {
        icon: <FiDownload className="w-6 h-6" />,
        title: 'CSV Export',
        description: 'Export your financial data as CSV files for use in spreadsheets or other tools.',
      },
      {
        icon: <FiBell className="w-6 h-6" />,
        title: 'Smart Notifications',
        description: 'Get alerts for budget limits, bill reminders, and unusual spending activity.',
      },
    ],
  },
];

/**
 *  Feature Highlights (Detailed)
 */
const featureHighlights = [
  {
    icon: <FiTrendingUp className="w-8 h-8" />,
    title: 'Smart Transaction Tracking',
    description: 'Our intelligent system automatically categorizes your transactions, learns your spending patterns, and provides insights you never knew you needed.',
    benefits: [
      'Automatic categorization of income and expenses',
      'Pattern recognition for better budgeting',
      'Real-time spending alerts',
      'Multi-currency support',
    ],
    image: dashboardScreenshot,
    imageAlt: 'Dashboard showing transaction tracking',
  },
  {
    icon: <FiPieChart className="w-8 h-8" />,
    title: 'Interactive Reports & Analytics',
    description: 'Transform your financial data into beautiful, actionable insights with our powerful analytics engine. Visualize spending patterns and make informed decisions.',
    benefits: [
      'Interactive pie charts for category breakdown',
      'Monthly expense trends with bar graphs',
      'Income vs expense comparison',
      'Export reports as CSV or PDF',
    ],
    image: reportsScreenshot,
    imageAlt: 'Reports and analytics dashboard',
    reverse: true,
  },
  {
    icon: <FiTarget className="w-8 h-8" />,
    title: 'Smart Budget Planning',
    description: 'Take control of your spending with intelligent budgeting tools that help you set, track, and achieve your financial goals.',
    benefits: [
      'Set monthly budgets by category',
      'Real-time budget progress tracking',
      'Overspending alerts and notifications',
      'Goal-based savings planning',
    ],
    image: budgetScreenshot,
    imageAlt: 'Budget planning interface',
  },
];

/**
 *  Comparison Data
 */
const comparisonData = [
  {
    category: 'Tracking',
    feature: 'Transaction Tracking',
    FinTrack: true,
    CompetitorA: true,
    CompetitorB: true,
  },
  {
    category: 'Tracking',
    feature: 'Automatic Categorization',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: true,
  },
  {
    category: 'Tracking',
    feature: 'Custom Categories',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: false,
  },
  {
    category: 'Analysis',
    feature: 'Visual Reports',
    FinTrack: true,
    CompetitorA: true,
    CompetitorB: true,
  },
  {
    category: 'Analysis',
    feature: 'Spending Trends',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: true,
  },
  {
    category: 'Analysis',
    feature: 'Cash Flow Analysis',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: false,
  },
  {
    category: 'Planning',
    feature: 'Budget Planning',
    FinTrack: true,
    CompetitorA: true,
    CompetitorB: false,
  },
  {
    category: 'Planning',
    feature: 'Savings Goals',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: false,
  },
  {
    category: 'Planning',
    feature: 'Recurring Transactions',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: true,
  },
  {
    category: 'Security',
    feature: 'Data Encryption',
    FinTrack: true,
    CompetitorA: true,
    CompetitorB: false,
  },
  {
    category: 'Security',
    feature: 'JWT Authentication',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: false,
  },
  {
    category: 'Convenience',
    feature: 'CSV Export',
    FinTrack: true,
    CompetitorA: true,
    CompetitorB: false,
  },
  {
    category: 'Convenience',
    feature: 'Search & Filters',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: true,
  },
  {
    category: 'Convenience',
    feature: 'Email Notifications',
    FinTrack: true,
    CompetitorA: false,
    CompetitorB: false,
  },
];

/**
 *  FeaturesPage Component
 * 
 *  Child Explanation:
 * "The Features Page is like a big showroom. It shows all the cool things FinTrack can do.
 * It's organized so you can see everything at a glance, with pictures and explanations for each feature."
 * 
 *  Technical Explanation:
 * "The comprehensive features showcase page that organizes features by category,
 * provides detailed highlights, and includes a comparison table."
 */
const FeaturesPage = () => {
  return (
    <>
      {/*  SEO Meta Tags */}
      <Helmet>
        <title>Features - FinTrack | Powerful Personal Finance Tools</title>
        <meta 
          name="description" 
          content="Discover all the powerful features FinTrack offers to help you track, analyze, and optimize your financial life. Smart tracking, visual reports, budget planning, and more." 
        />
        <meta property="og:title" content="Features - FinTrack | Powerful Personal Finance Tools" />
        <meta property="og:description" content="Discover all the powerful features FinTrack offers to help you track, analyze, and optimize your financial life." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ FEATURES HERO ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                Features
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Everything You Need to{' '}
                <span className="text-blue-600 dark:text-blue-400">Master Your Finances</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Discover all the powerful features FinTrack offers to help you track, 
                analyze, and optimize your financial life.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ FEATURES GRID ============ */}
       <section className="py-20 bg-white dark:bg-gray-900">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {featureCategories.map((category, categoryIndex) => {
      // Determine grid columns based on number of features
      let gridCols = 'grid-cols-1 sm:grid-cols-2';
      if (category.features.length === 4) {
        gridCols += ' lg:grid-cols-4';
      } else if (category.features.length === 3) {
        gridCols += ' lg:grid-cols-3';
      } else if (category.features.length === 2) {
        gridCols += ' lg:grid-cols-2';
      } else {
        gridCols += ' lg:grid-cols-1';
      }
      
      return (
        <div key={categoryIndex} className="mb-16 last:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {category.category}
            </h2>
            <div className="w-16 h-1 bg-blue-600 rounded mx-auto"></div>
          </motion.div>
          
          {/* 🎯 FIXED: Dynamic grid columns */}
          <div className={`grid ${gridCols} gap-6 max-w-7xl mx-auto`}>
            {category.features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={(categoryIndex * 4 + index) * 0.1}
              />
            ))}
          </div>
        </div>
      );
    })}
  </div>
</section>

        {/* ============ FEATURE HIGHLIGHTS ============ */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Deep Dive Into Key Features
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Explore our most powerful features in detail and see how they can transform your financial life.
              </p>
            </motion.div>

            <div className="space-y-16">
              {featureHighlights.map((highlight, index) => (
                <FeatureHighlight
                  key={index}
                  icon={highlight.icon}
                  title={highlight.title}
                  description={highlight.description}
                  benefits={highlight.benefits}
                  image={highlight.image}
                  imageAlt={highlight.imageAlt}
                  reverse={highlight.reverse || false}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ COMPARISON SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Why Choose FinTrack?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                See how FinTrack stacks up against the competition.
              </p>
            </motion.div>

            <ComparisonTable data={comparisonData} delay={0.3} />
          </div>
        </section>

        {/* ============ CTA SECTION ============ */}
        <section className="py-20 bg-blue-600 dark:bg-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of users already taking control of their finances with FinTrack.
              </p>
              <Link to="/register">
                <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Your Free Trial
                  <FiArrowRight className="ml-2 inline-block" />
                </Button>
              </Link>
              <p className="mt-4 text-blue-200 text-sm">
                No credit card required • Free forever plan available
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default FeaturesPage;