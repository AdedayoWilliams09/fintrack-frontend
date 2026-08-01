// FILE: frontend/src/pages/OnboardingPage.jsx

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  FiUser, 
  FiDollarSign, 
  FiTarget, 
  FiCheckCircle,
  FiPlus,
  FiTrash2,
  FiArrowRight
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import OnboardingLayout from '../components/onboarding/OnboardingLayout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import FormSelect from '../components/common/FormSelect';

/**
 * 📋 Step Definitions
 */
const steps = [
  { id: 'profile', label: 'Profile' },
  { id: 'income', label: 'Income' },
  { id: 'budget', label: 'Budget' },
  { id: 'complete', label: 'Complete' },
];

/**
 * 📋 Currency Options
 */
const currencyOptions = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'NGN', label: 'NGN (₦)' },
  { value: 'KES', label: 'KES (KSh)' },
  { value: 'ZAR', label: 'ZAR (R)' },
  { value: 'CAD', label: 'CAD (CA$)' },
  { value: 'AUD', label: 'AUD (AU$)' },
  { value: 'JPY', label: 'JPY (¥)' },
  { value: 'INR', label: 'INR (₹)' },
];

/**
 * 📋 Income Frequency Options
 */
const frequencyOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Bi-Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'irregular', label: 'Irregular' },
];

/**
 * 📋 Budget Period Options
 */
const budgetPeriodOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

/**
 * 📋 Step 1: Profile Schema
 */
const profileSchema = z.object({
  displayName: z.string()
    .min(2, 'Display name is required')
    .max(50, 'Display name is too long'),
  currency: z.string()
    .min(1, 'Please select your preferred currency'),
});

/**
 * 📋 Step 2: Income Schema
 */
const incomeSchema = z.object({
  incomeSources: z.array(z.object({
    name: z.string().min(1, 'Income source name is required'),
    amount: z.coerce.number().min(0.01, 'Amount must be greater than 0'),
    frequency: z.string().min(1, 'Please select frequency'),
  })).min(1, 'Please add at least one income source'),
});

/**
 * 📋 Step 3: Budget Schema
 */
const budgetSchema = z.object({
  monthlyBudget: z.coerce.number()
    .min(0, 'Budget must be 0 or greater'),
  budgetPeriod: z.string()
    .min(1, 'Please select a budget period'),
  savingsGoal: z.coerce.number()
    .min(0, 'Savings goal must be 0 or greater')
    .optional(),
});

/**
 * 🏠 Onboarding Page
 * 
 * 🧒 Child Explanation:
 * "This is like a welcome guide that helps you set up your account step by step.
 * It asks you questions about your finances and helps you get started."
 * 
 * 👨‍💻 Technical Explanation:
 * "A multi-step onboarding flow that collects user preferences, income sources, and budget information."
 */
const OnboardingPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [onboardingData, setOnboardingData] = useState({
    profile: { displayName: user?.name || '', currency: 'USD' },
    income: { incomeSources: [{ name: '', amount: 0, frequency: 'monthly' }] },
    budget: { monthlyBudget: 0, budgetPeriod: 'monthly', savingsGoal: 0 },
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Profile Form
  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: onboardingData.profile,
    mode: 'onChange',
  });

  // Income Form
  const incomeForm = useForm({
    resolver: zodResolver(incomeSchema),
    defaultValues: onboardingData.income,
    mode: 'onChange',
  });

  // Budget Form
  const budgetForm = useForm({
    resolver: zodResolver(budgetSchema),
    defaultValues: onboardingData.budget,
    mode: 'onChange',
  });

  // Handle Step Navigation
  const handleNext = async () => {
    let isValid = false;

    if (currentStep === 0) {
      isValid = await profileForm.trigger();
      if (isValid) {
        const values = profileForm.getValues();
        setOnboardingData(prev => ({ ...prev, profile: values }));
      }
    } else if (currentStep === 1) {
      isValid = await incomeForm.trigger();
      if (isValid) {
        const values = incomeForm.getValues();
        setOnboardingData(prev => ({ ...prev, income: values }));
      }
    } else if (currentStep === 2) {
      isValid = await budgetForm.trigger();
      if (isValid) {
        const values = budgetForm.getValues();
        setOnboardingData(prev => ({ ...prev, budget: values }));
      }
    } else if (currentStep === 3) {
      // Step 3 is the summary/complete screen; no validation required
      isValid = true;
    }

    if (isValid) {
      if (currentStep === steps.length - 1) {
        // Complete onboarding
        await handleComplete();
      } else {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSkip = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    
    try {
      // Save onboarding data
      console.log('✅ Onboarding Data:', onboardingData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('❌ Onboarding failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Income Source Management
  const addIncomeSource = () => {
    const currentSources = incomeForm.getValues().incomeSources;
    incomeForm.setValue('incomeSources', [
      ...currentSources,
      { name: '', amount: 0, frequency: 'monthly' }
    ]);
  };

  const removeIncomeSource = (index) => {
    const currentSources = incomeForm.getValues().incomeSources;
    if (currentSources.length > 1) {
      incomeForm.setValue('incomeSources', 
        currentSources.filter((_, i) => i !== index)
      );
    }
  };

  // Render Step Content
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Welcome to FinTrack! 👋
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Let's get your account ready. We'll start with your profile.
              </p>
            </div>

            <form className="space-y-4">
              <FormInput
                label="Display Name"
                name="displayName"
                placeholder="How should we call you?"
                register={profileForm.register}
                error={profileForm.formState.errors.displayName?.message}
                touched={profileForm.formState.touchedFields.displayName}
                required
                autoFocus
                icon={<FiUser className="w-5 h-5" />}
              />

              <FormSelect
                label="Preferred Currency"
                name="currency"
                options={currencyOptions}
                register={profileForm.register}
                error={profileForm.formState.errors.currency?.message}
                touched={profileForm.formState.touchedFields.currency}
                required
                helperText="This will be your default currency for all transactions"
              />
            </form>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Add Your Income Sources
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Tell us about your income so we can track it better.
              </p>
            </div>

            <form className="space-y-4">
              {incomeForm.watch('incomeSources').map((_, index) => (
                <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <FormInput
                        label={`Income Source ${index + 1}`}
                        name={`incomeSources.${index}.name`}
                        placeholder="e.g., Salary, Freelance, Investments"
                        register={incomeForm.register}
                        error={incomeForm.formState.errors.incomeSources?.[index]?.name?.message}
                        touched={incomeForm.formState.touchedFields.incomeSources?.[index]?.name}
                        required
                      />
                      
                      <div className="grid grid-cols-2 gap-3">
                        <FormInput
                          label="Amount"
                          name={`incomeSources.${index}.amount`}
                          type="number"
                          placeholder="0.00"
                          register={incomeForm.register}
                          error={incomeForm.formState.errors.incomeSources?.[index]?.amount?.message}
                          touched={incomeForm.formState.touchedFields.incomeSources?.[index]?.amount}
                          required
                          icon={<FiDollarSign className="w-5 h-5" />}
                        />
                        
                        <FormSelect
                          label="Frequency"
                          name={`incomeSources.${index}.frequency`}
                          options={frequencyOptions}
                          register={incomeForm.register}
                          error={incomeForm.formState.errors.incomeSources?.[index]?.frequency?.message}
                          touched={incomeForm.formState.touchedFields.incomeSources?.[index]?.frequency}
                          required
                        />
                      </div>
                    </div>
                    
                    {incomeForm.watch('incomeSources').length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeIncomeSource(index)}
                        className="mt-6 ml-2 text-red-500 hover:text-red-600 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        aria-label="Remove income source"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addIncomeSource}
                className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors min-h-[44px] flex items-center justify-center gap-2"
              >
                <FiPlus className="w-5 h-5" />
                Add Another Income Source
              </button>
            </form>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Set Your Budget Goals
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Help us understand your spending habits.
              </p>
            </div>

            <form className="space-y-4">
              <FormSelect
                label="Budget Period"
                name="budgetPeriod"
                options={budgetPeriodOptions}
                register={budgetForm.register}
                error={budgetForm.formState.errors.budgetPeriod?.message}
                touched={budgetForm.formState.touchedFields.budgetPeriod}
                required
                helperText="How often do you want to track your budget?"
              />

              <FormInput
                label="Monthly Budget Target"
                name="monthlyBudget"
                type="number"
                placeholder="0.00"
                register={budgetForm.register}
                error={budgetForm.formState.errors.monthlyBudget?.message}
                touched={budgetForm.formState.touchedFields.monthlyBudget}
                required
                icon={<FiTarget className="w-5 h-5" />}
                helperText="What's your target monthly spending?"
              />

              <FormInput
                label="Savings Goal (Optional)"
                name="savingsGoal"
                type="number"
                placeholder="0.00"
                register={budgetForm.register}
                error={budgetForm.formState.errors.savingsGoal?.message}
                touched={budgetForm.formState.touchedFields.savingsGoal}
                icon={<FiDollarSign className="w-5 h-5" />}
                helperText="How much would you like to save?"
              />
            </form>
          </div>
        );

      case 3:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
              <FiCheckCircle className="w-10 h-10 text-green-500" />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                You're All Set! 🎉
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Your account is ready to go. Here's what we've set up:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                  <FiUser className="w-5 h-5" />
                  <span className="font-semibold">Profile</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {onboardingData.profile.displayName || 'User'}'s account
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Currency: {onboardingData.profile.currency}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                  <FiDollarSign className="w-5 h-5" />
                  <span className="font-semibold">Income</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {onboardingData.income.incomeSources.length} source(s)
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 mb-2">
                  <FiTarget className="w-5 h-5" />
                  <span className="font-semibold">Budget</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Target: {onboardingData.profile.currency} {onboardingData.budget.monthlyBudget}
                </p>
                {onboardingData.budget.savingsGoal > 0 && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Savings: {onboardingData.profile.currency} {onboardingData.budget.savingsGoal}
                  </p>
                )}
              </div>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              You can always update these settings later in your profile.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Onboarding - FinTrack | Set Up Your Account</title>
        <meta 
          name="description" 
          content="Complete your FinTrack onboarding setup. Set up your profile, add income sources, and define your budget goals." 
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <OnboardingLayout
        steps={steps}
        currentStep={currentStep}
        totalSteps={steps.length}
        onNext={handleNext}
        onBack={handleBack}
        onSkip={handleSkip}
        isNextLoading={isLoading}
        isNextDisabled={
          (currentStep === 0 && !profileForm.formState.isValid) ||
          (currentStep === 1 && !incomeForm.formState.isValid) ||
          (currentStep === 2 && !budgetForm.formState.isValid)
        }
        hideBack={currentStep === 0}
        hideSkip={currentStep === steps.length - 1}
        nextLabel={currentStep === steps.length - 1 ? 'Complete Setup' : 'Next'}
      >
        {renderStepContent()}
      </OnboardingLayout>
    </>
  );
};

export default OnboardingPage;