0// FILE: frontend/src/pages/DashboardPage.jsx

import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <Helmet>
        <title>Dashboard - FinTrack</title>
        <meta name="description" content="Your FinTrack dashboard - manage your finances" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Dashboard
            </h1>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <p className="text-gray-600 dark:text-gray-300">
              Welcome back, {user?.name || 'User'}!
            </p>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Your dashboard is under construction. Check back soon for financial insights!
            </p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default DashboardPage;