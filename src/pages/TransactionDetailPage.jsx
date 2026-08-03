// FILE: frontend/src/pages/TransactionDetailPage.jsx
// CLEANED VERSION - Removed unused imports and commented code

import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { 
  FiArrowLeft, 
  FiEdit2, 
  FiTrash2,
  FiCalendar,
  FiDollarSign,
  FiTag,
  FiType,
  FiAlertCircle
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import { deleteTransaction, fetchTransactions } from '../store/transactionSlice';
import { formatCurrency } from '../utils/helpers';

const TransactionDetailPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [transaction, setTransaction] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const loadTransaction = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const stored = localStorage.getItem('transactions');
        if (stored) {
          const transactions = JSON.parse(stored);
          const found = transactions.find(t => t.id === parseInt(id));
          if (found) {
            setTransaction(found);
            setIsLoading(false);
            return;
          }
        }
        
        const result = await dispatch(fetchTransactions()).unwrap();
        if (result.transactions) {
          const found = result.transactions.find(t => t.id === parseInt(id));
          if (found) {
            setTransaction(found);
          } else {
            setError('Transaction not found');
          }
        }
      } catch (err) {
        console.error('Error loading transaction:', err);
        setError('Failed to load transaction');
      } finally {
        setIsLoading(false);
      }
    };

    loadTransaction();
  }, [id, dispatch]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await dispatch(deleteTransaction(parseInt(id))).unwrap();
      navigate('/transactions');
    } catch (err) {
      console.error('Error deleting transaction:', err);
      setError('Failed to delete transaction');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      food: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
      transportation: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
      shopping: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
      entertainment: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400',
      utilities: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
      healthcare: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
      education: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
      salary: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
      investment: 'bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400',
      rent: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
      default: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
    };
    return colors[category] || colors.default;
  };

  const getTypeColor = (type) => {
    return type === 'income' 
      ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
      : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400';
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading transaction...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !transaction) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {error || 'Transaction Not Found'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              {error || "The transaction you're looking for doesn't exist or has been deleted."}
            </p>
            <Link to="/transactions">
              <Button variant="primary">
                <FiArrowLeft className="w-4 h-4 mr-1" />
                Back to Transactions
              </Button>
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const isIncome = transaction.type === 'income';

  return (
    <>
      <Helmet>
        <title>Transaction Details - FinTrack</title>
        <meta name="description" content="View transaction details" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <Link
                to="/transactions"
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Go back"
              >
                <FiArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">
                {transaction.description}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to={`/transactions/${transaction.id}/edit`}>
                <Button variant="outline" size="sm">
                  <FiEdit2 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </Link>
              <Button 
                variant="danger" 
                size="sm"
                onClick={() => setShowDeleteModal(true)}
              >
                <FiTrash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>

          {/* Transaction Details Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Amount Header */}
            <div className={`p-6 ${isIncome ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'} border-b border-gray-200 dark:border-gray-700`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Amount</p>
                  <p className={`text-3xl font-bold ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(transaction.type)}`}>
                  {transaction.type === 'income' ? '💰 Income' : '💳 Expense'}
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Description */}
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-start gap-3">
                  <FiTag className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {transaction.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Category */}
              <div className="flex items-start gap-3">
                <FiTag className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(transaction.category)}`}>
                    {transaction.category}
                  </span>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-start gap-3">
                <FiCalendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                  <p className="text-gray-900 dark:text-white">
                    {formatDate(transaction.date)}
                  </p>
                </div>
              </div>

              {/* Type */}
              <div className="flex items-start gap-3">
                <FiType className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Type</p>
                  <p className="text-gray-900 dark:text-white capitalize">
                    {transaction.type}
                  </p>
                </div>
              </div>

              {/* Notes */}
              {transaction.notes && (
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-start gap-3">
                    <FiAlertCircle className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Notes</p>
                      <p className="text-gray-900 dark:text-white">
                        {transaction.notes}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Timestamps */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-gray-400 dark:text-gray-500">
                {transaction.createdAt && (
                  <p>Created: {new Date(transaction.createdAt).toLocaleString()}</p>
                )}
                {transaction.updatedAt && (
                  <p>Last updated: {new Date(transaction.updatedAt).toLocaleString()}</p>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/transactions">
              <Button variant="outline">
                <FiArrowLeft className="w-4 h-4 mr-1" />
                Back to Transactions
              </Button>
            </Link>
            <Link to={`/transactions/${transaction.id}/edit`}>
              <Button variant="primary">
                <FiEdit2 className="w-4 h-4 mr-1" />
                Edit Transaction
              </Button>
            </Link>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6 shadow-2xl">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Delete Transaction
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Are you sure you want to delete this transaction? This action cannot be undone.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="danger"
                  fullWidth
                  onClick={handleDelete}
                  loading={isDeleting}
                  disabled={isDeleting}
                >
                  <FiTrash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowDeleteModal(false)}
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
};

export default TransactionDetailPage;