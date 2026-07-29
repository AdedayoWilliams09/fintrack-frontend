// FILE: frontend/src/pages/PricingPage.jsx


import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import Layout from "../components/layout/Layout";
import Button from "../components/common/Button";
import PricingToggle from "../components/pricing/PricingToggle";
import FAQItem from "../components/pricing/FAQItem";

/**
 *  Pricing Data
 */
const pricingPlans = {
  monthly: [
    {
      id: "free",
      name: "Free",
      price: "0",
      period: "/month",
      description:
        "Perfect for getting started with personal finance tracking.",
      features: [
        "50 transactions/month",
        "Basic reports",
        "3 budget categories",
        "Email support",
        "Mobile responsive",
      ],
      ctaText: "Get Started",
      ctaLink: "/register",
      popular: false,
    },
    {
      id: "pro",
      name: "Pro",
      price: "9.99",
      period: "/month",
      description: "Unlock full control over your financial life.",
      features: [
        "Unlimited transactions",
        "Advanced reports & charts",
        "Unlimited budget categories",
        "Priority support",
        "CSV export",
        "Custom categories",
        "Savings goals",
        "Recurring transactions",
      ],
      ctaText: "Start Free Trial",
      ctaLink: "/register",
      popular: true,
    },
    {
      id: "business",
      name: "Business",
      price: "29.99",
      period: "/month",
      description:
        "Complete solution for teams and serious finance management.",
      features: [
        "Everything in Pro",
        "Team features",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced security",
        "Priority support 24/7",
        "Custom reports",
      ],
      ctaText: "Contact Sales",
      ctaLink: "/contact",
      popular: false,
    },
  ],
  yearly: [
    {
      id: "free",
      name: "Free",
      price: "0",
      period: "/year",
      description:
        "Perfect for getting started with personal finance tracking.",
      features: [
        "50 transactions/month",
        "Basic reports",
        "3 budget categories",
        "Email support",
        "Mobile responsive",
      ],
      ctaText: "Get Started",
      ctaLink: "/register",
      popular: false,
      yearlyPrice: "0",
      savings: "0%",
    },
    {
      id: "pro",
      name: "Pro",
      price: "99.99",
      period: "/year",
      description: "Unlock full control over your financial life.",
      features: [
        "Unlimited transactions",
        "Advanced reports & charts",
        "Unlimited budget categories",
        "Priority support",
        "CSV export",
        "Custom categories",
        "Savings goals",
        "Recurring transactions",
      ],
      ctaText: "Start Free Trial",
      ctaLink: "/register",
      popular: true,
      yearlyPrice: "99.99",
      savings: "Save 20%",
    },
    {
      id: "business",
      name: "Business",
      price: "299.99",
      period: "/year",
      description:
        "Complete solution for teams and serious finance management.",
      features: [
        "Everything in Pro",
        "Team features",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced security",
        "Priority support 24/7",
        "Custom reports",
      ],
      ctaText: "Contact Sales",
      ctaLink: "/contact",
      popular: false,
      yearlyPrice: "299.99",
      savings: "Save 17%",
    },
  ],
};

/**
 *  Comparison Data
 */
const comparisonFeatures = [
  {
    category: "Tracking",
    feature: "Transaction Tracking",
    Free: true,
    Pro: true,
    Business: true,
  },
  {
    category: "Tracking",
    feature: "Automatic Categorization",
    Free: true,
    Pro: true,
    Business: true,
  },
  {
    category: "Tracking",
    feature: "Custom Categories",
    Free: false,
    Pro: true,
    Business: true,
  },
  {
    category: "Limits",
    feature: "Transactions/month",
    Free: "50",
    Pro: "∞",
    Business: "∞",
  },
  {
    category: "Limits",
    feature: "Budget Categories",
    Free: "3",
    Pro: "∞",
    Business: "∞",
  },
  {
    category: "Reports",
    feature: "Basic Reports",
    Free: true,
    Pro: true,
    Business: true,
  },
  {
    category: "Reports",
    feature: "Advanced Reports & Charts",
    Free: false,
    Pro: true,
    Business: true,
  },
  {
    category: "Reports",
    feature: "Custom Reports",
    Free: false,
    Pro: false,
    Business: true,
  },
  {
    category: "Features",
    feature: "CSV Export",
    Free: false,
    Pro: true,
    Business: true,
  },
  {
    category: "Features",
    feature: "Savings Goals",
    Free: false,
    Pro: true,
    Business: true,
  },
  {
    category: "Features",
    feature: "Recurring Transactions",
    Free: false,
    Pro: true,
    Business: true,
  },
  {
    category: "Support",
    feature: "Email Support",
    Free: true,
    Pro: true,
    Business: true,
  },
  {
    category: "Support",
    feature: "Priority Support",
    Free: false,
    Pro: true,
    Business: true,
  },
  {
    category: "Support",
    feature: "Dedicated Account Manager",
    Free: false,
    Pro: false,
    Business: true,
  },
  {
    category: "Business",
    feature: "API Access",
    Free: false,
    Pro: false,
    Business: true,
  },
  {
    category: "Business",
    feature: "Team Features",
    Free: false,
    Pro: false,
    Business: true,
  },
  {
    category: "Business",
    feature: "Custom Integrations",
    Free: false,
    Pro: false,
    Business: true,
  },
];

