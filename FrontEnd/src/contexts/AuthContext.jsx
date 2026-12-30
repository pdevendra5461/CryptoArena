import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("cryptoarena_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("cryptoarena_jwt_token");
  });

  const [loading, setLoading] = useState(false);

  // ================= Save User =================

  useEffect(() => {
    if (user) {
      localStorage.setItem("cryptoarena_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("cryptoarena_user");
    }
  }, [user]);

  // ================= Save Token =================

  useEffect(() => {
    if (token) {
      localStorage.setItem("cryptoarena_jwt_token", token);
    } else {
      localStorage.removeItem("cryptoarena_jwt_token");
    }
  }, [token]);

  // ================= Auto Logout on 401 =================

  useEffect(() => {

    const handleAuthExpired = () => {
      setUser(null);
      setToken(null);
    };

    window.addEventListener(
      "cryptoarena_auth_expired",
      handleAuthExpired
    );

    return () => {
      window.removeEventListener(
        "cryptoarena_auth_expired",
        handleAuthExpired
      );
    };

  }, []);

  // ================= Login =================

  const login = async (credentials) => {

    setLoading(true);

    try {

      const data = await authApi.login(credentials);

      setUser(data.user);
      setToken(data.token);

      return data;

    } catch (error) {

      console.error("Login Error:", error);

      throw error;

    } finally {

      setLoading(false);

    }

  };

  // ================= Register =================

  const register = async (userData) => {

    setLoading(true);

    try {

      const data = await authApi.register(userData);

      return data;

    } catch (error) {

      console.error("Register Error:", error);

      throw error;

    } finally {

      setLoading(false);

    }

  };

  // ================= Forgot Password =================

  const forgotPassword = async (email) => {

    setLoading(true);

    try {

      return await authApi.forgotPassword(email);

    } catch (error) {

      console.error("Forgot Password Error:", error);

      throw error;

    } finally {

      setLoading(false);

    }

  };

  // ================= Reset Password =================

  const resetPassword = async (data) => {

    setLoading(true);

    try {

      return await authApi.resetPassword(data);

    } catch (error) {

      console.error("Reset Password Error:", error);

      throw error;

    } finally {

      setLoading(false);

    }

  };

  // ================= Logout =================

  const logout = () => {

    setUser(null);
    setToken(null);

    localStorage.removeItem("cryptoarena_user");
    localStorage.removeItem("cryptoarena_jwt_token");

  };

  // ================= Premium Upgrade =================

  const upgradeToPremium = () => {

    if (!user) return;

    const updatedUser = {
      ...user,
      isPremium: true,
      premiumPlan: "Premium",
      premiumSince: new Date().toISOString(),
    };

    setUser(updatedUser);

  };
  
  // ================= Update Virtual Balance =================
  const updateVirtualBalance = (newBalance) => {
    setUser((prevUser) =>
      prevUser
        ? { ...prevUser, virtualBalance: newBalance }
        : prevUser
    );
  };
  
  // ================= Derived Values =================

  const isAdmin = user?.role === "ADMIN";

  return (

    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user && !!token,
        isAdmin,
        isPremium: !!user?.isPremium,

        login,
        register,
        logout,

        forgotPassword,
        resetPassword,

        upgradeToPremium,
		updateVirtualBalance,
      }}
    >
      {children}
    </AuthContext.Provider>

  );

};

export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider"
    );
  }

  return context;

};