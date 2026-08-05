// FILE: frontend/src/pages/DashboardPage.jsx
// COMPLETE FIXED VERSION - With budget warnings on dashboard

import { Helmet } from "react-helmet-async";
import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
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
import { useAuth } from "../hooks/useAuth";
import {
  fetchTransactions,
  selectFilteredTransactions,
  selectIsLoading,
} from "../store/transactionSlice";
import { selectBudgets } from "../store/budgetSlice";

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
    onboardingBudget: 0,
    onboardingSavingsGoal: 0,
  });

  // ✅ FIXED: Only redirect if onboarding is TRULY incomplete (with loading check)
  useEffect(() => {
    // If user is not loaded yet, wait
    if (user === undefined || user === null) {
      return;
    }

    const onboardingData = localStorage.getItem("onboardingData");
    const userData = JSON.parse(localStorage.getItem("user") || "{}");

    // Check if onboarding is complete
    let isOnboardingComplete = false;

    // Check 1: Does user data say onboarding is complete?
    if (userData.onboardingCompleted === true) {
      isOnboardingComplete = true;
    }

    // Check 2: Does onboarding data exist and say it's complete?
    if (onboardingData) {
      try {
        const data = JSON.parse(onboardingData);
        if (data.completed === true) {
          isOnboardingComplete = true;
        }
      } catch (e) {
        isOnboardingComplete = false;
      }
    }

    // Only redirect if user is logged in AND onboarding is NOT complete
    if (user?.email && !isOnboardingComplete) {
      console.log("🔄 Onboarding not complete, redirecting...");
      navigate("/onboarding");
    } else if (user?.email && isOnboardingComplete) {
      console.log("✅ Onboarding complete, staying on dashboard");
    }

    setIsChecking(false);
  }, [navigate, user]);

  // Load transactions on mount
  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  // Calculate dashboard stats
  useEffect(() => {
    const calculateStats = () => {
      const onboarding = localStorage.getItem("onboardingData");
      let currency = "USD";
      let displayName = user?.name || "User";
      let hasOnboardingData = false;
      let onboardingIncome = 0;
      let onboardingBudget = 0;
      let onboardingSavingsGoal = 0;

      if (onboarding) {
        const data = JSON.parse(onboarding);
        currency = data.profile?.currency || "USD";
        displayName = data.profile?.displayName || user?.name || "User";
        hasOnboardingData = true;

        onboardingIncome =
          data.income?.incomeSources?.reduce(
            (sum, source) => sum + Number(source.amount || 0),
            0,
          ) || 0;
        onboardingBudget = Number(data.budget?.monthlyBudget) || 0;
        onboardingSavingsGoal = Number(data.budget?.savingsGoal) || 0;
      }

      const transactionIncome = transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);

      const transactionExpenses = transactions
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
        onboardingBudget: onboardingBudget,
        onboardingSavingsGoal: onboardingSavingsGoal,
      });
    };

    calculateStats();
  }, [transactions, user]);

  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      USD: "$",
      EUR: "€",
      GBP: "£",
      NGN: "₦",
      KES: "KSh",
      ZAR: "R",
      CAD: "CA$",
      AUD: "AU$",
      JPY: "¥",
      INR: "₹",
    };
    return symbols[currencyCode] || "$";
  };

  const displayName = dashboardData.displayName || user?.name || "User";
  const currencySymbol = getCurrencySymbol(dashboardData.currency);

  // Calculate budget status for dashboard warning
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const isOverBudget = totalBudget > 0 && totalSpent > totalBudget;
  const isApproachingBudget = totalBudget > 0 && totalSpent >= totalBudget * 0.7 && totalSpent <= totalBudget;

  const handleRefresh = () => {
    setIsRefreshing(true);
    dispatch(fetchTransactions()).finally(() => {
      setIsRefreshing(false);
    });
  };

  // Show loading while checking onboarding status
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
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 md:mb-4">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              Welcome back, {displayName.split(" ")[0] || "User"}! 👋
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
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {[
                { value: "week", label: "This Week" },
                { value: "month", label: "This Month" },
                { value: "quarter", label: "This Quarter" },
                { value: "year", label: "This Year" },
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
                title="Edit Profile"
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

        {/* Currency Display */}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          Currency: {dashboardData.currency} ({currencySymbol})
        </p>

        {/* Stats Cards Grid */}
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
            trendLabel="vs last month"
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
            trendLabel="vs last month"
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
            amount={dashboardData.onboardingBudget}
            icon={<FiTarget className="w-5 h-5" />}
            color="yellow"
            delay={0.35}
            onClick={() => navigate("/budget")}
            currencySymbol={currencySymbol}
          />
        </div>

        {/* Budget Warning on Dashboard */}
        {isOverBudget && (
          <div className="mb-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">
              🚨 <span className="font-semibold">Budget Alert!</span> You have exceeded your total monthly budget of{' '}
              {currencySymbol}{totalBudget}. Current spending: {currencySymbol}{totalSpent}
            </p>
          </div>
        )}

        {isApproachingBudget && !isOverBudget && (
          <div className="mb-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-sm text-yellow-600 dark:text-yellow-400">
              ⚠️ <span className="font-semibold">Budget Alert!</span> You are approaching your monthly budget of{' '}
              {currencySymbol}{totalBudget}. Current spending: {currencySymbol}{totalSpent}
            </p>
          </div>
        )}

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
            💡 <span className="font-medium">Tip:</span> Click on any stat card
            to view detailed information.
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