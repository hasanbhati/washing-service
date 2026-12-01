"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

export type CartItem = { serviceId: number; slug: string; name: string; unit: string; unitPrice: number; deposit: number; quantity: number };

type CartApi = {
  items: CartItem[];
  ready: boolean;
  count: number;
  add: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  setQuantity: (serviceId: number, quantity: number) => void;
  remove: (serviceId: number) => void;
  clear: () => void;
  lastAdded: { name: string; at: number } | null;
};

const KEY = "ws-cart-v1";
const MAX_QTY = 30;
const EMPTY: CartItem[] = [];

/** A tiny external store over localStorage, shared across tabs via the storage event. */
const store = (() => {
  let items: CartItem[] | null = null;
  let lastAdded: CartApi["lastAdded"] = null;
  const listeners = new Set<() => void>();

  const read = (): CartItem[] => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      return Array.isArray(raw) ? raw.filter((i) => Number.isInteger(i?.serviceId) && Number.isInteger(i?.quantity)) : [];
    } catch {
      return [];
    }
  };
  const emit = () => listeners.forEach((l) => l());
  const write = (next: CartItem[]) => {
    items = next;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* private mode: cart lives for this tab only */
    }
    emit();
  };
  const clamp = (q: number) => Math.min(Math.max(Math.trunc(q) || 1, 1), MAX_QTY);

  return {
    subscribe(l: () => void) {
      listeners.add(l);
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) {
          items = read();
          emit();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(l);
        window.removeEventListener("storage", onStorage);
      };
    },
    getItems: () => (items ??= read()),
    getLastAdded: () => lastAdded,
    add(item: Omit<CartItem, "quantity">, quantity = 1) {
      const prev = this.getItems();
      const found = prev.find((i) => i.serviceId === item.serviceId);
      lastAdded = { name: item.name, at: Date.now() };
      write(found ? prev.map((i) => (i === found ? { ...i, ...item, quantity: clamp(i.quantity + quantity) } : i)) : [...prev, { ...item, quantity: clamp(quantity) }]);
    },
    setQuantity(serviceId: number, quantity: number) {
      write(this.getItems().map((i) => (i.serviceId === serviceId ? { ...i, quantity: clamp(quantity) } : i)));
    },
    remove(serviceId: number) {
      write(this.getItems().filter((i) => i.serviceId !== serviceId));
    },
    clear() {
      if (this.getItems().length > 0) write([]);
    },
  };
})();

// Stable references so effects that depend on them don't re-run on every cart change.
const actions = {
  add: (item: Omit<CartItem, "quantity">, q?: number) => store.add(item, q),
  setQuantity: (id: number, q: number) => store.setQuantity(id, q),
  remove: (id: number) => store.remove(id),
  clear: () => store.clear(),
};

const CartContext = createContext<CartApi | null>(null);
const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(store.subscribe, store.getItems, () => EMPTY);
  const lastAdded = useSyncExternalStore(store.subscribe, store.getLastAdded, () => null);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const value = useMemo<CartApi>(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.quantity, 0),
      ...actions,
      lastAdded,
    }),
    [items, ready, lastAdded],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
