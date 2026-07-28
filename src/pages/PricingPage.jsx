
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';

const PricingPage = () => {
  return (
    <>
      <Helmet>
        <title>Pricing - Personal Finance Management</title>
        <meta name="description" content="View our pricing plans and choose the best option for your financial management needs." />
      </Helmet>
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Pricing</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            Find the perfect plan for your financial management needs.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            This page is under construction. Check back soon for more information!
          </p>
        </div>
      </Layout>
    </>
  );
};

export default PricingPage;