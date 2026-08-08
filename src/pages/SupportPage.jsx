// FILE: frontend/src/pages/SupportPage.jsx
// CREATED: New file

import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiSearch, 
  FiX,
  FiBookOpen,
  FiShield,
  FiCreditCard,
  FiTrendingUp,
  FiPieChart,
  FiDollarSign,
  FiMail,
  FiMessageCircle,
  FiBook,
  FiUsers,
  FiArrowRight,
  FiHelpCircle
} from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import SupportCategory from '../components/support/SupportCategory';
import SupportOption from '../components/support/SupportOption';

/**
 * 📋 Support Categories Data
 */
const supportCategories = [
  {
    id: 'getting-started',
    icon: <FiBookOpen className="w-6 h-6" />,
    title: 'Getting Started',
    description: 'Learn the basics of using FinTrack',
  },
  {
    id: 'account-security',
    icon: <FiShield className="w-6 h-6" />,
    title: 'Account & Security',
    description: 'Manage your account and keep it secure',
  },
  {
    id: 'transactions',
    icon: <FiCreditCard className="w-6 h-6" />,
    title: 'Transactions',
    description: 'Track and manage your transactions',
  },
  {
    id: 'budgeting',
    icon: <FiTrendingUp className="w-6 h-6" />,
    title: 'Budgeting & Savings',
    description: 'Set budgets and track savings goals',
  },
  {
    id: 'reports',
    icon: <FiPieChart className="w-6 h-6" />,
    title: 'Reports',
    description: 'Understand your financial reports',
  },
  {
    id: 'billing',
    icon: <FiDollarSign className="w-6 h-6" />,
    title: 'Billing & Subscriptions',
    description: 'Manage your subscription and payments',
  },
];

/**
 * 📋 Support Options Data
 */
const supportOptions = [
  {
    id: 'email',
    icon: <FiMail className="w-6 h-6" />,
    title: 'Email Support',
    description: 'Get help via email. We respond within 24 hours.',
    action: 'support@fintrack.com',
    actionText: 'Send us an email',
    to: 'mailto:support@fintrack.com',
  },
  {
    id: 'chat',
    icon: <FiMessageCircle className="w-6 h-6" />,
    title: 'Live Chat',
    description: 'Chat with our support team in real-time.',
    action: 'Available 9AM - 6PM EST',
    actionText: 'Start chat',
  },
  {
    id: 'knowledge-base',
    icon: <FiBook className="w-6 h-6" />,
    title: 'Knowledge Base',
    description: 'Find answers in our help articles and guides.',
    action: 'Browse articles',
    to: '/faq',
  },
  {
    id: 'community',
    icon: <FiUsers className="w-6 h-6" />,
    title: 'Community Forum',
    description: 'Connect with other FinTrack users and share tips.',
    action: 'Join community',
  },
];

/**
 * 🏠 Support Page
 * 
 * 🧒 Child Explanation:
 * "The Support Page is like a help desk. You can search for answers,
 * browse topics, or contact the support team for help."
 * 
 * 👨‍💻 Technical Explanation:
 * "The support page provides help resources including categories,
 * search functionality, and contact options."
 */
const SupportPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearching(true);
      // In a real app, this would search articles
      console.log('Searching for:', searchQuery);
      setTimeout(() => setIsSearching(false), 1000);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
  };

  return (
    <>
      <Helmet>
        <title>Support Center - FinTrack</title>
        <meta 
          name="description" 
          content="Get help and support for FinTrack. Browse help articles, contact support, or find answers to common questions." 
        />
        <meta property="og:title" content="Support Center - FinTrack" />
        <meta property="og:description" content="Get help and support for FinTrack." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ SUPPORT HERO ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                Help Center
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                How Can We <span className="text-blue-600 dark:text-blue-400">Help You?</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Find answers, get support, or reach out to our team. We're here to help you succeed.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for help articles..."
                    className="w-full pl-12 pr-12 py-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base min-h-[56px] shadow-lg"
                    autoFocus
                  />
                  <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Try searching for "budget", "transactions", or "security"
                </p>
              </form>
            </motion.div>
          </div>
        </section>

        {/* ============ SUPPORT CATEGORIES ============ */}
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Browse Help Topics
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Find articles and guides organized by topic.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {supportCategories.map((category, index) => (
                <SupportCategory
                  key={category.id}
                  icon={category.icon}
                  title={category.title}
                  description={category.description}
                  delay={index * 0.05}
                  onClick={() => {
                    // In a real app, this would navigate to category articles
                    console.log('Category clicked:', category.id);
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ SUPPORT OPTIONS ============ */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Choose the support option that works best for you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {supportOptions.map((option, index) => (
                <SupportOption
                  key={option.id}
                  icon={option.icon}
                  title={option.title}
                  description={option.description}
                  action={option.action}
                  actionText={option.actionText}
                  to={option.to}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA SECTION ============ */}
        <section className="py-16 bg-blue-600 dark:bg-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Still Have Questions?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Our support team is always ready to help you.
              </p>
              <Link to="/contact">
                <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  <FiHelpCircle className="w-5 h-5 mr-2" />
                  Contact Support
                </Button>
              </Link>
              <p className="mt-4 text-blue-200 text-sm">
                Average response time: 4 hours
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default SupportPage;