
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';

const FeaturesPage = () => {
  return (
    <>
      <Helmet>
        <title>Features - Personal Finance Management</title>
        <meta name="description" content="Explore the features of FinTrack and discover how our platform can help you manage your finances." />
      </Helmet>
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Features</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            FinTrack offers a range of features designed to simplify your financial management.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            This page is under construction. Check back soon for more information!
          </p>
        </div>
      </Layout>
    </>
  );
};

export default FeaturesPage;