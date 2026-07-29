// FILE: frontend/src/components/features/ComparisonTable.jsx


import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';

/**
 *  Comparison Table Component
 * 
 *  Child Explanation:
 * "This is like a scoreboard that compares FinTrack to other apps.
 * Green checkmarks mean FinTrack has that feature.
 * Red X marks mean the other apps don't have it."
 * 
 *  Technical Explanation:
 * "A responsive comparison table that shows feature availability across products.
 * On mobile, it collapses into cards for better viewing."
 */
const ComparisonTable = ({ data, delay = 0 }) => {
  const [activeTab, setActiveTab] = useState('all');
  
  // Get unique categories
  const categories = ['all', ...new Set(data.map(item => item.category))];

  // Filter data by category
  const filteredData = activeTab === 'all' 
    ? data 
    : data.filter(item => item.category === activeTab);

  // Get all product names (excluding 'feature' and 'category')
  const products = data.length > 0 
    ? Object.keys(data[0]).filter(key => key !== 'feature' && key !== 'category')
    : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="w-full"
    >
      {/*  Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors min-h-[44px] ${
              activeTab === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/*  Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                Feature
              </th>
              {products.map((product) => (
                <th
                  key={product}
                  className={`px-4 py-3 text-center text-sm font-semibold border border-gray-200 dark:border-gray-700 ${
                    product === 'FinTrack'
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {product}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                  {row.feature}
                </td>
                {products.map((product) => (
                  <td
                    key={product}
                    className={`px-4 py-3 text-center border border-gray-200 dark:border-gray-700 ${
                      product === 'FinTrack'
                        ? 'bg-blue-50/50 dark:bg-blue-900/10'
                        : ''
                    }`}
                  >
                    {row[product] === true ? (
                      <FiCheck className="w-5 h-5 text-green-500 mx-auto" />
                    ) : row[product] === false ? (
                      <FiX className="w-5 h-5 text-red-500 mx-auto" />
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/*  Mobile Cards */}
      <div className="md:hidden space-y-4">
        {filteredData.map((row, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
              {row.feature}
            </h4>
            <div className="space-y-2">
              {products.map((product) => (
                <div key={product} className="flex items-center justify-between py-1">
                  <span className={`text-sm font-medium ${
                    product === 'FinTrack'
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {product}
                  </span>
                  {row[product] === true ? (
                    <FiCheck className="w-5 h-5 text-green-500" />
                  ) : row[product] === false ? (
                    <FiX className="w-5 h-5 text-red-500" />
                  ) : (
                    <span className="text-sm text-gray-400">—</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ComparisonTable;