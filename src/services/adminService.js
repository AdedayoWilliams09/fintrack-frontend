// FILE: frontend/src/services/adminService.js
// CREATED: New file
import api from '../utils/axiosConfig';

const ADMIN_BASE = '/admin';

export const adminService = {
  /**
   * Fetch platform statistics
   * @returns {Promise} Stats data including users, transactions, revenue
   */
  getStats: async () => {
    try {
      const response = await api.get(`${ADMIN_BASE}/stats`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stats' };
    }
  },

  /**
   * Fetch user activity
   * @returns {Promise} Activity data including new users and recent transactions
   */
  getActivity: async () => {
    try {
      const response = await api.get(`${ADMIN_BASE}/activity`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch activity' };
    }
  },

  /**
   * Fetch all users (for future admin pages)
   * @param {Object} params - Query parameters
   * @returns {Promise} User list
   */
  getUsers: async (params = {}) => {
    try {
      const response = await api.get(`${ADMIN_BASE}/users`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch users' };
    }
  },

  /**
   * Fetch all transactions (for future admin pages)
   * @param {Object} params - Query parameters
   * @returns {Promise} Transaction list
   */
  getTransactions: async (params = {}) => {
    try {
      const response = await api.get(`${ADMIN_BASE}/transactions`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch transactions' };
    }
  },
};