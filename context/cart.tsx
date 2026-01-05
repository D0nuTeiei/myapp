import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  optionsText?: string;
  image?: any;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: CartItem) => setItems((prev) => [...prev, item]);
  const removeItem = (id: string) => setItems((prev) => prev.filter((it) => it.id !== id));
  const clear = () => setItems([]);

  const count = items.length;
  const total = useMemo(() => items.reduce((sum, it) => sum + (it.price || 0), 0), [items]);

  const value = useMemo(() => ({ items, addItem, removeItem, clear, count, total }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

