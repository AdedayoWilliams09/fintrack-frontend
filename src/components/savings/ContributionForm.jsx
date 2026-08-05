// FILE: frontend/src/components/savings/ContributionForm.jsx
// CREATED: New file

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSave } from 'react-icons/fi';
import Button from '../common/Button';
import FormInput from '../common/FormInput';

const contributionSchema = z.object({
  amount: z.coerce.number()
    .min(0.01, 'Contribution must be greater than 0'),
});

/**
 * 📝 Contribution Form Component (Modal)
 * 
 * 🧒 Child Explanation:
 * "This is like a piggy bank deposit form. You enter how much you want to add to your savings goal."
 * 
 * 👨‍💻 Technical Explanation:
 * "A modal form for adding contributions to a savings goal."
 */
const ContributionForm = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  goalName = '',
  isSubmitting = false 
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(contributionSchema),
    defaultValues: {
      amount: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({ amount: '' });
    }
  }, [isOpen, reset]);

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-700">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Add to {goalName || 'Savings'}
                </h3>
                <button
                  onClick={handleClose}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close"
                >
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <FormInput
                  label="Contribution Amount"
                  name="amount"
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  register={register}
                  error={errors.amount?.message}
                  touched={touchedFields.amount}
                  required
                  helperText="How much would you like to add?"
                />

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                  >
                    <FiSave className="w-4 h-4 mr-1" />
                    Add Contribution
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    fullWidth
                    onClick={handleClose}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContributionForm;