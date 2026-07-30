// FILE: frontend/src/pages/FAQPage.jsx


import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiHelpCircle, FiMail } from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import FAQItem from '../components/pricing/FAQItem';
import CategoryTabs from '../components/faq/CategoryTabs';

/**
 *  FAQ Data
 */
const faqData = [
  {
    id: 1,
    category: 'general',
    question: 'What is FinTrack?',
    answer: 'FinTrack is a personal finance management tool that helps you track income and expenses, set budgets, and achieve your financial goals. It provides intuitive tools and visual reports to make managing your money simple and effective.',
  },
  {
    id: 2,
    category: 'general',
    question: 'How do I get started with FinTrack?',
    answer: 'Getting started is easy! Simply create a free account, link your financial accounts or start manually adding transactions, and explore the dashboard. You can begin tracking your finances within minutes.',
  },
  {
    id: 3,
    category: 'general',
    question: 'Is FinTrack free to use?',
    answer: 'FinTrack offers a free plan with essential features including 50 transactions per month, basic reports, and 3 budget categories. For more advanced features, we offer Pro and Business plans with additional capabilities.',
  },
  {
    id: 4,
    category: 'account',
    question: 'How do I create an account?',
    answer: 'You can create an account by clicking the "Sign Up" button in the top right corner of our website. Simply enter your email address, create a password, and follow the verification steps to activate your account.',
  },
  {
    id: 5,
    category: 'account',
    question: 'Is my data secure?',
    answer: 'Yes! We take security seriously. All data is encrypted in transit using SSL/TLS and at rest using AES-256 encryption. We use industry-standard security practices and never share your financial information with third parties.',
  },
  {
    id: 6,
    category: 'account',
    question: 'Can I reset my password?',
    answer: 'Yes, you can reset your password by clicking the "Forgot Password" link on the login page. We\'ll send you a password reset link to your registered email address.',
  },
  {
    id: 7,
    category: 'account',
    question: 'How do I delete my account?',
    answer: 'You can delete your account from the Settings page after logging in. Please note that this action is permanent and will remove all your data from our system. You\'ll be asked to confirm before proceeding.',
  },
  {
    id: 8,
    category: 'transactions',
    question: 'How do I add a transaction?',
    answer: 'Click the "Add Transaction" button on your dashboard or transactions page. Fill in the amount, category, date, and description, then click save. Your transaction will appear immediately in your transaction history.',
  },
  {
    id: 9,
    category: 'transactions',
    question: 'Can I edit or delete a transaction?',
    answer: 'Yes, you can edit or delete any transaction by clicking the action menu (three dots) on the transaction card or row in your transaction list. You\'ll be able to update details or remove the transaction completely.',
  },
  {
    id: 10,
    category: 'transactions',
    question: 'How do I export my transactions?',
    answer: 'You can export your transactions as a CSV file from the Reports page. Select your desired date range and click the "Export" button. The file can be opened in Excel, Google Sheets, or any spreadsheet software.',
  },
  {
    id: 11,
    category: 'transactions',
    question: 'Can I track multiple currencies?',
    answer: 'Yes, FinTrack supports multiple currencies. You can set your preferred currency in your profile settings, and we\'re working on multi-currency support for transactions from different accounts.',
  },
  {
    id: 12,
    category: 'budgeting',
    question: 'How do I create a budget?',
    answer: 'Go to the Budget section and click "Create Budget". Set a name, select the budget period (monthly/yearly), and add categories with your spending limits. Your budget will be tracked automatically.',
  },
  {
    id: 13,
    category: 'budgeting',
    question: 'Can I track spending against my budget?',
    answer: 'Yes! Your budget dashboard shows real-time progress for each category. You\'ll see how much you\'ve spent, how much remains, and receive alerts when you\'re approaching or exceeding your limits.',
  },
  {
    id: 14,
    category: 'budgeting',
    question: 'What happens if I go over budget?',
    answer: 'If you exceed a budget category, you\'ll receive a notification. The visual indicators will turn red to alert you, and you\'ll see exactly how much you\'ve overspent. You can adjust your budget or spending accordingly.',
  },
  {
    id: 15,
    category: 'pricing',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards including Visa, Mastercard, and American Express. We also accept PayPal. All payments are processed securely through our payment partners.',
  },
  {
    id: 16,
    category: 'pricing',
    question: 'Can I change my plan?',
    answer: 'Absolutely! You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately, and you\'ll be prorated for the remaining time of your current billing cycle.',
  },
  {
    id: 17,
    category: 'pricing',
    question: 'Is there a free trial?',
    answer: 'Yes! All paid plans come with a 14-day free trial. No credit card is required to start your trial. You can explore all the features and cancel anytime during the trial period.',
  },
  {
    id: 18,
    category: 'pricing',
    question: 'Do you offer refunds?',
    answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with our service for any reason, contact our support team and we\'ll process a full refund for your most recent payment.',
  },
];

/**
 *  Category Data
 */
const categories = [
  { id: 'all', label: 'All Questions' },
  { id: 'general', label: 'General' },
  { id: 'account', label: 'Account & Security' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'budgeting', label: 'Budgeting' },
  { id: 'pricing', label: 'Pricing' },
];

/**
 *  FAQPage Component
 * 
 *  Child Explanation:
 * "The FAQ Page is like a big question-and-answer book.
 * It has tabs to organize questions by topic, and you can click any question
 * to see the answer. If you can't find your answer, there's a link to contact support."
 * 
 *  Technical Explanation:
 * "The main FAQ page that organizes questions by category with a tabbed interface
 * and accordion-style answers."
 */
const FAQPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter FAQs based on active category
  const filteredFAQs = useMemo(() => {
    if (activeCategory === 'all') {
      return faqData;
    }
    return faqData.filter(faq => faq.category === activeCategory);
  }, [activeCategory]);

  // Count FAQs per category for display
  const categoriesWithCount = useMemo(() => {
    return categories.map(cat => ({
      ...cat,
      count: cat.id === 'all' 
        ? faqData.length 
        : faqData.filter(faq => faq.category === cat.id).length,
    }));
  }, []);

  return (
    <>
      {/*  SEO Meta Tags */}
      <Helmet>
        <title>FAQ - FinTrack | Frequently Asked Questions</title>
        <meta 
          name="description" 
          content="Find answers to the most common questions about FinTrack. Learn about account setup, transactions, budgeting, pricing, and more." 
        />
        <meta property="og:title" content="FAQ - FinTrack | Frequently Asked Questions" />
        <meta property="og:description" content="Find answers to the most common questions about FinTrack." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ FAQ HERO ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                FAQ
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Frequently Asked <span className="text-blue-600 dark:text-blue-400">Questions</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Find answers to the most common questions about FinTrack.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ FAQ CONTENT ============ */}
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <CategoryTabs
                categories={categoriesWithCount}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            </motion.div>

            {/* FAQ Accordion */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-3"
            >
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <FAQItem
                    key={faq.id}
                    question={faq.question}
                    answer={faq.answer}
                    delay={index * 0.03}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <FiHelpCircle className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No Questions Found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Try selecting a different category or contact our support team.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* ============ CONTACT SECTION ============ */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <FiMail className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Still Have Questions?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Our support team is here to help. We'll get back to you within 24 hours.
              </p>
              <Link to="/contact">
                <Button variant="primary" size="lg">
                  Contact Support
                  <FiArrowRight className="ml-2 inline-block" />
                </Button>
              </Link>
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Or email us directly at <a href="mailto:support@fintrack.com" className="text-blue-600 dark:text-blue-400 hover:underline">support@fintrack.com</a>
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default FAQPage;