// FILE: frontend/src/pages/SavingsPage.jsx
// COMPLETE FIXED - Proper loading state handling

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { FiPlus } from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import SavingsCard from '../components/savings/SavingsCard';
import SavingsForm from '../components/savings/SavingsForm';
import ContributionForm from '../components/savings/ContributionForm';
import {
  fetchSavings,
  addSavings,
  updateSavings,
  deleteSavings,
  contributeToSavings,
  selectSavings,
  selectSavingsLoading,
  selectSavingsError,
} from '../store/savingsSlice';

const SavingsPage = () => {
  const dispatch = useDispatch();
  const savings = useSelector(selectSavings);
  const isLoading = useSelector(selectSavingsLoading);
  const error = useSelector(selectSavingsError);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isContributionOpen, setIsContributionOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [contributingGoal, setContributingGoal] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currencySymbol, setCurrencySymbol] = useState('$');

  // ✅ FIXED: Fetch savings only once on mount
  useEffect(() => {
    dispatch(fetchSavings());
  }, [dispatch]);

  // ✅ Listen for storage changes (when another tab updates)
  useEffect(() => {
    const handleStorageChange = () => {
      dispatch(fetchSavings());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [dispatch]);

  // Get currency from localStorage
  useEffect(() => {
    const onboarding = localStorage.getItem('onboardingData');
    if (onboarding) {
      try {
        const data = JSON.parse(onboarding);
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
        setCurrencySymbol(symbols[data.profile?.currency] || '$');
      } catch (e) {
        setCurrencySymbol('$');
      }
    }
  }, []);

  const handleAddGoal = () => {
    setEditingGoal(null);
    setIsFormOpen(true);
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setIsFormOpen(true);
  };

  const handleDeleteGoal = (id) => {
    if (window.confirm('Are you sure you want to delete this savings goal?')) {
      dispatch(deleteSavings(id));
    }
  };

  const handleContribute = (goal) => {
    setContributingGoal(goal);
    setIsContributionOpen(true);
  };

  const handleFormSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingGoal) {
        await dispatch(updateSavings({ id: editingGoal.id, data })).unwrap();
      } else {
        await dispatch(addSavings(data)).unwrap();
      }
      setIsFormOpen(false);
      setEditingGoal(null);
    } catch (err) {
      console.error('Failed to save goal:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContributionSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await dispatch(contributeToSavings({ 
        id: contributingGoal.id, 
        amount: data.amount 
      })).unwrap();
      setIsContributionOpen(false);
      setContributingGoal(null);
    } catch (err) {
      console.error('Failed to add contribution:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingGoal(null);
  };

  const handleContributionClose = () => {
    setIsContributionOpen(false);
    setContributingGoal(null);
  };

  // Calculate total savings
  const totalTarget = savings.reduce((sum, g) => sum + g.target, 0);
  const totalSaved = savings.reduce((sum, g) => sum + g.saved, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;
  const completedGoals = savings.filter(g => g.saved >= g.target).length;

  // ✅ Show loading state
  if (isLoading && savings.length === 0) {
    return (
      <DashboardLayout>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading savings goals...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Savings - FinTrack</title>
        <meta name="description" content="Track your savings goals" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              Savings Goals
            </h1>
            <Button variant="primary" onClick={handleAddGoal}>
              <FiPlus className="w-4 h-4 mr-1" />
              Add Goal
            </Button>
          </div>

          {/* Summary Stats */}
          {savings.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Goals</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {savings.length}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Target</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {currencySymbol}{totalTarget.toFixed(0)}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Saved</p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                  {currencySymbol}{totalSaved.toFixed(0)}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">Completed</p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                  {completedGoals} / {savings.length}
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              <button
                onClick={() => dispatch(fetchSavings())}
                className="mt-2 text-sm text-red-700 dark:text-red-300 underline hover:no-underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Savings Cards Grid */}
          {savings.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">🏦</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Savings Goals
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Start saving by creating your first goal!
              </p>
              <Button variant="primary" onClick={handleAddGoal}>
                <FiPlus className="w-4 h-4 mr-1" />
                Create Goal
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {savings.map((goal, index) => (
                <SavingsCard
                  key={goal.id}
                  goal={goal}
                  onEdit={handleEditGoal}
                  onDelete={handleDeleteGoal}
                  onContribute={handleContribute}
                  currencySymbol={currencySymbol}
                  delay={index * 0.05}
                />
              ))}
            </div>
          )}

          {/* Savings Form Modal */}
          <SavingsForm
            isOpen={isFormOpen}
            onClose={handleFormClose}
            onSubmit={handleFormSubmit}
            initialData={editingGoal}
            isSubmitting={isSubmitting}
          />

          {/* Contribution Form Modal */}
          <ContributionForm
            isOpen={isContributionOpen}
            onClose={handleContributionClose}
            onSubmit={handleContributionSubmit}
            goalName={contributingGoal?.name}
            isSubmitting={isSubmitting}
          />
        </div>
      </DashboardLayout>
    </>
  );
};

export default SavingsPage;