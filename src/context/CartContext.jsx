import React, { createContext, useContext, useCallback } from 'react';
import { useCart } from '../hooks/useCart';
import { useAppContext } from './AppContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const cartData = useCart();
  const { showToast } = useAppContext();

  const addToCart = useCallback((dish, quantity = 1) => {
    cartData.addToCart(dish, quantity);
    showToast(`Added ${quantity}x "${dish.name}" to cart! 🛒`, 'success');
  }, [cartData, showToast]);

  const value = {
    cart: cartData.cart,
    totalItems: cartData.totalItems,
    subtotal: cartData.subtotal,
    deliveryFee: cartData.deliveryFee,
    tax: cartData.tax,
    grandTotal: cartData.grandTotal,
    amountNeededForFreeDelivery: cartData.amountNeededForFreeDelivery,
    addToCart,
    updateQuantity: cartData.updateQuantity,
    removeFromCart: cartData.removeFromCart,
    clearCart: cartData.clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used inside CartProvider');
  }
  return context;
}
