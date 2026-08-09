// FILE: frontend/src/pages/TermsOfServicePage.jsx
// CREATED: New file - Matching Privacy Policy color scheme

import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';

/**
 * Terms of Service Page
 * 
 * Child Explanation:
 * "The Terms of Service page is like a rulebook that explains the rules
 * for using FinTrack. It tells you what you can do, what you can't do,
 * and what to expect from us."
 * 
 * Technical Explanation:
 * "This page displays the company's terms of service in a structured,
 * readable format with clear sections and legal language."
 */
const TermsOfServicePage = () => {
  const lastUpdated = 'July 30, 2026';

  return (
    <>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Terms of Service - FinTrack | Platform Terms & Conditions</title>
        <meta 
          name="description" 
          content="Read FinTrack's Terms of Service to understand the rules and conditions for using our personal finance management platform." 
        />
        <meta property="og:title" content="Terms of Service - FinTrack" />
        <meta property="og:description" content="Read FinTrack's Terms of Service to understand the rules and conditions for using our platform." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ HERO SECTION ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                Legal
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
                Terms of <span className="text-blue-600 dark:text-blue-400">Service</span>
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Last Updated: <span className="font-medium">{lastUpdated}</span>
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ CONTENT SECTION ============ */}
        <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="prose prose-lg prose-blue dark:prose-invert max-w-none"
            >
              {/* Introduction */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 mb-8 border border-blue-100 dark:border-blue-800">
                <p className="text-gray-700 dark:text-gray-300 mb-0">
                  <strong>FinTrack</strong> ("we", "our", "us") provides a personal finance management platform. 
                  By using our platform, you agree to these Terms of Service. Please read them carefully.
                </p>
              </div>

              {/* Section 1: Acceptance of Terms */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                By creating an account, accessing, or using FinTrack, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, you may not use our platform.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                We reserve the right to update these terms at any time. Continued use of the platform 
                after changes constitutes acceptance of the updated terms.
              </p>

              {/* Section 2: User Accounts */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                2. User Accounts
              </h2>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-3">
                2.1 Account Creation
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>You must provide accurate, complete, and current information when creating an account.</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                <li>You are responsible for all activities that occur under your account.</li>
                <li>You must be at least 13 years old to use FinTrack.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-3">
                2.2 Account Security
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>You agree to notify us immediately of any unauthorized access or use of your account.</li>
                <li>We recommend using strong passwords and enabling two-factor authentication.</li>
                <li>We are not liable for any loss or damage arising from your failure to protect your account.</li>
              </ul>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 my-4 border border-yellow-100 dark:border-yellow-800">
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-0">
                  <strong>⚠️ Important:</strong> You are solely responsible for all activity on your account. 
                  Never share your password with anyone.
                </p>
              </div>

              {/* Section 3: User Responsibilities */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                3. User Responsibilities
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                When using FinTrack, you agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>Provide accurate and truthful financial information.</li>
                <li>Use the platform for lawful purposes only.</li>
                <li>Not attempt to bypass or disable any security features.</li>
                <li>Not engage in any activity that could harm the platform or other users.</li>
                <li>Not use the platform to store or transmit illegal content.</li>
                <li>Not impersonate any person or entity.</li>
                <li>Not harvest or collect user information without consent.</li>
              </ul>

              {/* Section 4: Prohibited Activities */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                4. Prohibited Activities
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                You may not use FinTrack to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Illegal Activities:</strong> Engage in any illegal or fraudulent activities.</li>
                <li><strong>Abuse:</strong> Harass, abuse, or harm other users or our staff.</li>
                <li><strong>Security Violations:</strong> Attempt to gain unauthorized access to systems or data.</li>
                <li><strong>Spam:</strong> Send unsolicited commercial messages or spam.</li>
                <li><strong>Data Scraping:</strong> Use automated tools to extract data without permission.</li>
                <li><strong>Reverse Engineering:</strong> Attempt to reverse engineer or decompile our platform.</li>
                <li><strong>Interference:</strong> Interfere with or disrupt the platform's operation.</li>
              </ul>

              {/* Section 5: Intellectual Property */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                5. Intellectual Property
              </h2>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-3">
                5.1 Ownership
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                All content, features, and functionality of FinTrack, including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>Software, source code, and algorithms</li>
                <li>Design, layout, and user interface</li>
                <li>Text, graphics, logos, and icons</li>
                <li>Data structures and databases</li>
                <li>Documentation and user guides</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                are the exclusive property of FinTrack and protected by copyright, trademark, and other intellectual property laws.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-3">
                5.2 User Content
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                You retain ownership of your financial data and content you submit. By using FinTrack, 
                you grant us a limited, non-exclusive, and revocable license to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>Store and process your data to provide our services.</li>
                <li>Display and format your data for your account.</li>
                <li>Use anonymized data for analytics and platform improvement.</li>
              </ul>

              {/* Section 6: Subscription and Payments */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                6. Subscription and Payments
              </h2>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-3">
                6.1 Pricing Plans
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Free Plan:</strong> Basic features with usage limits.</li>
                <li><strong>Pro Plan:</strong> Advanced features with unlimited usage.</li>
                <li><strong>Business Plan:</strong> Team features and priority support.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-3">
                6.2 Billing
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>Subscriptions are billed on a monthly or annual basis.</li>
                <li>Payments are processed securely through our payment partners.</li>
                <li>You may cancel your subscription at any time.</li>
                <li>Refunds are handled on a case-by-case basis.</li>
                <li>We reserve the right to change pricing with notice.</li>
              </ul>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 my-4 border border-blue-100 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300 mb-0">
                  <strong>💰 Pricing Changes:</strong> We will notify you at least 30 days before any pricing changes.
                </p>
              </div>

              {/* Section 7: Data Security and Privacy */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                7. Data Security and Privacy
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Your privacy and data security are our top priorities. We implement industry-standard security measures:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Encryption:</strong> All data is encrypted in transit and at rest.</li>
                <li><strong>Access Control:</strong> Strict access controls and authentication.</li>
                <li><strong>Compliance:</strong> We comply with applicable data protection laws.</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                For more details, please review our <a href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">Privacy Policy</a>.
              </p>

              {/* Section 8: Disclaimer of Warranties */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                8. Disclaimer of Warranties
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                FinTrack is provided "as is" and "as available" without warranties of any kind, either express or implied.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300 mt-2">
                <li>We do not guarantee that the platform will be error-free or uninterrupted.</li>
                <li>We do not guarantee that your financial data will be completely accurate.</li>
                <li>We are not responsible for any financial decisions you make based on our platform.</li>
                <li>We are not a financial advisor and our platform is for informational purposes only.</li>
              </ul>

              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 my-4 border border-red-100 dark:border-red-800">
                <p className="text-sm text-red-700 dark:text-red-300 mb-0">
                  <strong>🚨 Important:</strong> FinTrack is a financial management tool, not a financial advisor. 
                  Always consult with a qualified professional for financial advice.
                </p>
              </div>

              {/* Section 9: Limitation of Liability */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                9. Limitation of Liability
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                To the maximum extent permitted by law, FinTrack and its affiliates shall not be liable for:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300 mt-2">
                <li>Indirect, incidental, special, consequential, or punitive damages.</li>
                <li>Loss of profits, revenue, data, or business opportunities.</li>
                <li>Damages arising from the use or inability to use the platform.</li>
                <li>Damages arising from unauthorized access to your account or data.</li>
              </ul>

              {/* Section 10: Termination */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                10. Termination
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                We reserve the right to suspend or terminate your account at any time for:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>Violation of these Terms of Service.</li>
                <li>Fraudulent or illegal activities.</li>
                <li>Non-payment of subscription fees.</li>
                <li>Inactivity for an extended period.</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                You may delete your account at any time through your account settings.
              </p>

              {/* Section 11: Governing Law */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                11. Governing Law
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                These Terms of Service are governed by the laws of the State of California, 
                without regard to its conflict of law provisions.
              </p>

              {/* Section 12: Contact Information */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                12. Contact Us
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                If you have any questions, concerns, or requests regarding these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 mt-4 border border-gray-200 dark:border-gray-700">
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  <strong>Email:</strong>{' '}
                  <a href="mailto:legal@fintrack.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                    legal@fintrack.com
                  </a>
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  <strong>Address:</strong> 123 Finance Street, Suite 100, San Francisco, CA 94105
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-0">
                  <strong>Phone:</strong> <a href="tel:+15551234567" className="text-blue-600 dark:text-blue-400 hover:underline">+1 (555) 123-4567</a>
                </p>
              </div>

              {/* Footer Note */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
                <p>
                  By using FinTrack, you agree to these Terms of Service. 
                  This agreement is effective as of {lastUpdated}.
                </p>
                <p className="mt-2">
                  <a href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">Privacy Policy</a>
                  {' '}·{' '}
                  <a href="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">Terms of Service</a>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default TermsOfServicePage;