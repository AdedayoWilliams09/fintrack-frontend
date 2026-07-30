// FILE: frontend/src/pages/ContactPage.jsx

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FiArrowRight } from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import FormTextarea from '../components/common/FormTextarea';
import FormSelect from '../components/common/FormSelect';
import ContactInfoCard from '../components/contact/ContactInfoCard';
import TrustBadges from '../components/contact/TrustBadges';
import SuccessMessage from '../components/contact/SuccessMessage';
import FAQItem from '../components/pricing/FAQItem';

// Import Auth Context (will be implemented later)
// import { useAuth } from '../hooks/useAuth';

/**
 *  Form Validation Schema
 */
const contactSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  email: z.string()
    .email('Please enter a valid email address')
    .min(1, 'Email is required'),
  subject: z.string()
    .min(3, 'Subject must be at least 3 characters')
    .max(200, 'Subject cannot exceed 200 characters'),
  category: z.string()
    .min(1, 'Please select a category'),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message cannot exceed 5000 characters'),
  priority: z.string().optional(),
  consent: z.boolean()
    .refine(val => val === true, 'You must agree to the Privacy Policy'),
});

/**
 *  Category Options
 */
const categoryOptions = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'technical', label: 'Technical Support' },
  { value: 'billing', label: 'Billing Question' },
  { value: 'feature', label: 'Feature Request' },
  { value: 'bug', label: 'Bug Report' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'other', label: 'Other' },
];

const priorityOptions = [
  { value: 'low', label: 'Low - General question' },
  { value: 'medium', label: 'Medium - Needs attention' },
  { value: 'high', label: 'High - Urgent issue' },
  { value: 'urgent', label: 'Urgent - Critical problem' },
];

/**
 *  FAQ Data
 */
const faqs = [
  {
    question: 'How do I reset my password?',
    answer: 'You can reset your password by clicking the "Forgot Password" link on the login page. Enter your email address and we\'ll send you a password reset link. This link will expire in 1 hour for security reasons.',
  },
  {
    question: 'How do I export my transactions?',
    answer: 'Navigate to the Reports page from the sidebar. Select your desired date range and click the "Export CSV" button. Your transactions will be downloaded as a CSV file for use in spreadsheet software like Excel or Google Sheets.',
  },
  {
    question: 'How do I set up a budget?',
    answer: 'Go to the Budget page from the sidebar. Click "Add Budget", select a category, enter your budget amount, and choose the period (monthly, weekly, or yearly). You\'ll see your budget progress tracked automatically as you add expenses.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes, all data is encrypted both in transit (using SSL/TLS) and at rest. We use bank-grade security measures, including 256-bit encryption, secure JWT authentication, and regular security audits. Your privacy is our top priority.',
  },
];

/**
 *  ContactPage Component
 */
