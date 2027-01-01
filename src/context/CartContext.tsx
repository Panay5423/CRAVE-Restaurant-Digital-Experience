import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { MenuItem } from '../data/menuData';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  promoApplied: boolean;
  applyPromo: (code: string) => boolean;
  totalItems: number;
  subtotal: number;
  discount: number;
  tax: number;
  deliveryFee: number;
  total: number;
  toastMessage: string | null;
  dismissToast: () => void;
}

const STORAGE_KEY = 'crave_cart_v1';
const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const addItem = (item: MenuItem, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { item, quantity }];
    });
    showToast(`Added ${item.name} to your bag`);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId ? { ...entry, quantity } : entry
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setPromoApplied(false);
    setPromoCode('');
  };

  const applyPromo = (raw: string): boolean => {
    const normalized = raw.trim().toUpperCase();
    if (normalized === 'CRAVE15' || normalized === 'FIRSTORDER') {
      setPromoCode(normalized);
      setPromoApplied(true);
      showToast('15% campaign discount applied');
      return true;
    }
    setPromoApplied(false);
    return false;
  };

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce(
      (sum, entry) => sum + entry.item.price * entry.quantity,
      0
    );
    const discount = promoApplied ? subtotal * 0.15 : 0;
    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.08875;
    const deliveryFee = subtotal === 0 ? 0 : subtotal >= 45 ? 0 : 4.5;
    const total = taxable + tax + deliveryFee;
    return { totalItems, subtotal, discount, tax, deliveryFee, total };
  }, [items, promoApplied]);

  const value: CartContextValue = {
    items,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    promoCode,
    setPromoCode,
    promoApplied,
    applyPromo,
    toastMessage,
    dismissToast: () => setToastMessage(null),
    ...totals,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
