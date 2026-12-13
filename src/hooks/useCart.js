import { useMemo, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useCart() {
  const [cart, setCart] = useLocalStorage('cravekart_cart', []);

  const addToCart = useCallback((dish, quantity = 1) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      let foundIndex = -1;

      for (let i = 0; i < updatedCart.length; i++) {
        if (updatedCart[i].id === dish.id) {
          foundIndex = i;
          break;
        }
      }

      if (foundIndex !== -1) {
        const existingItem = updatedCart[foundIndex];
        updatedCart[foundIndex] = {
          ...existingItem,
          quantity: existingItem.quantity + quantity,
        };
      } else {
        updatedCart.push({ ...dish, quantity });
      }

      return updatedCart;
    });
  }, [setCart]);

  const updateQuantity = useCallback((dishId, delta) => {
    setCart((prevCart) => {
      const updatedCart = [];

      for (const item of prevCart) {
        if (item.id === dishId) {
          const newQuantity = item.quantity + delta;
          if (newQuantity > 0) {
            updatedCart.push({ ...item, quantity: newQuantity });
          }
        } else {
          updatedCart.push(item);
        }
      }

      return updatedCart;
    });
  }, [setCart]);

  const removeFromCart = useCallback((dishId) => {
    setCart((prevCart) => {
      return prevCart.filter((item) => item.id !== dishId);
    });
  }, [setCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const cartSummary = useMemo(() => {
    let totalItems = 0;
    let subtotal = 0;

    for (const item of cart) {
      totalItems += item.quantity;
      subtotal += item.price * item.quantity;
    }

    let deliveryFee = 0;
    if (subtotal > 0 && subtotal < 500) {
      deliveryFee = 40;
    }

    const tax = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + tax + deliveryFee;

    let amountNeededForFreeDelivery = 0;
    if (subtotal > 0 && subtotal < 500) {
      amountNeededForFreeDelivery = 500 - subtotal;
    }

    return {
      totalItems,
      subtotal,
      deliveryFee,
      tax,
      grandTotal,
      freeDeliveryThreshold: 500,
      amountNeededForFreeDelivery,
    };
  }, [cart]);

  return {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    ...cartSummary,
  };
}
