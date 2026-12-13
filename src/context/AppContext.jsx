import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useLocalStorage('cravekart_user', null);
  const [orders, setOrders] = useLocalStorage('cravekart_orders', []);
  const [savedAddress, setSavedAddress] = useLocalStorage('cravekart_address', {
    street: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '',
  });
  const [theme, setTheme] = useLocalStorage('cravekart_theme', 'light');
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast({ message: '', type: 'success' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => {
      if (prevTheme === 'dark') {
        return 'light';
      }
      return 'dark';
    });
  }, [setTheme]);

  const login = useCallback((userData) => {
    setUser(userData);
  }, [setUser]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out successfully. See you soon!', 'info');
  }, [setUser, showToast]);

  const placeOrder = useCallback((newOrder) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
  }, [setOrders]);

  const updateSavedAddress = useCallback((addressData) => {
    setSavedAddress(addressData);
    showToast('Delivery address saved to your profile!', 'success');
  }, [setSavedAddress, showToast]);

  const openSurprise = useCallback(() => {
    setIsSurpriseOpen(true);
  }, []);

  const closeSurprise = useCallback(() => {
    setIsSurpriseOpen(false);
  }, []);

  const value = {
    user,
    orders,
    savedAddress,
    theme,
    toast,
    isSurpriseOpen,
    login,
    logout,
    placeOrder,
    updateSavedAddress,
    toggleTheme,
    showToast,
    hideToast,
    openSurprise,
    closeSurprise,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return context;
}
