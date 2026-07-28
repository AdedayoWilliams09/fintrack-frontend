// FILE: frontend/src/pages/HomePage.jsx



import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiTrendingUp, 
  FiPieChart, 
  FiTarget, 
  FiShield,
  FiArrowRight,
  FiUsers,
  FiDollarSign,
  FiStar,
  FiCheckCircle
} from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import FeatureCard from '../components/home/FeatureCard';
import PricingCard from '../components/home/PricingCard';
import TestimonialCard from '../components/home/TestimonialCard';
import StatCard from '../components/home/StatCard';
import heroImage from '../assets/images/hero-dashboard.jpg';

/**
 *  Data
 */
const features = [
  {
    icon: <FiTrendingUp className="w-6 h-6" />,
    title: 'Smart Tracking',
    description: 'Automatically categorize and track every transaction with intelligent algorithms that learn your spending patterns.',
  },
  {
    icon: <FiPieChart className="w-6 h-6" />,
    title: 'Visual Reports',
    description: 'Gain insights with interactive charts and reports that show exactly where your money is going each month.',
  },
  {
    icon: <FiTarget className="w-6 h-6" />,
    title: 'Budget Planning',
    description: 'Set monthly budgets and get alerts when you\'re overspending to stay on track with your financial goals.',
  },
  {
    icon: <FiShield className="w-6 h-6" />,
    title: 'Secure & Private',
    description: 'Your data is encrypted and protected with bank-grade security. We never share your financial information.',
  },
];

const stats = [
  { number: 10000, label: 'Users Trust FinTrack', suffix: '+' },
  { number: 50000000, label: 'Transactions Tracked', suffix: '+' },
  { number: 4.9, label: 'Average Rating', suffix: '/5' },
  { number: 98, label: 'Satisfaction Rate', suffix: '%' },
];

const steps = [
  {
    number: 1,
    title: 'Create Account',
    description: 'Sign up in minutes with just your email and password.',
    icon: <FiUsers className="w-6 h-6" />,
  },
  {
    number: 2,
    title: 'Add Transactions',
    description: 'Log your income and expenses with a few clicks.',
    icon: <FiDollarSign className="w-6 h-6" />,
  },
  {
    number: 3,
    title: 'Track & Analyze',
    description: 'View reports and gain insights into your spending habits.',
    icon: <FiPieChart className="w-6 h-6" />,
  },
  {
    number: 4,
    title: 'Achieve Goals',
    description: 'Reach financial milestones with data-driven decisions.',
    icon: <FiTarget className="w-6 h-6" />,
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Freelance Designer',
    quote: 'FinTrack has completely changed how I manage my freelance income. The visual reports make it so easy to plan for taxes!',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=6366f1&color=fff&size=40',
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    quote: 'Finally, a finance app that actually works! The budget alerts have helped me save over $500 per month.',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=14b8a6&color=fff&size=40',
  },
  {
    name: 'Emily Davis',
    role: 'College Student',
    quote: 'As a student, tracking my expenses is crucial. FinTrack helps me stay on budget and avoid overspending.',
    rating: 4,
    avatar: 'https://ui-avatars.com/api/?name=Emily+Davis&background=f59e0b&color=fff&size=40',
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '0',
    period: '/month',
    features: [
      '50 transactions/month',
      'Basic reports',
      '3 budget categories',
      'Email support',
    ],
    ctaText: 'Get Started',
    ctaLink: '/register',
  },
  {
    name: 'Pro',
    price: '9.99',
    period: '/month',
    features: [
      'Unlimited transactions',
      'Advanced reports',
      'Unlimited budget categories',
      'Priority support',
      'Export to CSV',
      'Custom categories',
    ],
    ctaText: 'Start Free Trial',
    ctaLink: '/register',
    popular: true,
  },
  {
    name: 'Business',
    price: '29.99',
    period: '/month',
    features: [
      'Everything in Pro',
      'Team features',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
      'Advanced security',
    ],
    ctaText: 'Contact Sales',
    ctaLink: '/contact',
  },
];

/**
 *  HomePage Component
 * 
 *  Child Explanation:
 * "The HomePage is like a welcome mat. It's the first thing people see.
 * It shows what FinTrack does, why it's great, and gives buttons to get started."
 * 
 *  Technical Explanation:
 * "The main landing page that converts visitors to users. Includes hero,
 * features, stats, how it works, testimonials, pricing, and CTA."
 */
const HomePage = () => {
  return (
    <>
      {/*  SEO Meta Tags */}
      <Helmet>
        <title>FinTrack - Personal Finance Management & Budget Tracking</title>
        <meta 
          name="description" 
          content="Track expenses, set budgets, and achieve your financial goals with FinTrack. Join thousands of users taking control of their finances." 
        />
        <meta property="og:title" content="FinTrack - Personal Finance Management" />
        <meta property="og:description" content="Take control of your finances with our intuitive personal finance management tool." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ HERO SECTION ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
                  Take Control of Your Finances with{' '}
                  <span className="text-blue-600 dark:text-blue-400">FinTrack</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
                  Track expenses, set budgets, and achieve your financial goals with our 
                  intuitive personal finance management tool.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/register">
                    <Button variant="primary" size="lg">
                      Get Started Free
                      <FiArrowRight className="ml-2 inline-block" />
                    </Button>
                  </Link>
                  <Link to="/features">
                    <Button variant="outline" size="lg">
                      Learn More
                    </Button>
                  </Link>
                </div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                   No credit card required • Free forever plan available
                </p>
              </motion.div>

              {/* Right - Hero Image */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={heroImage}
                    alt="FinTrack Dashboard Preview"
                    className="w-full h-auto rounded-2xl"
                    loading="lazy"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500 rounded-full opacity-20 blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-500 rounded-full opacity-20 blur-2xl"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ FEATURES SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Everything You Need to Manage Your Finances
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Powerful features designed to help you track, analyze, and improve your financial health.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ STATS SECTION ============ */}
        <section className="py-16 bg-blue-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  number={stat.number}
                  label={stat.label}
                  suffix={stat.suffix}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ HOW IT WORKS SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                How FinTrack Works
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Get started in minutes and take control of your finances today.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
                      {step.icon}
                    </div>
                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 opacity-20 absolute -top-2 right-1/2 transform translate-x-1/2">
                      {step.number}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[calc(100%+3px)] w-full h-0.5 bg-blue-200 dark:bg-blue-900/50"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ TESTIMONIALS SECTION ============ */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                What Our Users Say
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Join thousands of satisfied users who have transformed their financial lives.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  name={testimonial.name}
                  role={testimonial.role}
                  quote={testimonial.quote}
                  rating={testimonial.rating}
                  avatar={testimonial.avatar}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ PRICING SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Choose the plan that works best for you. All plans include a free trial.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {pricingPlans.map((plan, index) => (
                <PricingCard
                  key={index}
                  name={plan.name}
                  price={plan.price}
                  period={plan.period}
                  features={plan.features}
                  ctaText={plan.ctaText}
                  ctaLink={plan.ctaLink}
                  popular={plan.popular}
                  delay={index * 0.1}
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
                Ready to Take Control of Your Finances?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of users already improving their financial health with FinTrack.
              </p>
              <Link to="/register">
                <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Your Free Trial
                  <FiArrowRight className="ml-2 inline-block" />
                </Button>
              </Link>
              <p className="mt-4 text-blue-200 text-sm">
                No credit card required • Free forever plan available
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default HomePage;