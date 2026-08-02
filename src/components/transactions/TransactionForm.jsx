// FILE: frontend/src/components/transactions/TransactionForm.jsx
// COMPLETE FIXED VERSION

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiSave, 
  FiX,
  FiDollarSign,
  FiTag,
  FiCalendar,
  FiType
} from 'react-icons/fi';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import FormSelect from '../common/FormSelect';
import FormTextarea from '../common/FormTextarea';

const transactionSchema = z.object({
  type: z.enum(['income', 'expense'], {
    required_error: 'Please select a transaction type',
  }),
  amount: z.preprocess(
    (val) => {
      if (typeof val === 'string') {
        return parseFloat(val);
      }
      return val;
    },
    z.number()
      .min(0.01, 'Amount must be greater than 0')
      .max(9999999.99, 'Amount is too large')
  ),
  description: z.string()
    .min(2, 'Description must be at least 2 characters')
    .max(200, 'Description cannot exceed 200 characters'),
  category: z.string()
    .min(1, 'Please select a category'),
  date: z.string()
    .min(1, 'Please select a date'),
  notes: z.string()
    .max(500, 'Notes cannot exceed 500 characters')
    .optional(),
});

const categoryOptions = {
  income: [
    { value: 'salary', label: 'Salary' },
    { value: 'investment', label: 'Investment' },
    { value: 'freelance', label: 'Freelance' },
    { value: 'business', label: 'Business' },
    { value: 'gift', label: 'Gift' },
    { value: 'bonus', label: 'Bonus' },
    { value: 'other', label: 'Other Income' },
  ],
  expense: [
    { value: 'food', label: 'Food & Dining' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'rent', label: 'Rent & Housing' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'other', label: 'Other Expense' },
  ],
};

const TransactionForm = ({ 
  initialData = null, 
  onSubmit, 
  isSubmitting = false,
  onCancel,
  defaultType = null
}) => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState(
    defaultType || initialData?.type || 'expense'
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: defaultType || initialData?.type || 'expense',
       amount: initialData?.amount ? Number(initialData.amount.toFixed(2)) : '',
      description: initialData?.description || '',
      category: initialData?.category || '',
      date: initialData?.date || new Date().toISOString().split('T')[0],
      notes: initialData?.notes || '',
    },
  });

  const watchType = watch('type');

  useEffect(() => {
    if (watchType && watchType !== selectedType) {
      setSelectedType(watchType);
      setValue('category', '');
    }
  }, [watchType, setValue, selectedType]);

  const typeOptions = [
    { value: 'income', label: '💰 Income' },
    { value: 'expense', label: '💳 Expense' },
  ];

  const getCategoryOptions = () => {
    const type = watchType || 'expense';
    return categoryOptions[type] || categoryOptions.expense;
  };

  const formTitle = initialData ? 'Edit Transaction' : 'Add Transaction';
  const isEdit = !!initialData;

  const handleCancel = () => {
    try {
      if (onCancel) {
        onCancel();
      } else {
        navigate('/transactions');
      }
    } catch (error) {
      console.error('Navigation error:', error);
      window.location.href = '/transactions';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={handleCancel}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Go back"
            type="button"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {formTitle}
          </h1>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {isEdit ? 'Update your transaction' : 'Record a new transaction'}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Type Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Transaction Type *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {typeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setValue('type', option.value);
                  setSelectedType(option.value);
                }}
                className={`py-3 px-4 rounded-lg border-2 font-medium transition-all min-h-[44px] ${
                  watchType === option.value
                    ? option.value === 'income'
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                      : 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-600 dark:text-gray-400'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          {errors.type && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.type.message}</p>
          )}
        </div>

        {/* Amount */}
        <FormInput
          label="Amount *"
          name="amount"
          type="number"
          placeholder="0.00"
          step="0.01"
          min="0"
          register={register}
          error={errors.amount?.message}
          touched={touchedFields.amount}
          required
          autoFocus
          icon={<FiDollarSign className="w-5 h-5" />}
          helperText="Enter the transaction amount"
        />

        {/* Description */}
        <FormInput
          label="Description *"
          name="description"
          type="text"
          placeholder="Enter a description"
          register={register}
          error={errors.description?.message}
          touched={touchedFields.description}
          required
          icon={<FiType className="w-5 h-5" />}
          helperText="Brief description of the transaction"
        />

        {/* Category */}
        <FormSelect
          label="Category *"
          name="category"
          options={getCategoryOptions()}
          register={register}
          error={errors.category?.message}
          touched={touchedFields.category}
          required
          helperText="Select a category that best describes this transaction"
        />

        {/* Date */}
        <FormInput
          label="Date *"
          name="date"
          type="date"
          register={register}
          error={errors.date?.message}
          touched={touchedFields.date}
          required
          icon={<FiCalendar className="w-5 h-5" />}
        />

        {/* Notes */}
        <FormTextarea
          label="Notes (Optional)"
          name="notes"
          placeholder="Add any additional notes..."
          register={register}
          error={errors.notes?.message}
          touched={touchedFields.notes}
          rows={3}
          maxLength={500}
          helperText="Add any additional details about this transaction"
        />

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            <FiSave className="w-4 h-4 mr-1" />
            {isEdit ? 'Update Transaction' : 'Save Transaction'}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            fullWidth
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            <FiX className="w-4 h-4 mr-1" />
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};
export default TransactionForm;