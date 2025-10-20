"use client";

import React, { createContext, useContext, useReducer, useEffect, ReactNode, useMemo } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { products as allProducts } from '@/lib/data';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { id: string; quantity?: number } }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_STATE'; payload: CartState };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  itemCount: number;
  cartDetails: (Product & { quantity: number })[];
  total: number;
} | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { id: action.payload.id, quantity: action.payload.quantity || 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.id),
      };
    case 'UPDATE_QUANTITY': {
        if (action.payload.quantity <= 0) {
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload.id),
            }
        }
        return {
            ...state,
            items: state.items.map(item =>
                item.id === action.payload.id
                ? { ...item, quantity: action.payload.quantity }
                : item
            ),
        };
    }
    case 'CLEAR_CART':
      return { items: [] };
    case 'SET_STATE':
        return action.payload;
    default:
      return state;
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [isHydrated, setIsHydrated] = React.useState(false);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(storedCart) });
      }
    } catch (error) {
      console.error("Could not load cart from localStorage", error);
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem('cart', JSON.stringify(state));
      } catch (error) {
        console.error("Could not save cart to localStorage", error);
      }
    }
  }, [state, isHydrated]);
  
  const itemCount = useMemo(() => {
    if (!isHydrated) return 0;
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [state.items, isHydrated]);

  const cartDetails = useMemo(() => {
    if (!isHydrated) return [];
    return state.items
      .map(item => {
        const productDetails = allProducts.find(p => p.id === item.id);
        return productDetails ? { ...productDetails, quantity: item.quantity } : null;
      })
      .filter((item): item is Product & { quantity: number } => item !== null);
  }, [state.items, isHydrated]);

  const total = useMemo(() => {
    if (!isHydrated) return 0;
    return cartDetails.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartDetails, isHydrated]);

  const value = { state: isHydrated ? state : { items: [] }, dispatch, itemCount, cartDetails, total };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
