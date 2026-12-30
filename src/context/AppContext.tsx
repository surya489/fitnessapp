import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { CartItem, Service } from '@/types';

type AppContextValue = {
  favorites: string[];
  cart: CartItem[];
  toggleFavorite: (id: string) => void;
  addToCart: (service: Service) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  const value = useMemo<AppContextValue>(() => ({
    favorites,
    cart,
    toggleFavorite: (id) =>
      setFavorites((current) =>
        current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
      ),
    addToCart: (service) =>
      setCart((current) => {
        const existing = current.find((item) => item.service.id === service.id);
        if (existing) {
          return current.map((item) =>
            item.service.id === service.id ? { ...item, quantity: item.quantity + 1 } : item,
          );
        }
        return [...current, { service, quantity: 1 }];
      }),
    removeFromCart: (id) =>
      setCart((current) => current.filter((item) => item.service.id !== id)),
    clearCart: () => setCart([]),
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
  }), [favorites, cart]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
