// FILE: frontend/src/pages/DashboardPage.jsx
// FIXED - Monthly Budget matches Budget page with alerts

import { Helmet } from "react-helmet-async";
import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiTarget,
  FiRefreshCw,
  FiUser,
} from "react-icons/fi";
import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import BudgetProgress from "../components/dashboard/BudgetProgress";
import QuickActions from "../components/dashboard/QuickActions";
import {
  fetchTransactions,
  selectFilteredTransactions,
  selectIsLoading,
} from "../store/transactionSlice";
import { selectBudgets } from "../store/budgetSlice";
import { selectUser } from "../store/authSlice";

const DashboardPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const user = useSelector(selectUser);
  const transactions = useSelector(selectFilteredTransactions);
  const budgets = useSelector(selectBudgets);
  const isLoading = useSelector(selectIsLoading);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [dateRange, setDateRange] = useState("month");
  const [dashboardData, setDashboardData] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
    savingsRate: 0,
    currency: "USD",
    displayName: "User",
    hasOnboardingData: false,
    onboardingIncome: 0,
    monthlyBudget: 0,
    onboardingSavingsGoal: 0,
    totalSpent: 0,
  });

  const getOnboardingStorageKey = useCallback(() => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        const parsed = JSON.parse(userData);
        const userId = parsed.id || parsed._id || 'anonymous';
        return `onboardingData_${userId}`;
      }
    } catch (e) {
      console.error('Error getting user ID:', e);
    }
    return 'onboardingData';
  }, []);

  const readOnboardingData = useCallback(() => {
    let data = null;
    
    const specificKey = getOnboardingStorageKey();
    const specificData = localStorage.getItem(specificKey);
    if (specificData) {
      try {
        data = JSON.parse(specificData);
      } catch (e) {}
    }
    
    if (!data) {
      const genericData = localStorage.getItem('onboardingData');
      if (genericData) {
        try {
          data = JSON.parse(genericData);
        } catch (e) {}
      }
    }
    
    return data;
  }, [getOnboardingStorageKey]);

  useEffect(() => {
    if (user?.email) {
      dispatch(fetchTransactions());
    }
  }, [user?.email, dispatch]);

  useEffect(() => {
    if (user === undefined || user === null) {
      return;
    }

    const onboardingData = readOnboardingData();
    const userData = JSON.parse(localStorage.getItem("user") || "{}");

    let isOnboardingComplete = false;

    if (userData.onboardingCompleted === true) {
      isOnboardingComplete = true;
    }

    if (onboardingData && onboardingData.completed === true) {
      isOnboardingComplete = true;
    }

    if (user?.email && !isOnboardingComplete) {
      navigate("/onboarding");
    }

    setIsChecking(false);
  }, [navigate, user, readOnboardingData]);

  const filteredTransactions = useMemo(() => {
    if (!transactions.length) return transactions;

    const now = new Date();
    let startDate = new Date();

    switch (dateRange) {
      case "week":
        startDate.setDate(now.getDate() - 7);
        break;
      case "month":
        startDate.setMonth(now.getMonth() - 1);
        break;
      case "quarter":
        startDate.setMonth(now.getMonth() - 3);
        break;
      case "year":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate.setMonth(now.getMonth() - 1);
    }

    return transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate >= startDate && transactionDate <= now;
    });
  }, [transactions, dateRange]);

  // ✅ Calculate dashboard stats
  useEffect(() => {
    const calculateStats = () => {
      const onboardingData = readOnboardingData();
      
      let currency = user?.currency || "USD";
      let displayName = user?.name || "User";
      let hasOnboardingData = false;
      let onboardingIncome = 0;
      let monthlyBudget = 0;
      let onboardingSavingsGoal = 0;

      if (onboardingData) {
        try {
          displayName = onboardingData.profile?.displayName || user?.name || "User";
          hasOnboardingData = true;

          onboardingIncome =
            onboardingData.income?.incomeSources?.reduce(
              (sum, source) => sum + Number(source.amount || 0),
              0,
            ) || 0;
          // ✅ Get monthly budget from onboarding
          monthlyBudget = Number(onboardingData.budget?.monthlyBudget) || 0;
          onboardingSavingsGoal = Number(onboardingData.budget?.savingsGoal) || 0;
          
          console.log('✅ Monthly Budget from onboarding:', monthlyBudget);
        } catch (e) {
          console.error('Error parsing onboarding data:', e);
        }
      }

      // ✅ Calculate total spent from budgets
      const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

      const transactionIncome = filteredTransactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);

      const transactionExpenses = filteredTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);

      const finalIncome = onboardingIncome + transactionIncome;
      const finalExpenses = transactionExpenses;
      const finalBalance = finalIncome - finalExpenses;

      const savingsRate =
        finalIncome > 0
          ? Math.round((finalBalance / finalIncome) * 100 * 10) / 10
          : 0;

      setDashboardData({
        balance: finalBalance,
        income: finalIncome,
        expenses: finalExpenses,
        savingsRate: savingsRate,
        currency: currency,
        displayName: displayName,
        hasOnboardingData: hasOnboardingData,
        onboardingIncome: onboardingIncome,
        monthlyBudget: monthlyBudget,
        onboardingSavingsGoal: onboardingSavingsGoal,
        totalSpent: totalSpent,
      });
    };

    calculateStats();
  }, [filteredTransactions, user, budgets, readOnboardingData]);

  const getCurrencySymbol = useCallback((currencyCode) => {
    const symbols = {
      USD: "$", EUR: "€", GBP: "£", NGN: "₦",
      KES: "KSh", ZAR: "R", CAD: "CA$", AUD: "AU$",
      JPY: "¥", INR: "₹",
    };
    return symbols[currencyCode] || "$";
  }, []);

  const displayName = user?.name || "User";
  const currencySymbol = getCurrencySymbol(dashboardData.currency);

  // ✅ BUDGET WARNING CHECKS
  const monthlyBudget = dashboardData.monthlyBudget;
  const totalSpent = dashboardData.totalSpent;
  
  // ✅ Alert if exceeded monthly budget
  const isOverBudget = monthlyBudget > 0 && totalSpent > monthlyBudget;
  const isApproachingBudget = monthlyBudget > 0 && totalSpent >= monthlyBudget * 0.7 && totalSpent <= monthlyBudget;

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    dispatch(fetchTransactions()).finally(() => {
      setIsRefreshing(false);
    });
  }, [dispatch]);

  if (isChecking) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dashboard - FinTrack</title>
        <meta
          name="description"
          content="Your FinTrack dashboard - overview of your finances"
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 md:mb-4">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              Welcome back, {displayName.split(" ")[0] || "User"}! 👋
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Here's your financial overview for this {dateRange}.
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

          <div className="flex items-center space-x-2 mt-2 sm:mt-0">
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {[
                { value: "week", label: "Week" },
                { value: "month", label: "Month" },
                { value: "quarter", label: "Quarter" },
                { value: "year", label: "Year" },
              ].map((range) => (
                <button
                  key={range.value}
                  onClick={() => setDateRange(range.value)}
                  className={`px-2 py-1 text-xs rounded transition-colors min-h-[32px] ${
                    dateRange === range.value
                      ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>

            <Link to="/onboarding">
              <button
                className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Edit Profile"
                title="Edit Profile Settings"
              >
                <FiUser className="w-5 h-5" />
              </button>
            </Link>

            <button
              onClick={handleRefresh}
              disabled={isRefreshing || isLoading}
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <FiRefreshCw
                className={`w-5 h-5 ${isRefreshing || isLoading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          Currency: {dashboardData.currency} ({currencySymbol})
        </p>

        {/* ⚠️ BUDGET WARNING ALERTS - Shows when you exceed or approach budget */}
        {isOverBudget && (
          <div className="mb-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🚨</span>
              <div>
                <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                  Monthly Budget Exceeded!
                </p>
                <p className="text-sm text-red-600 dark:text-red-400">
                  You have exceeded your monthly budget of{' '}
                  <span className="font-medium">{currencySymbol}{monthlyBudget.toFixed(2)}</span>.
                  Current spending: <span className="font-medium">{currencySymbol}{totalSpent.toFixed(2)}</span>
                </p>
                <p className="text-xs text-red-500 mt-1">
                  ⚠️ You are spending more than your budget! Review your expenses.
                </p>
              </div>
            </div>
          </div>
        )}

        {isApproachingBudget && !isOverBudget && (
          <div className="mb-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">
                  Approaching Monthly Budget!
                </p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  You are approaching your monthly budget of{' '}
                  <span className="font-medium">{currencySymbol}{monthlyBudget.toFixed(2)}</span>.
                  Current spending: <span className="font-medium">{currencySymbol}{totalSpent.toFixed(2)}</span>
                </p>
                <p className="text-xs text-yellow-500 mt-1">
                  💡 You have used {Math.round((totalSpent / monthlyBudget) * 100)}% of your budget.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 md:gap-3 mb-3 md:mb-4">
          <StatCard
            title="Total Balance"
            amount={dashboardData.balance}
            icon={<FiDollarSign className="w-5 h-5" />}
            color="blue"
            delay={0}
            onClick={() => navigate("/transactions")}
            currencySymbol={currencySymbol}
          />
          <StatCard
            title="Total Income"
            amount={dashboardData.income}
            icon={<FiTrendingUp className="w-5 h-5" />}
            trend={0}
            trendLabel={`vs last ${dateRange}`}
            color="green"
            delay={0.1}
            onClick={() => navigate("/transactions?type=income")}
            currencySymbol={currencySymbol}
          />
          <StatCard
            title="Total Expenses"
            amount={dashboardData.expenses}
            icon={<FiTrendingDown className="w-5 h-5" />}
            trend={0}
            trendLabel={`vs last ${dateRange}`}
            color="red"
            delay={0.2}
            onClick={() => navigate("/transactions?type=expense")}
            currencySymbol={currencySymbol}
          />
          <StatCard
            title="Savings Rate"
            amount={dashboardData.savingsRate}
            icon={<FiTarget className="w-5 h-5" />}
            color="purple"
            delay={0.3}
            isPercentage={true}
            onClick={() => navigate("/savings")}
          />
          <StatCard
            title="Monthly Budget"
            amount={dashboardData.monthlyBudget}
            icon={<FiTarget className="w-5 h-5" />}
            color="yellow"
            delay={0.35}
            onClick={() => navigate("/budget")}
            currencySymbol={currencySymbol}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
          <div className="lg:col-span-2 space-y-3 md:space-y-4">
            <RecentTransactions />
          </div>
          <div className="space-y-3 md:space-y-4">
            <QuickActions />
            <BudgetProgress />
          </div>
        </div>

        <div className="mt-3 md:mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-xs text-blue-700 dark:text-blue-300">
            💡 <span className="font-medium">Tip:</span> Click on any stat card
            to view detailed information. Use the time range buttons above to
            filter your data.
            {!dashboardData.hasOnboardingData ? (
              <span className="block mt-1">
                Start by completing your{" "}
                <Link
                  to="/onboarding"
                  className="text-blue-600 dark:text-blue-400 underline hover:no-underline"
                >
                  onboarding setup
                </Link>
              </span>
            ) : transactions.length === 0 ? (
              <span className="block mt-1">
                Start tracking your finances by adding your first transaction!
              </span>
            ) : (
              <span className="block mt-1">
                Edit your profile by clicking the{" "}
                <FiUser className="inline w-3 h-3" /> icon above.
              </span>
            )}
          </p>
        </div>
      </DashboardLayout>
    </>
  );
};

export default DashboardPage;