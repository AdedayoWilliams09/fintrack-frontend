
import { Helmet } from 'react-helmet-async';
import Layout from '../../components/layout/Layout';

const LoginPage = () => {
  return (
    <>
      <Helmet>
        <title>Login to FinTrack - Personal Finance Management</title>
        <meta name="description" content="Sign in to your FinTrack account to manage your finances." />
      </Helmet>
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Login to FinTrack</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            Sign in to your FinTrack account to manage your finances.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            This page is under construction. Check back soon for more information!
          </p>
        </div>
      </Layout>
    </>
  );
};

export default LoginPage;