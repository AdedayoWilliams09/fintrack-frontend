
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';

const FAQPage = () => {
  return (
    <>
      <Helmet>
        <title>FAQ - Personal Finance Management</title>
        <meta name="description" content="Frequently asked questions about FinTrack and our personal finance management services." />
      </Helmet>
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            Find answers to common questions about FinTrack and our personal finance management services.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            This page is under construction. Check back soon for more information!
          </p>
        </div>
      </Layout>
    </>
  );
};

export default FAQPage;