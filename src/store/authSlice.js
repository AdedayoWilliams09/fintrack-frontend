// FILE: frontend/src/store/authSlice.js
// COMPLETE FIXED VERSION - WITH ADMIN SUPPORT

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/axiosConfig";

// Helper to get token from localStorage
const getToken = () => {
  const token = localStorage.getItem("accessToken");
  return token || null;
};

// Helper to get user from localStorage
const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

// ✅ Check if we're in demo mode
const isDemoMode = () => {
  return true;
};

/**
 * 🚀 Login Async Thunk (with Demo Mode + Admin Support)
 */
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    if (isDemoMode()) {
      console.log("🔐 Demo Mode: Simulating login for", credentials.email);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (
        credentials.email &&
        credentials.password &&
        credentials.password.length >= 6
      ) {
        // ✅ CHECK: Is this an admin login?
        const adminEmails = ['admin@example.com', 'admin@fintrack.com', 'admin@test.com'];
        const isAdminEmail = adminEmails.includes(credentials.email.toLowerCase());
        const adminPasswords = ['Admin123!', 'admin123', 'Admin@123'];
        const isAdminPassword = adminPasswords.includes(credentials.password);
        const isAdmin = isAdminEmail && isAdminPassword;

        // ✅ CHECK: Does this user have existing onboarding data?
        const existingOnboarding = localStorage.getItem('onboardingData');
        let onboardingCompleted = false;
        let userCurrency = 'USD';
        let userDisplayName = credentials.email.split("@")[0] || "Demo User";
        
        if (existingOnboarding) {
          try {
            const data = JSON.parse(existingOnboarding);
            if (data.completed === true) {
              onboardingCompleted = true;
              userCurrency = data.profile?.currency || 'USD';
              userDisplayName = data.profile?.displayName || userDisplayName;
            }
          } catch (e) {
            // ignore
          }
        }

        const demoUser = {
          id: isAdmin ? "admin-001" : "demo-user-" + Date.now(),
          name: isAdmin ? "Administrator" : userDisplayName,
          email: credentials.email,
          role: isAdmin ? "admin" : "user", // ⭐ Sets admin role!
          plan: isAdmin ? "business" : "free",
          currency: userCurrency,
          onboardingCompleted: isAdmin ? true : onboardingCompleted,
          isVerified: true,
          createdAt: new Date().toISOString(),
        };
        
        const demoToken = isAdmin 
          ? "admin-demo-jwt-token-" + Date.now()
          : "demo-jwt-token-" + Date.now();

        localStorage.setItem("accessToken", demoToken);
        localStorage.setItem("user", JSON.stringify(demoUser));

        console.log(`✅ Demo login successful! Role: ${demoUser.role}`);
        return { token: demoToken, user: demoUser };
      } else {
        return rejectWithValue(
          "Invalid credentials. Please check your email and password.",
        );
      }
    }

    // 🔒 REAL MODE
    try {
      const response = await api.post("/auth/login", credentials);
      const { token, user } = response.data;

      localStorage.setItem("accessToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      return { token, user };
    } catch (error) {
      if (error.response) {
        return rejectWithValue(error.response.data.message || "Login failed");
      }
      return rejectWithValue("Network error. Please try again.");
    }
  },
);

/**
 * 🚀 Register Async Thunk (with Demo Mode)
 */
export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    if (isDemoMode()) {
      console.log("🔐 Demo Mode: Simulating registration for", userData.email);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      const existingUsers = JSON.parse(
        localStorage.getItem("demoUsers") || "[]",
      );
      if (existingUsers.some((u) => u.email === userData.email)) {
        return rejectWithValue(
          "This email is already registered. Please use a different email or login.",
        );
      }

      const newUser = {
        id: "demo-user-" + Date.now(),
        name: userData.name,
        email: userData.email,
        role: "user",
        plan: "free",
        onboardingCompleted: false,
        isVerified: false,
        createdAt: new Date().toISOString(),
      };

      existingUsers.push(newUser);
      localStorage.setItem("demoUsers", JSON.stringify(existingUsers));

      const demoToken = "demo-jwt-token-" + Date.now();

      localStorage.setItem("accessToken", demoToken);
      localStorage.setItem("user", JSON.stringify(newUser));

      return { token: demoToken, user: newUser };
    }

    // 🔒 REAL MODE
    try {
      const response = await api.post("/auth/register", userData);
      const { token, user } = response.data;

      localStorage.setItem("accessToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      return { token, user };
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data.message || "Registration failed",
        );
      }
      return rejectWithValue("Network error. Please try again.");
    }
  },
);

