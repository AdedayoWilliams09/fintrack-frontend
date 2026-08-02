// FILE: frontend/src/pages/AddTransactionPage.jsx
// COMPLETE FIXED VERSION

import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import DashboardLayout from '../components/layout/DashboardLayout';
import TransactionForm from '../components/transactions/TransactionForm';
import { addTransaction, updateTransaction, fetchTransactions } from '../store/transactionSlice';

const AddTransactionPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [transaction, setTransaction] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isFetching, setIsFetching] = useState(!!id);
  const [error, setError] = useState(null);

  // Get type from URL params
  const typeFromUrl = searchParams.get('type');

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      setIsFetching(true);
      
      try {
        const stored = localStorage.getItem('transactions');
        if (stored) {
          const transactions = JSON.parse(stored);
          const found = transactions.find(t => t.id === parseInt(id));
          if (found) {
            setTransaction(found);
            setIsFetching(false);
            return;
          }
        }
        
        dispatch(fetchTransactions()).then((result) => {
          if (result.payload?.transactions) {
            const found = result.payload.transactions.find(t => t.id === parseInt(id));
            if (found) {
              setTransaction(found);
            } else {
              setError('Transaction not found');
            }
          }
          setIsFetching(false);
        }).catch(() => {
          setIsFetching(false);
          setError('Failed to load transaction');
        });
      } catch (err) {
        console.error('Error loading transaction:', err);
        setIsFetching(false);
        setError('Error loading transaction');
      }
    }
  }, [id, dispatch]);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (isEditing && id) {
        await dispatch(updateTransaction({ 
          id: parseInt(id), 
          data: { ...data, id: parseInt(id) } 
        })).unwrap();
      } else {
        await dispatch(addTransaction(data)).unwrap();
      }
      
      navigate('/transactions');
    } catch (err) {
      console.error('Failed to save transaction:', err);
      setError(err || 'Failed to save transaction');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    try {
      navigate('/transactions');
    } catch (err) {
      console.error('Navigation error:', err);
      window.location.href = '/transactions';
    }
  };

  if (isFetching) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading transaction...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || (isEditing && !transaction && !isFetching)) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {error || 'Transaction Not Found'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              {error || "The transaction you're looking for doesn't exist or has been deleted."}
            </p>
            <button
              onClick={() => navigate('/transactions')}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Go back to transactions
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{isEditing ? 'Edit Transaction' : 'Add Transaction'} - FinTrack</title>
        <meta 
          name="description" 
          content={isEditing ? 'Edit your transaction' : 'Add a new transaction to track your finances'} 
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <TransactionForm
          initialData={transaction}
          onSubmit={handleSubmit}
          isSubmitting={isLoading}
          onCancel={handleCancel}
          defaultType={typeFromUrl}
        />
      </DashboardLayout>
    </>
  );
};

export default AddTransactionPage;