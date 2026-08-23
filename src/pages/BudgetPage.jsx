// FILE: frontend/src/pages/BudgetPage.jsx
// COMPLETE FIXED - Monthly target shows total category budgets

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { FiPlus } from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import BudgetCard from '../components/budget/BudgetCard';
import BudgetForm from '../components/budget/BudgetForm';
import {
  fetchBudgets,
  addBudget,
  updateBudget,
  deleteBudget,
  selectBudgets,
  selectIsLoading,
  selectError,
} from '../store/budgetSlice';
import { selectFilteredTransactions } from '../store/transactionSlice';
import { selectUser } from '../store/authSlice';

const BudgetPage = () => {
  const dispatch = useDispatch();
  const budgets = useSelector(selectBudgets);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const transactions = useSelector(selectFilteredTransactions);
  const user = useSelector(selectUser);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currencySymbol, setCurrencySymbol] = useState('$');
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [defaultBudget, setDefaultBudget] = useState(0);
  const [onboardingIncome, setOnboardingIncome] = useState(0);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // ✅ FIXED: Get currency from user object FIRST, then onboarding
  useEffect(() => {
    const getCurrencyData = () => {
      let currency = 'USD';
      
      // 1. Try user object first (most reliable - updated by profile)
      if (user?.currency) {
        currency = user.currency;
        console.log('✅ Using currency from user:', currency);
      } else {
        // 2. Try onboarding data
        try {
          const onboarding = localStorage.getItem('onboardingData');
          if (onboarding) {
            const data = JSON.parse(onboarding);
            if (data.profile?.currency) {
              currency = data.profile.currency;
              console.log('✅ Using currency from onboarding:', currency);
            }
          }
        } catch (e) {}
        
        // 3. Try user-specific onboarding
        if (currency === 'USD' && user?.id) {
          try {
            const onboarding = localStorage.getItem(`onboardingData_${user.id}`);
            if (onboarding) {
              const data = JSON.parse(onboarding);
              if (data.profile?.currency) {
                currency = data.profile.currency;
                console.log('✅ Using currency from user-specific onboarding:', currency);
              }
            }
          } catch (e) {}
        }
      }
      
      // Get budget data
      try {
        const onboarding = localStorage.getItem('onboardingData');
        if (onboarding) {
          const data = JSON.parse(onboarding);
          setDefaultBudget(data.budget?.monthlyBudget || 0);
          
          const income = data.income?.incomeSources?.reduce(
            (sum, source) => sum + Number(source.amount || 0), 0
          ) || 0;
          setOnboardingIncome(income);
        }
      } catch (e) {
        setDefaultBudget(0);
        setOnboardingIncome(0);
      }
      
      // Currency symbols
      const symbols = {
        'USD': '$',
        'EUR': '€',
        'GBP': '£',
        'NGN': '₦',
        'KES': 'KSh',
        'ZAR': 'R',
        'CAD': 'CA$',
        'AUD': 'AU$',
        'JPY': '¥',
        'INR': '₹',
      };
      
      setCurrencyCode(currency);
      setCurrencySymbol(symbols[currency] || '$');
    };
    
    getCurrencyData();
  }, [user]);

  // ✅ Fetch budgets only once on mount
  useEffect(() => {
    if (isInitialLoad) {
      dispatch(fetchBudgets());
      setIsInitialLoad(false);
    }
  }, [dispatch, isInitialLoad]);

  const getSpentForCategory = (category) => {
    return transactions
      .filter(t => t.category === category && t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);
  };

  const budgetsWithSpent = budgets.map(budget => ({
    ...budget,
    spent: getSpentForCategory(budget.category),
  }));

  const budgetedCategories = budgets.map(b => b.category);

  const unbudgetedExpenses = transactions
    .filter(t => t.type === 'expense' && !budgetedCategories.includes(t.category))
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const unbudgetedCategories = [...new Set(
    transactions
      .filter(t => t.type === 'expense' && !budgetedCategories.includes(t.category))
      .map(t => t.category)
  )];

  const transactionIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const totalIncome = onboardingIncome + transactionIncome;
  const totalCategoryBudgets = budgetsWithSpent.reduce((sum, b) => sum + b.amount, 0);
  const effectiveBudget = defaultBudget > 0 ? defaultBudget : totalCategoryBudgets;

  const handleAddBudget = () => {
    setEditingBudget(null);
    setIsFormOpen(true);
  };

  const handleEditBudget = (budget) => {
    setEditingBudget(budget);
    setIsFormOpen(true);
  };

  const handleDeleteBudget = (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      dispatch(deleteBudget(id));
    }
  };

  const handleFormSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingBudget) {
        await dispatch(updateBudget({ id: editingBudget.id, data })).unwrap();
      } else {
        await dispatch(addBudget(data)).unwrap();
      }
      setIsFormOpen(false);
      setEditingBudget(null);
    } catch (err) {
      console.error('Failed to save budget:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingBudget(null);
  };

  const overBudget = budgetsWithSpent.filter(b => b.spent > b.amount);
  const approachingBudget = budgetsWithSpent.filter(b => b.spent >= b.amount * 0.7 && b.spent <= b.amount);
  
  const totalSpentAll = budgetsWithSpent.reduce((sum, b) => sum + b.spent, 0);
  
  // ✅ FIXED: Monthly target should show total category budgets, not just defaultBudget
  const monthlyTarget = totalCategoryBudgets > 0 ? totalCategoryBudgets : defaultBudget;
  
  const existingCategories = budgets.map(b => b.category);

  // ✅ Only show loading on initial load
  if (isLoading && isInitialLoad) {
    return (
      <DashboardLayout>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading budgets...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Budget - FinTrack</title>
        <meta name="description" content="Manage your budgets and track spending" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                Budgets
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Currency: {currencyCode} ({currencySymbol})
              </p>
            </div>
            <Button variant="primary" onClick={handleAddBudget}>
              <FiPlus className="w-4 h-4 mr-1" />
              Add Budget
            </Button>
          </div>

          {/* ⚠️ Total Budget vs Monthly Target Warning */}
          {monthlyTarget > 0 && totalCategoryBudgets > monthlyTarget && (
            <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">
                    Total Budget Exceeds Monthly Target!
                  </p>
                  <p className="text-sm text-yellow-600 dark:text-yellow-400">
                    Your total category budgets of <span className="font-medium">{currencySymbol}{totalCategoryBudgets.toFixed(0)}</span> exceeds your monthly target of <span className="font-medium">{currencySymbol}{monthlyTarget.toFixed(0)}</span> by <span className="font-medium">{currencySymbol}{(totalCategoryBudgets - monthlyTarget).toFixed(0)}</span>.
                  </p>
                  <p className="text-xs text-yellow-500 mt-1">
                    💡 Tip: Consider reducing some category budgets to stay within your monthly target.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ⚠️ Unbudgeted Expenses Warning */}
          {unbudgetedExpenses > 0 && (
            <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                    Unbudgeted Expenses Detected!
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    You have <span className="font-medium">{currencySymbol}{unbudgetedExpenses.toFixed(2)}</span> in categories without budgets.
                  </p>
                  <button
                    onClick={handleAddBudget}
                    className="mt-2 text-sm text-blue-700 dark:text-blue-300 underline hover:no-underline font-medium"
                  >
                    + Add a budget for these categories
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ⚠️ Budget vs Income Warnings */}
          {totalIncome > 0 && effectiveBudget > 0 && (
            <>
              {effectiveBudget > totalIncome && (
                <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🚨</span>
                    <div>
                      <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                        Budget Exceeds Income!
                      </p>
                      <p className="text-sm text-red-600 dark:text-red-400">
                        Your total budget of <span className="font-medium">{currencySymbol}{effectiveBudget.toFixed(0)}</span> exceeds your total income of <span className="font-medium">{currencySymbol}{totalIncome.toFixed(0)}</span> by <span className="font-medium">{currencySymbol}{(effectiveBudget - totalIncome).toFixed(0)}</span>.
                      </p>
                      <p className="text-xs text-red-500 mt-1">
                        ⚠️ You are spending more than you earn!
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ⚠️ Overall Monthly Budget Warning */}
          {monthlyTarget > 0 && totalSpentAll > monthlyTarget && (
            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🚨</span>
                <div>
                  <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                    Monthly Budget Exceeded!
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-400">
                    You have exceeded your total monthly budget of{' '}
                    <span className="font-medium">{currencySymbol}{monthlyTarget.toFixed(0)}</span>.
                    Current total spending: <span className="font-medium">{currencySymbol}{totalSpentAll.toFixed(0)}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {monthlyTarget > 0 && totalSpentAll >= monthlyTarget * 0.7 && totalSpentAll <= monthlyTarget && (
            <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">
                    Approaching Monthly Budget!
                  </p>
                  <p className="text-sm text-yellow-600 dark:text-yellow-400">
                    You are approaching your total monthly budget of{' '}
                    <span className="font-medium">{currencySymbol}{monthlyTarget.toFixed(0)}</span>.
                    Current total spending: <span className="font-medium">{currencySymbol}{totalSpentAll.toFixed(0)}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ⚠️ Category Budget Warnings */}
          {overBudget.length > 0 && (
            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🚨</span>
                <div>
                  <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                    Category Budgets Exceeded!
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-400">
                    You have exceeded your budget on: <span className="font-medium">{overBudget.map(b => b.category).join(', ')}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {approachingBudget.length > 0 && overBudget.length === 0 && (
            <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">
                    Approaching Category Budgets!
                  </p>
                  <p className="text-sm text-yellow-600 dark:text-yellow-400">
                    You are close to your budget on: <span className="font-medium">{approachingBudget.map(b => b.category).join(', ')}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Budget Cards Grid */}
          {(() => {
            const hasNoBudgets = budgetsWithSpent.length === 0;
            const hasNoUnbudgeted = unbudgetedExpenses === 0;
            
            if (hasNoBudgets && hasNoUnbudgeted) {
              return (
                <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No Budgets Set
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    Create your first budget to start tracking your spending!
                  </p>
                  <Button variant="primary" onClick={handleAddBudget}>
                    <FiPlus className="w-4 h-4 mr-1" />
                    Create Budget
                  </Button>
                </div>
              );
            }
            
            return (
              <>
                {/* Summary Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Total Budget</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {currencySymbol}{totalCategoryBudgets.toFixed(0)}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Total Spent</p>
                    <p className="text-lg font-bold text-red-600 dark:text-red-400">
                      {currencySymbol}{(totalSpentAll + unbudgetedExpenses).toFixed(0)}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Remaining</p>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      {currencySymbol}{(totalCategoryBudgets - totalSpentAll - unbudgetedExpenses).toFixed(0)}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Monthly Target</p>
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {currencySymbol}{monthlyTarget.toFixed(0)}
                    </p>
                  </div>
                </div>

                {/* Budget Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {budgetsWithSpent.map((budget, index) => (
                    <BudgetCard
                      key={budget.id}
                      budget={budget}
                      onEdit={handleEditBudget}
                      onDelete={handleDeleteBudget}
                      currencySymbol={currencySymbol}
                      delay={index * 0.05}
                    />
                  ))}
                </div>

                {/* Unbudgeted Expenses Card */}
                {unbudgetedExpenses > 0 && (
                  <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          💡 Unbudgeted Expenses
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Expenses in categories without budgets
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {unbudgetedCategories.map(cat => (
                            <span key={cat} className="px-2 py-0.5 text-xs bg-blue-200 dark:bg-blue-800 text-blue-700 dark:text-blue-300 rounded-full">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                          {currencySymbol}{unbudgetedExpenses.toFixed(2)}
                        </p>
                        <button
                          onClick={handleAddBudget}
                          className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Add budget →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            );
          })()}

          {/* Budget Form Modal */}
          <BudgetForm
            isOpen={isFormOpen}
            onClose={handleFormClose}
            onSubmit={handleFormSubmit}
            initialData={editingBudget}
            isSubmitting={isSubmitting}
            defaultBudget={defaultBudget}
            existingCategories={existingCategories}
            currencySymbol={currencySymbol}
          />
        </div>
      </DashboardLayout>
    </>
  );
};

export default BudgetPage;