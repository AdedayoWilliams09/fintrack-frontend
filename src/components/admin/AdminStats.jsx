// FILE: frontend/src/components/admin/AdminStats.jsx
// REPLACE with this version

import React from 'react';
import { FiUsers, FiCreditCard, FiDollarSign, FiUserCheck } from 'react-icons/fi';
import AdminStatCard from './AdminStatCard'; // ← NEW: Use admin-specific card

const AdminStats = ({ stats, loading }) => {
  const defaultStats = {
    totalUsers: 0,
    totalTransactions: 0,
    monthlyRevenue: 0,
    activeUsers: 0,
  };

  const data = stats || defaultStats;

  const statItems = [
    {
      title: 'Total Users',
      amount: data.totalUsers,
      icon: <FiUsers className="w-5 h-5 md:w-6 md:h-6" />,
      color: 'blue',
      trend: 12,
      trendLabel: 'vs last month',
      delay: 0,
      formatType: 'number', // ← Shows as plain number
    },
    {
      title: 'Total Transactions',
      amount: data.totalTransactions,
      icon: <FiCreditCard className="w-5 h-5 md:w-6 md:h-6" />,
      color: 'green',
      trend: 8,
      trendLabel: 'vs last month',
      delay: 0.1,
      formatType: 'number', // ← Shows as plain number
    },
    {
      title: 'Monthly Revenue',
      amount: data.monthlyRevenue,
      icon: <FiDollarSign className="w-5 h-5 md:w-6 md:h-6" />,
      color: 'purple',
      trend: 23,
      trendLabel: 'vs last month',
      delay: 0.2,
      formatType: 'currency', // ← Shows with $ and 2 decimals
    },
    {
      title: 'Active Users',
      amount: data.activeUsers,
      icon: <FiUserCheck className="w-5 h-5 md:w-6 md:h-6" />,
      color: 'yellow',
      trend: -2,
      trendLabel: 'vs last month',
      delay: 0.3,
      formatType: 'number', // ← Shows as plain number
    },
  ];

  return (
    <section aria-label="Platform statistics">
      <h2 className="sr-only">Platform Statistics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statItems.map((item, index) => (
          <AdminStatCard
            key={index}
            title={item.title}
            amount={item.amount}
            icon={item.icon}
            color={item.color}
            trend={item.trend}
            trendLabel={item.trendLabel}
            delay={item.delay}
            formatType={item.formatType}
            currencySymbol="$"
          />
        ))}
      </div>
    </section>
  );
};

export default AdminStats;