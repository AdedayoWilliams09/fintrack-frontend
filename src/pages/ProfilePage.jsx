// FILE: frontend/src/pages/ProfilePage.jsx
// COMPLETE FIXED VERSION - Avatar saves to localStorage

import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  FiUser, 
  FiMail, 
  FiCamera, 
  FiTrash2, 
  FiSave,
  FiCalendar,
  FiDollarSign,
  FiGlobe
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import FormSelect from '../components/common/FormSelect';
import { useAuth } from '../hooks/useAuth';
import { updateProfile, selectIsDemoMode } from '../store/authSlice';

const profileSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  email: z.string()
    .email('Please enter a valid email address'),
  currency: z.string()
    .min(1, 'Please select a currency'),
  timezone: z.string()
    .min(1, 'Please select a timezone'),
});

const currencyOptions = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'NGN', label: 'NGN (₦)' },
  { value: 'KES', label: 'KES (KSh)' },
  { value: 'ZAR', label: 'ZAR (R)' },
  { value: 'CAD', label: 'CAD (CA$)' },
  { value: 'AUD', label: 'AUD (AU$)' },
  { value: 'JPY', label: 'JPY (¥)' },
  { value: 'INR', label: 'INR (₹)' },
];

const timezoneOptions = [
  { value: 'UTC-12:00', label: 'UTC-12:00' },
  { value: 'UTC-11:00', label: 'UTC-11:00' },
  { value: 'UTC-10:00', label: 'UTC-10:00' },
  { value: 'UTC-09:00', label: 'UTC-09:00' },
  { value: 'UTC-08:00', label: 'UTC-08:00 (Pacific Time)' },
  { value: 'UTC-07:00', label: 'UTC-07:00 (Mountain Time)' },
  { value: 'UTC-06:00', label: 'UTC-06:00 (Central Time)' },
  { value: 'UTC-05:00', label: 'UTC-05:00 (Eastern Time)' },
  { value: 'UTC-04:00', label: 'UTC-04:00' },
  { value: 'UTC-03:00', label: 'UTC-03:00' },
  { value: 'UTC-02:00', label: 'UTC-02:00' },
  { value: 'UTC-01:00', label: 'UTC-01:00' },
  { value: 'UTC+00:00', label: 'UTC+00:00 (GMT)' },
  { value: 'UTC+01:00', label: 'UTC+01:00 (CET)' },
  { value: 'UTC+02:00', label: 'UTC+02:00 (EET)' },
  { value: 'UTC+03:00', label: 'UTC+03:00' },
  { value: 'UTC+03:30', label: 'UTC+03:30' },
  { value: 'UTC+04:00', label: 'UTC+04:00' },
  { value: 'UTC+04:30', label: 'UTC+04:30' },
  { value: 'UTC+05:00', label: 'UTC+05:00' },
  { value: 'UTC+05:30', label: 'UTC+05:30 (India)' },
  { value: 'UTC+05:45', label: 'UTC+05:45' },
  { value: 'UTC+06:00', label: 'UTC+06:00' },
  { value: 'UTC+06:30', label: 'UTC+06:30' },
  { value: 'UTC+07:00', label: 'UTC+07:00' },
  { value: 'UTC+08:00', label: 'UTC+08:00 (SGT)' },
  { value: 'UTC+08:45', label: 'UTC+08:45' },
  { value: 'UTC+09:00', label: 'UTC+09:00 (JST)' },
  { value: 'UTC+09:30', label: 'UTC+09:30' },
  { value: 'UTC+10:00', label: 'UTC+10:00 (AEST)' },
  { value: 'UTC+10:30', label: 'UTC+10:30' },
  { value: 'UTC+11:00', label: 'UTC+11:00' },
  { value: 'UTC+12:00', label: 'UTC+12:00' },
  { value: 'UTC+13:00', label: 'UTC+13:00' },
  { value: 'UTC+14:00', label: 'UTC+14:00' },
];

/**
 * 🏠 Profile Page
 */
