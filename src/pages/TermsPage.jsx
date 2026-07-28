
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';

const TermsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - Personal Finance Management</title>
        <meta name="description" content="Read our terms of service to understand the rules and guidelines for using our financial management platform." />
      </Helmet>
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Terms of Service</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            By accessing or using the FinTrack platform, you agree to be bound by these terms and conditions.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            This page is under construction. Check back soon for more information!
          </p>
        </div>
      </Layout>
    </>
  );
};

export default TermsPage;