/**
 *  FAQ Data
 */
const faqs = [
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and you'll be prorated for the remaining time of your current billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! All paid plans come with a 14-day free trial. No credit card required to start. You can cancel anytime during the trial period.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express) and PayPal. All payments are processed securely through our payment partners.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Absolutely. You can cancel your subscription at any time from your account settings. There are no cancellation fees or hidden charges.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes! We use bank-grade encryption to protect your data. All data is encrypted in transit and at rest. We never share your financial information with third parties.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 30-day money-back guarantee if you're not satisfied with our service. Simply contact our support team for a full refund.",
  },
];

/**
 *  PricingPage Component
 *
 *  Child Explanation:
 * "The Pricing Page is like a menu showing all the plans.
 * You can flip a switch to see yearly prices (which are cheaper!),
 * compare features, and find answers to common questions."
 *
 *  Technical Explanation:
 * "The main pricing page with monthly/yearly toggle, pricing cards,
 * comparison table, and FAQ section."
 */
const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(false);

  // Get current plans based on toggle
  const currentPlans = isYearly ? pricingPlans.yearly : pricingPlans.monthly;

  return (
    <>
      {/*  SEO Meta Tags */}
      <Helmet>
        <title>Pricing - FinTrack | Simple, Transparent Plans</title>
        <meta
          name="description"
          content="Choose the perfect pricing plan for your financial management needs. Free, Pro, and Business plans available with flexible monthly or yearly billing."
        />
        <meta
          property="og:title"
          content="Pricing - FinTrack | Simple, Transparent Plans"
        />
        <meta
          property="og:description"
          content="Choose the perfect pricing plan for your financial management needs. Free, Pro, and Business plans available."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ PRICING HERO ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                Pricing
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Simple,{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Transparent
                </span>{" "}
                Pricing
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Choose the plan that fits your financial management needs. All
                plans include a free trial.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ PRICING TOGGLE & CARDS ============ */}
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <PricingToggle
                isYearly={isYearly}
                onToggle={() => setIsYearly(!isYearly)}
              />
            </motion.div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {currentPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border ${
                    plan.popular
                      ? "border-blue-500 dark:border-blue-400 ring-2 ring-blue-500 dark:ring-blue-400"
                      : "border-gray-200 dark:border-gray-700"
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}

                  {/* Plan Name */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-2">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="text-center mb-4">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      ${plan.price}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {plan.period}
                    </span>
                    {isYearly && plan.savings && (
                      <div className="mt-1 text-sm font-medium text-green-600 dark:text-green-400">
                        {plan.savings}
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-6">
                    {plan.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <FiCheck className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0 mr-3" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link to={plan.ctaLink}>
                    <Button
                      variant={plan.popular ? "primary" : "outline"}
                      fullWidth
                    >
                      {plan.ctaText}
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Note */}
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>
        </section>

        {/* ============ COMPARISON TABLE ============ */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Compare All Features
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                See exactly what you get with each plan.
              </p>
            </motion.div>

            {/* Custom Comparison Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-white dark:bg-gray-800">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      Feature
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      Free
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-gray-200 dark:border-gray-700">
                      Pro
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      Business
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.02 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                        <div>
                          <span className="font-medium">{row.feature}</span>
                          <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">
                            {row.category}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center border border-gray-200 dark:border-gray-700">
                        {row.Free === true ? (
                          <FiCheck className="w-5 h-5 text-green-500 mx-auto" />
                        ) : row.Free === false ? (
                          <span className="text-gray-400">—</span>
                        ) : (
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {row.Free}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center border border-gray-200 dark:border-gray-700 bg-blue-50/30 dark:bg-blue-900/5">
                        {row.Pro === true ? (
                          <FiCheck className="w-5 h-5 text-green-500 mx-auto" />
                        ) : row.Pro === false ? (
                          <span className="text-gray-400">—</span>
                        ) : (
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {row.Pro}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center border border-gray-200 dark:border-gray-700">
                        {row.Business === true ? (
                          <FiCheck className="w-5 h-5 text-green-500 mx-auto" />
                        ) : row.Business === false ? (
                          <span className="text-gray-400">—</span>
                        ) : (
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {row.Business}
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ============ FAQ SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Got questions? We've got answers.
              </p>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA SECTION ============ */}
        <section className="py-20 bg-blue-600 dark:bg-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of users already taking control of their finances
                with FinTrack.
              </p>
              <Link to="/register">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  Start Your Free Trial
                  <FiArrowRight className="ml-2 inline-block" />
                </Button>
              </Link>
              <p className="mt-4 text-blue-200 text-sm">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default PricingPage;
