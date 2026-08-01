// FILE: frontend/src/components/onboarding/OnboardingLayout.jsx

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProgressIndicator from './ProgressIndicator';

/**
 *  Onboarding Layout Component
 * 
 *  Child Explanation:
 * "This is like the frame of a picture book. It holds the progress bar at the top,
 * the content in the middle, and navigation buttons at the bottom."
 * 
 *  Technical Explanation:
 * "A layout wrapper for onboarding steps with progress indicator and navigation."
 */
const OnboardingLayout = ({
  children,
  steps,
  currentStep,
  totalSteps,
  onNext,
  onBack,
  onSkip,
  isNextLoading = false,
  isNextDisabled = false,
  hideBack = false,
  hideSkip = false,
  nextLabel = 'Next',
  backLabel = 'Back',
}) => {
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header with Logo */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              FinTrack
            </span>
          </Link>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <ProgressIndicator steps={steps} currentStep={currentStep} />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl"
        >
          {children}
        </motion.div>
      </main>

      {/* Footer with Navigation */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {!hideBack && currentStep > 0 && (
                <button
                  onClick={onBack}
                  className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors min-h-[44px]"
                >
                  {backLabel}
                </button>
              )}
              {!hideSkip && !isLastStep && (
                <button
                  onClick={onSkip}
                  className="px-4 py-2 text-sm font-medium text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px]"
                >
                  Skip
                </button>
              )}
            </div>

            <button
              onClick={onNext}
              disabled={isNextDisabled || isNextLoading}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all min-h-[44px] ${
                isNextDisabled || isNextLoading
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
              }`}
            >
              {isNextLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Loading...
                </span>
              ) : isLastStep ? (
                'Complete Setup'
              ) : (
                nextLabel
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OnboardingLayout;