import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { findProduct } from '../data/products';

const STORAGE_KEY = 'sdoba-cart-v1';
const CartContext = createContext(null);

// shortcut: корзина сохраняется только на вебе (localStorage); для нативной версии нужен AsyncStorage.
const storage = Platform.OS === 'web' && typeof window !== 'undefined' ? window.localStorage : null;

export function CartProvider({ children }) {
  const [items, setItems] = useState({}); // { [productId]: qty }
  const [loaded, setLoaded] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(storage?.getItem(STORAGE_KEY) || '{}');
      // Отбрасываем товары, которых больше нет в каталоге.
      const clean = Object.fromEntries(
        Object.entries(saved).filter(([id, qty]) => findProduct(id) && Number.isInteger(qty) && qty > 0)
      );
      setItems(clean);
    } catch (e) {
      console.warn('Не удалось прочитать корзину, начинаем с пустой', e);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Не удалось сохранить корзину', e);
    }
  }, [items, loaded]);

  const setQty = useCallback((id, qty) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty > 0) next[id] = Math.min(qty, 99);
      else delete next[id];
      return next;
    });
  }, []);

  const add = useCallback((id) => setItems((prev) => ({ ...prev, [id]: Math.min((prev[id] || 0) + 1, 99) })), []);
  const clear = useCallback(() => setItems({}), []);

  const value = useMemo(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: findProduct(id), qty }))
      .filter((l) => l.product);
    return {
      loaded,
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.product.price, 0),
      qtyOf: (id) => items[id] || 0,
      add,
      setQty,
      clear,
      lastOrder,
      setLastOrder,
    };
  }, [items, loaded, add, setQty, clear, lastOrder]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart должен использоваться внутри CartProvider');
  return ctx;
}
