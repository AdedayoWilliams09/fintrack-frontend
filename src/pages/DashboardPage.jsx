// FILE: frontend/src/pages/DashboardPage.jsx
// COMPLETE FIXED VERSION

import { Helmet } from 'react-helmet-async';
import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  FiDollarSign, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiTarget,
  FiRefreshCw,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/dashboard/StatCard';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import QuickActions from '../components/dashboard/QuickActions';
import { useAuth } from '../hooks/useAuth';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dateRange, setDateRange] = useState('month');
  const [dashboardData, setDashboardData] = useState({
    balance: 12540.75,
    income: 5250.00,
    expenses: 3459.25,
    savingsRate: 34.1,
    currency: 'USD',
    hasOnboardingData: false,
  });

  // Check onboarding status
  useEffect(() => {
    const onboarding = localStorage.getItem('onboardingData');
    if (onboarding) {
      const data = JSON.parse(onboarding);
      setDashboardData(prev => ({
        ...prev,
        currency: data.profile.currency || prev.currency,
        hasOnboardingData: true,
        savingsRate: data.budget.savingsGoal > 0 ? 
          (data.budget.savingsGoal / data.income.incomeSources.reduce((sum, s) => sum + s.amount, 1)) * 100 : 
          prev.savingsRate,
      }));
    }
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const dateRanges = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' },
  ];

  // 👈 FIXED: Use user.name from auth directly
  const firstName = user?.name?.split(' ')[0] || 'User';

  return (
    <>
      <Helmet>
        <title>Dashboard - FinTrack</title>
        <meta name="description" content="Your FinTrack dashboard - overview of your finances" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 md:mb-4">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              Welcome back, {firstName}! 👋
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Here's your financial overview for this month.
              {dashboardData.hasOnboardingData ? (
                <span className="ml-2 text-xs text-green-600 dark:text-green-400">
                  ✅ Account setup complete
                </span>
              ) : (
                <Link 
                  to="/onboarding" 
                  className="ml-2 text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Complete setup →
                </Link>
              )}
            </p>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-2 mt-2 sm:mt-0">
            {/* Date Range Selector */}
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {dateRanges.map((range) => (
                <button
                  key={range.value}
                  onClick={() => setDateRange(range.value)}
                  className={`px-2 py-1 text-xs rounded transition-colors min-h-[32px] ${
                    dateRange === range.value
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
            
            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <FiRefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Currency Display */}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          Currency: {dashboardData.currency || 'USD'}
        </p>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 mb-3 md:mb-4">
          <StatCard
            title="Total Balance"
            amount={dashboardData.balance}
            icon={<FiDollarSign className="w-5 h-5" />}
            color="blue"
            delay={0}
            onClick={() => navigate('/transactions')}
          />
          <StatCard
            title="Total Income"
            amount={dashboardData.income}
            icon={<FiTrendingUp className="w-5 h-5" />}
            trend={12.5}
            trendLabel="vs last month"
            color="green"
            delay={0.1}
            onClick={() => navigate('/transactions?type=income')}
          />
          <StatCard
            title="Total Expenses"
            amount={dashboardData.expenses}
            icon={<FiTrendingDown className="w-5 h-5" />}
            trend={-3.2}
            trendLabel="vs last month"
            color="red"
            delay={0.2}
            onClick={() => navigate('/transactions?type=expense')}
          />
          <StatCard
            title="Savings Rate"
            amount={dashboardData.savingsRate}
            icon={<FiTarget className="w-5 h-5" />}
            color="purple"
            delay={0.3}
            isPercentage={true}
            onClick={() => navigate('/savings')}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
          <div className="lg:col-span-2 space-y-3 md:space-y-4">
            <RecentTransactions />
          </div>
          <div className="space-y-3 md:space-y-4">
            <QuickActions />
            <BudgetProgress />
          </div>
        </div>

        {/* Tip */}
        <div className="mt-3 md:mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-xs text-blue-700 dark:text-blue-300">
            💡 <span className="font-medium">Tip:</span> Click on any stat card to view detailed information.
            {!dashboardData.hasOnboardingData && (
              <span className="block mt-1">
                Start by completing your{' '}
                <Link 
                  to="/onboarding" 
                  className="text-blue-600 dark:text-blue-400 underline hover:no-underline"
                >
                  onboarding setup
                </Link>
              </span>
            )}
          </p>
        </div>
      </DashboardLayout>
    </>
  );
};

export default DashboardPage;