const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [referenceNumber, setReferenceNumber] = useState(null);
  
  // Mock auth - will be replaced with real auth context
  const user = null; // useAuth() when implemented

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      category: 'general',
      priority: 'medium',
      consent: false,
    },
  });

  // Auto-fill from auth if user is logged in
  useEffect(() => {
    if (user) {
      setValue('name', user.name || '');
      setValue('email', user.email || '');
    }
  }, [user, setValue]);

  const messageValue = watch('message') || '';

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate mock reference number
      const ref = `CONT-${Date.now().toString().slice(-8)}`;
      setReferenceNumber(ref);
      setIsSuccess(true);
      reset();
    } catch (error) {
      setServerError(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setReferenceNumber(null);
    setServerError(null);
  };

  return (
    <>
      {/* 📝 SEO Meta Tags */}
      <Helmet>
        <title>Contact FinTrack - Get Support & Ask Questions | Personal Finance Help</title>
        <meta 
          name="description" 
          content="Contact FinTrack support for help with your personal finance management. Get answers to your questions, report issues, or share feedback. We respond within 24 hours." 
        />
        <meta property="og:title" content="Contact FinTrack Support" />
        <meta property="og:description" content="Get in touch with FinTrack for support, questions, or feedback about our personal finance management platform." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ CONTACT HERO ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                Contact Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
                Get in Touch with <span className="text-blue-600 dark:text-blue-400">FinTrack</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
                We're here to help! Whether you have a question, need support, or want to share feedback, 
                our team is ready to assist you.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
                  <span className="text-blue-600 dark:text-blue-400">⭐</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Average response time: 4 hours
                  </span>
                </div>
                <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full">
                  <span className="text-green-600 dark:text-green-400">✅</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    We respond within 24 hours
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============ CONTENT SECTION ============ */}
        <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left: Contact Form (2/3 width on desktop) */}
              <div className="lg:col-span-2">
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 md:p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                  {isSuccess ? (
                    <SuccessMessage 
                      referenceNumber={referenceNumber} 
                      onReset={handleReset} 
                    />
                  ) : (
                    <>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Send Us a Message
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        Fill out the form below and we'll get back to you as soon as possible.
                      </p>

                      {serverError && (
                        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                          <p className="text-red-600 dark:text-red-400 text-sm">{serverError}</p>
                        </div>
                      )}

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Name */}
                        <FormInput
                          label="Full Name"
                          name="name"
                          placeholder="Enter your full name"
                          helperText="We'll use this to address you personally"
                          required
                          register={register}
                          error={errors.name?.message}
                          touched={touchedFields.name}
                        />

                        {/* Email */}
                        <FormInput
                          label="Email Address"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          helperText="We'll send confirmation and replies to this email"
                          required
                          register={register}
                          error={errors.email?.message}
                          touched={touchedFields.email}
                        />

                        {/* Subject */}
                        <FormInput
                          label="Subject"
                          name="subject"
                          placeholder="What is this regarding?"
                          helperText="Choose a topic or type your own"
                          required
                          register={register}
                          error={errors.subject?.message}
                          touched={touchedFields.subject}
                        />

                        {/* Category */}
                        <FormSelect
                          label="Category"
                          name="category"
                          options={categoryOptions}
                          required
                          register={register}
                          error={errors.category?.message}
                          touched={touchedFields.category}
                        />

                        {/* Message */}
                        <FormTextarea
                          label="Message"
                          name="message"
                          placeholder="Please describe your issue or question in detail..."
                          helperText="The more detail you provide, the better we can help you"
                          maxLength={5000}
                          rows={6}
                          required
                          register={register}
                          error={errors.message?.message}
                          touched={touchedFields.message}
                          value={messageValue}
                        />

                        {/* Priority */}
                        <FormSelect
                          label="Priority Level"
                          name="priority"
                          options={priorityOptions}
                          helperText="Urgent issues will be prioritized"
                          register={register}
                        />

                        {/* Consent */}
                        <div className="flex items-start">
                          <div className="flex items-center h-5">
                            <input
                              id="consent"
                              type="checkbox"
                              {...register('consent')}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                          </div>
                          <div className="ml-3">
                            <label htmlFor="consent" className="text-sm text-gray-700 dark:text-gray-300">
                              I agree to the{' '}
                              <Link to="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
                                Privacy Policy
                              </Link>
                              {' '}and consent to FinTrack using my information to respond to my inquiry.
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            {errors.consent && (
                              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                {errors.consent.message}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Submit Button */}
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          fullWidth
                          loading={isSubmitting}
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                      </form>
                    </>
                  )}
                </div>
              </div>

              {/* Right: Contact Info (1/3 width on desktop) */}
              <div className="lg:col-span-1">
                <ContactInfoCard delay={0.2} />
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-12">
              <TrustBadges delay={0.4} />
            </div>
          </div>
        </section>

        {/* ============ FAQ SECTION ============ */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Find answers to common questions before contacting us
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

            <div className="text-center mt-6">
              <Link to="/faq" className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center">
                View All FAQs
                <FiArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ============ CTA SECTION ============ */}
        <section className="py-16 bg-blue-600 dark:bg-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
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

export default ContactPage;