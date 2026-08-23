// FILE: frontend/src/pages/ProfilePage.jsx
// COMPLETE FIXED - Currency persistence, user-specific avatar, and proper updates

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
  FiGlobe,
  FiInfo
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import FormSelect from '../components/common/FormSelect';
import { 
  selectUser, 
  updateProfile, 
  clearError, 
  setUser,
  updateUserCurrency // ✅ Added this import
} from '../store/authSlice';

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
  { value: 'Africa/Lagos', label: 'Africa/Lagos (UTC+01:00) - Nigeria' },
  { value: 'Africa/Cairo', label: 'Africa/Cairo (UTC+02:00) - Egypt' },
  { value: 'Africa/Johannesburg', label: 'Africa/Johannesburg (UTC+02:00) - South Africa' },
  { value: 'Africa/Nairobi', label: 'Africa/Nairobi (UTC+03:00) - Kenya' },
  { value: 'Africa/Casablanca', label: 'Africa/Casablanca (UTC+01:00) - Morocco' },
  { value: 'Africa/Accra', label: 'Africa/Accra (UTC+00:00) - Ghana' },
  { value: 'Africa/Douala', label: 'Africa/Douala (UTC+01:00) - Cameroon' },
  { value: 'America/New_York', label: 'America/New_York (UTC-05:00) - Eastern Time' },
  { value: 'America/Chicago', label: 'America/Chicago (UTC-06:00) - Central Time' },
  { value: 'America/Denver', label: 'America/Denver (UTC-07:00) - Mountain Time' },
  { value: 'America/Los_Angeles', label: 'America/Los_Angeles (UTC-08:00) - Pacific Time' },
  { value: 'America/Toronto', label: 'America/Toronto (UTC-05:00) - Canada' },
  { value: 'America/Mexico_City', label: 'America/Mexico_City (UTC-06:00) - Mexico' },
  { value: 'America/Vancouver', label: 'America/Vancouver (UTC-08:00) - Canada' },
  { value: 'Europe/London', label: 'Europe/London (UTC+00:00) - United Kingdom' },
  { value: 'Europe/Paris', label: 'Europe/Paris (UTC+01:00) - France' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin (UTC+01:00) - Germany' },
  { value: 'Europe/Madrid', label: 'Europe/Madrid (UTC+01:00) - Spain' },
  { value: 'Europe/Rome', label: 'Europe/Rome (UTC+01:00) - Italy' },
  { value: 'Europe/Amsterdam', label: 'Europe/Amsterdam (UTC+01:00) - Netherlands' },
  { value: 'Europe/Moscow', label: 'Europe/Moscow (UTC+03:00) - Russia' },
  { value: 'Europe/Istanbul', label: 'Europe/Istanbul (UTC+03:00) - Turkey' },
  { value: 'Europe/Dublin', label: 'Europe/Dublin (UTC+00:00) - Ireland' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (UTC+04:00) - UAE' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (UTC+05:30) - India' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (UTC+08:00) - Singapore' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (UTC+09:00) - Japan' },
  { value: 'Asia/Shanghai', label: 'Asia/Shanghai (UTC+08:00) - China' },
  { value: 'Asia/Hong_Kong', label: 'Asia/Hong_Kong (UTC+08:00) - Hong Kong' },
  { value: 'Asia/Bangkok', label: 'Asia/Bangkok (UTC+07:00) - Thailand' },
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta (UTC+07:00) - Indonesia' },
  { value: 'Asia/Kuala_Lumpur', label: 'Asia/Kuala_Lumpur (UTC+08:00) - Malaysia' },
  { value: 'Asia/Manila', label: 'Asia/Manila (UTC+08:00) - Philippines' },
  { value: 'Asia/Seoul', label: 'Asia/Seoul (UTC+09:00) - South Korea' },
  { value: 'Asia/Taipei', label: 'Asia/Taipei (UTC+08:00) - Taiwan' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (UTC+10:00) - Australia' },
  { value: 'Australia/Melbourne', label: 'Australia/Melbourne (UTC+10:00) - Australia' },
  { value: 'Australia/Brisbane', label: 'Australia/Brisbane (UTC+10:00) - Australia' },
  { value: 'Australia/Perth', label: 'Australia/Perth (UTC+08:00) - Australia' },
  { value: 'Pacific/Auckland', label: 'Pacific/Auckland (UTC+12:00) - New Zealand' },
  { value: 'Pacific/Fiji', label: 'Pacific/Fiji (UTC+12:00) - Fiji' },
  { value: 'America/Sao_Paulo', label: 'America/Sao_Paulo (UTC-03:00) - Brazil' },
  { value: 'America/Buenos_Aires', label: 'America/Buenos_Aires (UTC-03:00) - Argentina' },
  { value: 'America/Bogota', label: 'America/Bogota (UTC-05:00) - Colombia' },
  { value: 'America/Santiago', label: 'America/Santiago (UTC-04:00) - Chile' },
  { value: 'America/Lima', label: 'America/Lima (UTC-05:00) - Peru' },
  { value: 'UTC-12:00', label: 'UTC-12:00' },
  { value: 'UTC-11:00', label: 'UTC-11:00' },
  { value: 'UTC-10:00', label: 'UTC-10:00' },
  { value: 'UTC-09:00', label: 'UTC-09:00' },
  { value: 'UTC-08:00', label: 'UTC-08:00' },
  { value: 'UTC-07:00', label: 'UTC-07:00' },
  { value: 'UTC-06:00', label: 'UTC-06:00' },
  { value: 'UTC-05:00', label: 'UTC-05:00' },
  { value: 'UTC-04:00', label: 'UTC-04:00' },
  { value: 'UTC-03:00', label: 'UTC-03:00' },
  { value: 'UTC-02:00', label: 'UTC-02:00' },
  { value: 'UTC-01:00', label: 'UTC-01:00' },
  { value: 'UTC+00:00', label: 'UTC+00:00' },
  { value: 'UTC+01:00', label: 'UTC+01:00' },
  { value: 'UTC+02:00', label: 'UTC+02:00' },
  { value: 'UTC+03:00', label: 'UTC+03:00' },
  { value: 'UTC+03:30', label: 'UTC+03:30' },
  { value: 'UTC+04:00', label: 'UTC+04:00' },
  { value: 'UTC+04:30', label: 'UTC+04:30' },
  { value: 'UTC+05:00', label: 'UTC+05:00' },
  { value: 'UTC+05:30', label: 'UTC+05:30' },
  { value: 'UTC+05:45', label: 'UTC+05:45' },
  { value: 'UTC+06:00', label: 'UTC+06:00' },
  { value: 'UTC+06:30', label: 'UTC+06:30' },
  { value: 'UTC+07:00', label: 'UTC+07:00' },
  { value: 'UTC+08:00', label: 'UTC+08:00' },
  { value: 'UTC+08:45', label: 'UTC+08:45' },
  { value: 'UTC+09:00', label: 'UTC+09:00' },
  { value: 'UTC+09:30', label: 'UTC+09:30' },
  { value: 'UTC+10:00', label: 'UTC+10:00' },
  { value: 'UTC+10:30', label: 'UTC+10:30' },
  { value: 'UTC+11:00', label: 'UTC+11:00' },
  { value: 'UTC+12:00', label: 'UTC+12:00' },
  { value: 'UTC+13:00', label: 'UTC+13:00' },
  { value: 'UTC+14:00', label: 'UTC+14:00' },
];

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const user = useSelector(selectUser);
  const { error } = useSelector((state) => state.auth);
  
  const fileInputRef = useRef(null);
  
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [updateError, setUpdateError] = useState('');
  const [isAvatarChanged, setIsAvatarChanged] = useState(false);
  const [defaultCurrency, setDefaultCurrency] = useState('USD');

  // ✅ Get user-specific avatar key
  const getAvatarStorageKey = () => {
    const userId = user?.id || user?._id || 'anonymous';
    return `userAvatar_${userId}`;
  };

  // ✅ Load user-specific avatar
  useEffect(() => {
    if (user) {
      const avatarKey = getAvatarStorageKey();
      const savedAvatar = localStorage.getItem(avatarKey);
      if (savedAvatar) {
        setAvatarPreview(savedAvatar);
      }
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
  }, [user]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    values: {
      name: user?.name || '',
      email: user?.email || '',
      currency: user?.currency || defaultCurrency || 'USD',
      timezone: user?.timezone || 'Africa/Lagos',
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        email: user.email || '',
        currency: user.currency || defaultCurrency || 'USD',
        timezone: user.timezone || 'Africa/Lagos',
      });
    }
  }, [user, defaultCurrency, reset]);

  useEffect(() => {
    if (error) {
      setUpdateError(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  // ✅ Save avatar with user-specific key
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && user) {
      setAvatar(file);
      setIsAvatarChanged(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setAvatarPreview(imageData);
        
        // ✅ Save with user-specific key
        const avatarKey = getAvatarStorageKey();
        localStorage.setItem(avatarKey, imageData);
        
        // Also update user object with avatar
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        userData.avatar = imageData;
        localStorage.setItem('user', JSON.stringify(userData));
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ Remove user-specific avatar
  const handleRemoveAvatar = () => {
    setAvatar(null);
    setAvatarPreview(null);
    setIsAvatarChanged(true);
    
    // ✅ Remove user-specific avatar
    const avatarKey = getAvatarStorageKey();
    localStorage.removeItem(avatarKey);
    
    // Remove from user object
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    delete userData.avatar;
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ✅ FIXED: onSubmit now properly updates currency and preserves it
  const onSubmit = async (data) => {
    setIsUpdating(true);
    setSuccessMessage('');
    setUpdateError('');

    try {
      const result = await dispatch(updateProfile({
        name: data.name,
        currency: data.currency,
        timezone: data.timezone,
      })).unwrap();

      if (result.user) {
        toast.success('Profile updated successfully!');
        setSuccessMessage('Profile updated successfully!');
        setIsAvatarChanged(false);

        // ✅ CRITICAL: Use updateUserCurrency to immediately update currency in Redux
        dispatch(updateUserCurrency({ currency: data.currency }));

        // Update localStorage
        localStorage.setItem('user', JSON.stringify(result.user));
        
        // Update onboarding data currency
        const userId = result.user.id || result.user._id;
        if (userId) {
          const storageKey = `onboardingData_${userId}`;
          const onboardingData = localStorage.getItem(storageKey);
          if (onboardingData) {
            try {
              const parsed = JSON.parse(onboardingData);
              if (parsed.profile) {
                parsed.profile.currency = data.currency;
                localStorage.setItem(storageKey, JSON.stringify(parsed));
              }
            } catch (e) {
              console.error('Error updating onboarding currency:', e);
            }
          }
        }

        // Update Redux state
        dispatch(setUser({
          user: result.user,
          token: localStorage.getItem('accessToken')
        }));

        reset({
          name: data.name,
          email: data.email,
          currency: data.currency,
          timezone: data.timezone,
        });
      }
    } catch (err) {
      const errorMsg = err || 'Failed to update profile';
      setUpdateError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsUpdating(false);
    }
  };

  const getInitials = () => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!user) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-500 dark:text-gray-400">Loading profile...</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const getButtonText = () => {
    if (isUpdating) return 'Saving...';
    if (isAvatarChanged && !isDirty) return 'Save Avatar';
    if (isAvatarChanged || isDirty) return 'Save Changes';
    return 'Save Changes';
  };

  return (
    <>
      <Helmet>
        <title>Profile - FinTrack</title>
        <meta name="description" content="Manage your FinTrack profile" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="max-w-3xl mx-auto">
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
                label="Display Name"
                name="name"
                type="text"
                placeholder="Enter your display name"
                register={register}
                error={errors.name?.message}
                touched={touchedFields.name}
                required
                icon={<FiUser className="w-5 h-5" />}
              />

              {/* Email (Read-only) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-600">
                  <FiMail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-400">
                    {user?.email || 'No email'}
                  </span>
                  <span className="ml-auto text-xs text-gray-400">(Cannot be changed)</span>
                </div>
              </div>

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
                  helperText={
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <FiInfo className="w-3 h-3" />
                      Used for transaction dates and reports
                    </span>
                  }
                />
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <FiCalendar className="w-4 h-4" />
                  <span>
                    Member since: {formatDate(user?.createdAt)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isUpdating}
                  disabled={isUpdating || (!isDirty && !isAvatarChanged)}
                >
                  <FiSave className="w-4 h-4 mr-1" />
                  {getButtonText()}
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
                      timezone: user?.timezone || 'Africa/Lagos',
                    });
                    setIsAvatarChanged(false);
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