/**
 * 🚀 Forgot Password Async Thunk (with Demo Mode)
 */
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    if (isDemoMode()) {
      console.log("🔐 Demo Mode: Simulating password reset for", email);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const existingUsers = JSON.parse(
        localStorage.getItem("demoUsers") || "[]",
      );
      const userExists = existingUsers.some((u) => u.email === email);

      if (!userExists) {
        console.log(
          "🔐 Demo Mode: Email not found, but showing success for security",
        );
      }

      return { message: "Password reset link sent to your email" };
    }

    // 🔒 REAL MODE
    try {
      const response = await api.post("/auth/forgot-password", { email });
      return response.data;
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          "If an account exists with this email, a reset link will be sent.",
        );
      }
      return rejectWithValue("Network error. Please try again.");
    }
  },
);

/**
 * 🚀 Reset Password Async Thunk (with Demo Mode)
 */
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ token, password }, { rejectWithValue }) => {
    if (isDemoMode()) {
      console.log("🔐 Demo Mode: Simulating password reset with token:", token);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (token === "invalid-token" || token === "expired-token") {
        return rejectWithValue(
          "Invalid or expired reset link. Please request a new one.",
        );
      }

      if (!token.startsWith("demo-reset-")) {
        console.log("🔐 Demo Mode: Accepting token for demo purposes");
      }

      const existingUsers = JSON.parse(
        localStorage.getItem("demoUsers") || "[]",
      );
      let user = existingUsers.find((u) => u.email === "demo@fintrack.com");

      if (!user && existingUsers.length > 0) {
        user = existingUsers[0];
      }

      if (!user) {
        user = {
          id: "demo-user-" + Date.now(),
          name: "Demo User",
          email: "demo@fintrack.com",
          role: "user",
          plan: "free",
        };
        existingUsers.push(user);
        localStorage.setItem("demoUsers", JSON.stringify(existingUsers));
      }

      return {
        message:
          "Password reset successful! You can now login with your new password.",
        user: user,
      };
    }

    // 🔒 REAL MODE
    try {
      const response = await api.post("/auth/reset-password", {
        token,
        password,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data.message || "Password reset failed",
        );
      }
      return rejectWithValue("Network error. Please try again.");
    }
  },
);

/**
 * 🚀 Verify Email Async Thunk (with Demo Mode)
 */
export const verifyEmail = createAsyncThunk(
  "auth/verifyEmail",
  async (token, { rejectWithValue }) => {
    if (isDemoMode()) {
      console.log(
        "🔐 Demo Mode: Simulating email verification with token:",
        token,
      );

      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (token === "invalid-token" || token === "expired-token") {
        return rejectWithValue(
          "Invalid or expired verification link. Please request a new one.",
        );
      }

      const user = JSON.parse(localStorage.getItem("user") || "null");
      if (user) {
        user.isVerified = true;
        localStorage.setItem("user", JSON.stringify(user));

        const existingUsers = JSON.parse(
          localStorage.getItem("demoUsers") || "[]",
        );
        const userIndex = existingUsers.findIndex(
          (u) => u.email === user.email,
        );
        if (userIndex !== -1) {
          existingUsers[userIndex].isVerified = true;
          localStorage.setItem("demoUsers", JSON.stringify(existingUsers));
        }
      }

      return {
        message: "Email verified successfully! Your account is now active.",
        user: user || { email: "demo@fintrack.com", isVerified: true },
      };
    }

    // 🔒 REAL MODE
    try {
      const response = await api.get(`/auth/verify-email/${token}`);

      const user = JSON.parse(localStorage.getItem("user") || "null");
      if (user) {
        user.isVerified = true;
        localStorage.setItem("user", JSON.stringify(user));
      }

      return response.data;
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data.message || "Email verification failed",
        );
      }
      return rejectWithValue("Network error. Please try again.");
    }
  },
);

