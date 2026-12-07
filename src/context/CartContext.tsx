'use client';

import React, { createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import type { CartItem, InstallationOption, Product } from '@/types';

const STORAGE_KEY = 'vroomtech_cart_v1';
const INSTALL_STORAGE_KEY = 'vroomtech_install_v1';

interface CartStoreState {
  items: CartItem[];
  installation: InstallationOption;
}

const SERVER_SNAPSHOT: CartStoreState = {
  items: [],
  installation: 'sans_installation',
};

const listeners = new Set<() => void>();
let cachedRawItems: string | null = null;
let cachedRawInstall: string | null = null;
let cachedSnapshot: CartStoreState = SERVER_SNAPSHOT;

function readStorageSnapshot(): CartStoreState {
  if (typeof window === 'undefined') {
    return SERVER_SNAPSHOT;
  }

  let rawItems: string | null = null;
  let rawInstall: string | null = null;

  try {
    rawItems = window.localStorage.getItem(STORAGE_KEY);
    rawInstall = window.localStorage.getItem(INSTALL_STORAGE_KEY);
  } catch {
    return cachedSnapshot;
  }

  if (rawItems === cachedRawItems && rawInstall === cachedRawInstall) {
    return cachedSnapshot;
  }

  cachedRawItems = rawItems;
  cachedRawInstall = rawInstall;

  let items: CartItem[] = [];
  if (rawItems) {
    try {
      const parsed = JSON.parse(rawItems) as CartItem[];
      if (Array.isArray(parsed)) {
        items = parsed;
      }
    } catch {
      items = [];
    }
  }

  const installation: InstallationOption =
    rawInstall === 'sans_installation' ||
    rawInstall === 'domicile' ||
    rawInstall === 'garage_partenaire'
      ? rawInstall
      : 'sans_installation';

  cachedSnapshot = { items, installation };
  return cachedSnapshot;
}

function emitStoreChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeStore(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === INSTALL_STORAGE_KEY) {
      emitStoreChange();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function writeItems(nextItems: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
  } catch {
    // Ignorer les erreurs de quota localStorage
  }
  emitStoreChange();
}

function writeInstallation(nextInstall: InstallationOption) {
  try {
    window.localStorage.setItem(INSTALL_STORAGE_KEY, nextInstall);
  } catch {
    // Ignorer les erreurs de quota localStorage
  }
  emitStoreChange();
}

const emptySubscribe = () => () => {};

interface CartContextValue {
  items: CartItem[];
  installation: InstallationOption;
  isHydrated: boolean;
  totalItems: number;
  subtotalDh: number;
  tradeInCount: number;
  addItem: (product: Product, quantity?: number, tradeInOldPart?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleTradeIn: (productId: string) => void;
  removeItem: (productId: string) => void;
  setInstallation: (option: InstallationOption) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

/**
 * Fournisseur d'état global du panier avec persistance dans localStorage.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const store = useSyncExternalStore(
    subscribeStore,
    readStorageSnapshot,
    () => SERVER_SNAPSHOT,
  );

  const addItem = (
    product: Product,
    quantity = 1,
    tradeInOldPart = false,
  ) => {
    const safeQty = Math.max(1, quantity);
    const current = readStorageSnapshot().items;
    const existing = current.find((item) => item.productId === product.id);
    const next = existing
      ? current.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + safeQty,
                tradeInOldPart:
                  item.tradeInEligible && (item.tradeInOldPart || tradeInOldPart),
              }
            : item,
        )
      : [
          ...current,
          {
            productId: product.id,
            slug: product.slug,
            sku: product.sku,
            name: product.name,
            priceDh: product.priceDh,
            image: product.images[0] ?? '/images/part-brake.jpg',
            quantity: safeQty,
            tradeInOldPart: product.tradeInEligible && tradeInOldPart,
            tradeInEligible: product.tradeInEligible,
          },
        ];

    writeItems(next);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    const current = readStorageSnapshot().items;
    writeItems(
      current.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const toggleTradeIn = (productId: string) => {
    const current = readStorageSnapshot().items;
    writeItems(
      current.map((item) =>
        item.productId === productId && item.tradeInEligible
          ? { ...item, tradeInOldPart: !item.tradeInOldPart }
          : item,
      ),
    );
  };

  const removeItem = (productId: string) => {
    const current = readStorageSnapshot().items;
    writeItems(current.filter((item) => item.productId !== productId));
  };

  const setInstallation = (option: InstallationOption) => {
    writeInstallation(option);
  };

  const clearCart = () => {
    writeItems([]);
  };

  const totalItems = useMemo(
    () => store.items.reduce((sum, item) => sum + item.quantity, 0),
    [store.items],
  );

  const subtotalDh = useMemo(
    () => store.items.reduce((sum, item) => sum + item.priceDh * item.quantity, 0),
    [store.items],
  );

  const tradeInCount = useMemo(
    () => store.items.filter((item) => item.tradeInOldPart).length,
    [store.items],
  );

  return (
    <CartContext.Provider
      value={{
        items: store.items,
        installation: store.installation,
        isHydrated,
        totalItems,
        subtotalDh,
        tradeInCount,
        addItem,
        updateQuantity,
        toggleTradeIn,
        removeItem,
        setInstallation,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/**
 * Hook d'accès au contexte du panier.
 */
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart doit être utilisé à l’intérieur de CartProvider');
  }
  return ctx;
}
