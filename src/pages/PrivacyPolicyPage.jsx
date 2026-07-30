// FILE: frontend/src/pages/PrivacyPolicyPage.jsx

import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';

/**
 *  Privacy Policy Page
 * 
 *  Child Explanation:
 * "The Privacy Policy page is like a rulebook that explains how your information is handled.
 * It tells you what information is collected, how it's used, and how it's protected."
 * 
 *  Technical Explanation:
 * "This page displays the company's privacy policy in a structured, readable format."
 */
const PrivacyPolicyPage = () => {
  const lastUpdated = 'July 30, 2026';

  return (
    <>
      {/*  SEO Meta Tags */}
      <Helmet>
        <title>Privacy Policy - FinTrack | Your Data Security Matters</title>
        <meta 
          name="description" 
          content="Read FinTrack's privacy policy to understand how we collect, use, and protect your personal and financial data. Your privacy and security are our top priorities." 
        />
        <meta property="og:title" content="Privacy Policy - FinTrack" />
        <meta property="og:description" content="Read FinTrack's privacy policy to understand how we collect, use, and protect your data." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ POLICY HERO ============ */}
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
                Privacy <span className="text-blue-600 dark:text-blue-400">Policy</span>
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Last Updated: <span className="font-medium">{lastUpdated}</span>
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ POLICY CONTENT ============ */}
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
                  <strong>FinTrack</strong> ("we", "our", "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you use our personal finance management platform.
                </p>
              </div>

              {/* Section 1: Information We Collect */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                1. Information We Collect
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                We collect information that you provide directly to us, information automatically collected 
                when you use our services, and information from third-party sources.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
                Information You Provide
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Account Information:</strong> Name, email address, password, and profile information when you create an account.</li>
                <li><strong>Financial Data:</strong> Transaction history, income sources, expense categories, budget information, and savings goals.</li>
                <li><strong>Payment Information:</strong> Payment method details when you subscribe to paid plans (processed securely by our payment partners).</li>
                <li><strong>Communication Data:</strong> Messages, feedback, and support requests you send to us.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
                Information Collected Automatically
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Usage Data:</strong> How you interact with our platform, features you use, and time spent on pages.</li>
                <li><strong>Device Information:</strong> Browser type, operating system, IP address, and device identifiers.</li>
                <li><strong>Cookies:</strong> We use cookies to enhance your experience and remember your preferences.</li>
              </ul>

              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 my-4 border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-0">
                  <strong>📌 Note:</strong> We do not collect sensitive financial account numbers or login credentials 
                  from external financial institutions unless explicitly authorized by you.
                </p>
              </div>

              {/* Section 2: How We Use Information */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                2. How We Use Your Information
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We use your information to provide, maintain, and improve our services, and to communicate with you.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Service Delivery:</strong> To provide and personalize our financial tracking and management features.</li>
                <li><strong>Analytics:</strong> To understand how users interact with our platform and improve user experience.</li>
                <li><strong>Communication:</strong> To send you important updates, security alerts, and responses to your inquiries.</li>
                <li><strong>Security:</strong> To detect and prevent fraud, security incidents, and unauthorized access.</li>
                <li><strong>Compliance:</strong> To comply with legal obligations and regulatory requirements.</li>
                <li><strong>Improvement:</strong> To develop new features and enhance existing ones based on user feedback.</li>
              </ul>

              {/* Section 3: Data Sharing */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                3. Data Sharing and Disclosure
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We do not sell your personal information. We share data only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Service Providers:</strong> With trusted third-party vendors who assist us in operating our platform (e.g., hosting, payment processing, email delivery).</li>
                <li><strong>Legal Requirements:</strong> When required by law, regulation, or legal process.</li>
                <li><strong>Protection of Rights:</strong> To protect the rights, property, or safety of FinTrack, our users, or others.</li>
                <li><strong>With Your Consent:</strong> When you explicitly give us permission to share specific information.</li>
              </ul>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 my-4 border border-green-100 dark:border-green-800">
                <p className="text-sm text-green-700 dark:text-green-300 mb-0">
                  <strong>✅ Commitment:</strong> We never share your financial data with third parties for marketing purposes.
                </p>
              </div>

              {/* Section 4: Data Security */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                4. Data Security
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We implement industry-standard security measures to protect your data:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Encryption:</strong> All data is encrypted in transit (SSL/TLS) and at rest (AES-256).</li>
                <li><strong>Authentication:</strong> Secure JWT-based authentication with session management.</li>
                <li><strong>Access Control:</strong> Strict access controls and role-based permissions.</li>
                <li><strong>Monitoring:</strong> Continuous monitoring and regular security audits.</li>
                <li><strong>Data Isolation:</strong> Your data is isolated and accessible only by you and authorized personnel.</li>
              </ul>

              {/* Section 5: Your Rights */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                5. Your Rights
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                You have the following rights regarding your personal data:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Access:</strong> Request access to your personal data we hold.</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
                <li><strong>Deletion:</strong> Request deletion of your data (subject to legal obligations).</li>
                <li><strong>Portability:</strong> Request export of your data in a machine-readable format.</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing at any time.</li>
                <li><strong>Opt-out:</strong> Opt-out of marketing communications.</li>
              </ul>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 my-4 border border-blue-100 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300 mb-0">
                  <strong>📧 Exercise Your Rights:</strong> Contact us at <a href="mailto:privacy@fintrack.com" className="text-blue-600 dark:text-blue-400 hover:underline">privacy@fintrack.com</a> to exercise your data rights.
                </p>
              </div>

              {/* Section 6: Cookies */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                6. Cookies and Tracking
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We use cookies and similar tracking technologies to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li><strong>Essential Cookies:</strong> Required for basic platform functionality (login, session management).</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences.</li>
                <li><strong>Analytics Cookies:</strong> Understand how you interact with our platform.</li>
                <li><strong>Security Cookies:</strong> Enhance security and prevent fraud.</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-300 mt-4">
                You can manage cookie preferences in your browser settings. Note that disabling essential cookies may affect platform functionality.
              </p>

              {/* Section 7: Data Retention */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                7. Data Retention
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                We retain your data for as long as your account is active or as needed to provide our services. 
                After account deletion, we retain certain data for legal and regulatory compliance purposes, 
                but this data is anonymized and not associated with your identity.
              </p>

              {/* Section 8: Children's Privacy */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                8. Children's Privacy
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                FinTrack is not intended for children under 13 years of age. We do not knowingly collect 
                personal information from children. If you believe we have collected such information, 
                please contact us immediately.
              </p>

              {/* Section 9: Changes to Policy */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                9. Changes to This Privacy Policy
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                We may update this privacy policy periodically. We will notify you of significant changes 
                by posting the new policy on this page and updating the "Last Updated" date. 
                We encourage you to review this policy regularly.
              </p>

              {/* Section 10: Contact Us */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                10. Contact Us
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                If you have questions, concerns, or requests regarding this privacy policy, please contact us:
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 mt-4 border border-gray-200 dark:border-gray-700">
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  <strong>Email:</strong>{' '}
                  <a href="mailto:privacy@fintrack.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                    privacy@fintrack.com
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
                  This privacy policy is effective as of {lastUpdated}. 
                  By using FinTrack, you agree to the terms of this privacy policy.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default PrivacyPolicyPage;