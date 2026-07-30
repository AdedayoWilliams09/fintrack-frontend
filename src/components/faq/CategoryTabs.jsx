// FILE: frontend/src/components/faq/CategoryTabs.jsx

import { motion } from 'framer-motion';

/**
 *  Category Tabs Component
 * 
 *  Child Explanation:
 * "These are like tabs in a notebook that separate different topics.
 * Click on 'General' to see general questions, or 'Pricing' to see pricing questions."
 * 
 *  Technical Explanation:
 * "A tab navigation component that filters FAQ items by category with active state indication."
 */
const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 min-h-[44px] ${
            activeCategory === category.id
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
          aria-pressed={activeCategory === category.id}
        >
          {category.label}
          {category.count > 0 && (
            <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
              activeCategory === category.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
            }`}>
              {category.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;