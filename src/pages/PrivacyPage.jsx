
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';

const PrivacyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - Personal Finance Management</title>
        <meta name="description" content="Read our privacy policy to understand how we collect, use, and protect your personal information." />
      </Helmet>
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Privacy Policy</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            We are committed to protecting your personal information and your right to privacy. This policy outlines how we collect, use, and safeguard your data.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            This page is under construction. Check back soon for more information!
          </p>
        </div>
      </Layout>
    </>
  );
};

export default PrivacyPage;