/**
 * 🚀 Update Profile Async Thunk (with Demo Mode)
 */
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (userData, { rejectWithValue }) => {
    if (isDemoMode()) {
      console.log("🔐 Demo Mode: Simulating profile update for", userData.email || userData.name);

      await new Promise((resolve) => setTimeout(resolve, 800));

      // Get current user from localStorage
      const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
      
      // Update user data
      const updatedUser = {
        ...currentUser,
        ...userData,
        updatedAt: new Date().toISOString(),
      };
      
      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      // Also update onboarding data if currency changed
      if (userData.currency) {
        const onboardingData = localStorage.getItem('onboardingData');
        if (onboardingData) {
          try {
            const data = JSON.parse(onboardingData);
            data.profile.currency = userData.currency;
            if (userData.displayName) {
              data.profile.displayName = userData.displayName;
            }
            localStorage.setItem('onboardingData', JSON.stringify(data));
          } catch (e) {
            // ignore
          }
        }
      }
      
      return { user: updatedUser };
    }

    // 🔒 REAL MODE
    try {
      const response = await api.put("/auth/profile", userData);
      const { user } = response.data;
      
      // Update localStorage
      const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
      const updatedUser = { ...currentUser, ...user };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      return { user: updatedUser };
    } catch (error) {
      if (error.response) {
        return rejectWithValue(error.response.data.message || "Profile update failed");
      }
      return rejectWithValue("Network error. Please try again.");
    }
  }
);

/**
 * 🚀 Logout Async Thunk
 * ✅ DOES NOT CLEAR USER FINANCIAL DATA (budgets, transactions, onboardingData)
 */
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      if (!isDemoMode()) {
        try {
          await api.post("/auth/logout");
        } catch (apiError) {
          console.log(
            "Logout API call failed, but clearing local session anyway",
          );
        }
      }

      // ✅ Clear ONLY session data (tokens and user session)
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("refreshToken");
      
      // ❌ NEVER CLEAR THESE - they contain user's financial data
      // localStorage.removeItem("onboardingData");
      // localStorage.removeItem("transactions");
      // localStorage.removeItem("budgets");
      // localStorage.removeItem("demoUsers");

      return null;
    } catch (error) {
      // Even if error, clear session data
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("refreshToken");
      
      return rejectWithValue(error.response?.data?.message || "Logout failed");
    }
  }
);

/**
 * 🚀 Refresh Token Async Thunk
 */
export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        const demoToken = "demo-jwt-token-refreshed-" + Date.now();
        localStorage.setItem("accessToken", demoToken);
        return { token: demoToken };
      }

      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      const response = await api.post("/auth/refresh", { refreshToken });
      const { token } = response.data;

      localStorage.setItem("accessToken", token);
      return { token };
    } catch (error) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      return rejectWithValue(
        error.response?.data?.message || "Session expired",
      );
    }
  },
);

/**
 * 📦 Auth Slice
 */
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: getUser(),
    token: getToken(),
    isAuthenticated: !!getToken(),
    isLoading: false,
    error: null,
    isDemoMode: isDemoMode(),
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem("accessToken", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    // ✅ NEW: loginSuccess reducer for direct admin login
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
      localStorage.setItem("accessToken", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload || "Login failed";
      })
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload || "Registration failed";
      })
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to send password reset email";
      })
      // Reset Password
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to reset password";
      })
      // Verify Email
      .addCase(verifyEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.user) {
          state.user.isVerified = true;
        }
        state.error = null;
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to verify email";
      })
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Profile update failed";
      })
      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || "Logout failed";
      })
      // Refresh Token
      .addCase(refreshToken.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || "Session expired";
      });
  },
});

export const { clearError, setUser, loginSuccess } = authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectIsDemoMode = (state) => state.auth.isDemoMode;

export default authSlice.reducer;