const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, error, isAuthenticated } = useAuth();
  const isDemoMode = useSelector(selectIsDemoMode);
  const fileInputRef = useRef(null);
  
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [updateError, setUpdateError] = useState('');

  // Get currency from onboarding
  const [defaultCurrency, setDefaultCurrency] = useState('USD');

  // ✅ Load avatar from localStorage on mount
  useEffect(() => {
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
      setAvatarPreview(savedAvatar);
    }
    
    const onboarding = localStorage.getItem('onboardingData');
    if (onboarding) {
      try {
        const data = JSON.parse(onboarding);
        setDefaultCurrency(data.profile?.currency || 'USD');
      } catch (e) {
        setDefaultCurrency('USD');
      }
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      currency: user?.currency || defaultCurrency || 'USD',
      timezone: user?.timezone || 'UTC+00:00',
    },
  });

  // Reset form when user data changes
  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        email: user.email || '',
        currency: user.currency || defaultCurrency || 'USD',
        timezone: user.timezone || 'UTC+00:00',
      });
    }
  }, [user, defaultCurrency, reset]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  // ✅ FIXED: Save avatar to localStorage
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setAvatarPreview(imageData);
        // ✅ Save avatar to localStorage
        localStorage.setItem('userAvatar', imageData);
        
        // Also update user in localStorage
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        userData.avatar = imageData;
        localStorage.setItem('user', JSON.stringify(userData));
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ FIXED: Remove avatar from localStorage
  const handleRemoveAvatar = () => {
    setAvatar(null);
    setAvatarPreview(null);
    localStorage.removeItem('userAvatar');
    
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    delete userData.avatar;
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onSubmit = async (data) => {
    setIsUpdating(true);
    setSuccessMessage('');
    setUpdateError('');

    try {
      const updatedUser = {
        ...user,
        name: data.name,
        email: data.email,
        currency: data.currency,
        timezone: data.timezone,
      };
      
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Also update onboarding data
      const onboardingData = localStorage.getItem('onboardingData');
      if (onboardingData) {
        try {
          const data = JSON.parse(onboardingData);
          data.profile.currency = data.currency;
          data.profile.displayName = data.name;
          localStorage.setItem('onboardingData', JSON.stringify(data));
        } catch (e) {
          // ignore
        }
      }
      
      dispatch(updateProfile({
        name: data.name,
        email: data.email,
        currency: data.currency,
        timezone: data.timezone,
      }));
      
      setSuccessMessage('Profile updated successfully!');
      
      reset({
        name: data.name,
        email: data.email,
        currency: data.currency,
        timezone: data.timezone,
      });
      
    } catch (err) {
      setUpdateError(err || 'Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  // Get initials for avatar
  const getInitials = () => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!isAuthenticated) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">Please log in to view your profile.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Profile - FinTrack</title>
        <meta name="description" content="Manage your FinTrack profile" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              Profile
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your personal information
            </p>
          </div>

          {/* Avatar Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Avatar */}
              <div className="relative group">
                <div 
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={handleAvatarClick}
                >
                  {avatarPreview ? (
                    <img 
                      src={avatarPreview} 
                      alt="Avatar preview" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    getInitials()
                  )}
                </div>
                <button
                  onClick={handleAvatarClick}
                  className="absolute bottom-0 right-0 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-colors"
                  aria-label="Upload avatar"
                >
                  <FiCamera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>

              {/* Avatar Actions */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Profile Photo
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Click the camera icon to upload a photo
                </p>
                <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAvatarClick}
                  >
                    <FiCamera className="w-4 h-4 mr-1" />
                    Upload
                  </Button>
                  {avatarPreview && (
                    <Button 
                      variant="danger" 
                      size="sm"
                      onClick={handleRemoveAvatar}
                    >
                      <FiTrash2 className="w-4 h-4 mr-1" />
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Personal Information
            </h2>

            {successMessage && (
              <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">
                  ✅ {successMessage}
                </p>
              </div>
            )}

            {updateError && (
              <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">{updateError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <FormInput
                label="Full Name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                register={register}
                error={errors.name?.message}
                touched={touchedFields.name}
                required
                icon={<FiUser className="w-5 h-5" />}
              />

              <FormInput
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email"
                register={register}
                error={errors.email?.message}
                touched={touchedFields.email}
                required
                icon={<FiMail className="w-5 h-5" />}
                disabled={!isDemoMode}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormSelect
                  label="Currency"
                  name="currency"
                  options={currencyOptions}
                  register={register}
                  error={errors.currency?.message}
                  touched={touchedFields.currency}
                  required
                  icon={<FiDollarSign className="w-5 h-5" />}
                />

                <FormSelect
                  label="Time Zone"
                  name="timezone"
                  options={timezoneOptions}
                  register={register}
                  error={errors.timezone?.message}
                  touched={touchedFields.timezone}
                  required
                  icon={<FiGlobe className="w-5 h-5" />}
                />
              </div>

              {/* Member Since */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <FiCalendar className="w-4 h-4" />
                  <span>
                    Member since: {formatDate(user?.createdAt)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isUpdating}
                  disabled={isUpdating || !isDirty}
                >
                  <FiSave className="w-4 h-4 mr-1" />
                  Save Changes
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    reset({
                      name: user?.name || '',
                      email: user?.email || '',
                      currency: user?.currency || defaultCurrency || 'USD',
                      timezone: user?.timezone || 'UTC+00:00',
                    });
                  }}
                  disabled={isUpdating}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default ProfilePage;