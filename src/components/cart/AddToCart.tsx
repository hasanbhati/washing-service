"use client";

import { useEffect, useState } from "react";
import { useCart, type CartItem } from "./CartProvider";

export function AddToCart({ item, label = "Dodaj do koszyka", className = "btn" }: { item: Omit<CartItem, "quantity">; label?: string; className?: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        add(item);
        setAdded(true);
      }}
    >
      <span aria-live="polite">{added ? "Dodano do koszyka" : label}</span>
    </button>
  );
}
