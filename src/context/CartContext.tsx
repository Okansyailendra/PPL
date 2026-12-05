'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductVariant } from '../types';

export interface CartActionResult {
  success: boolean;
  quantity: number;
  remainingStock: number;
  message?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, variant?: ProductVariant, quantity?: number) => CartActionResult;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => CartActionResult;
  updateVariant: (productId: string, currentVariantId: string | undefined, newVariant: ProductVariant) => void;
  getProductCartQuantity: (productId: string) => number;
  syncCartWithCatalog: (latestProducts: Product[]) => { adjusted: string[]; removed: string[] };
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  fulfillmentType: 'pickup' | 'delivery';
  setFulfillmentType: (type: 'pickup' | 'delivery') => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function isPPOBProduct(product?: Product | null): boolean {
  if (!product) return false;
  return product.category === 'Tagihan & Pulsa' || product.categoryLabel === 'Tagihan & Pulsa';
}

function normalizeVariantKey(variantId?: string): string {
  return variantId || 'satuan';
}

function getStockLimit(product?: Product | null): number {
  if (!product || isPPOBProduct(product)) return Number.MAX_SAFE_INTEGER;
  return Math.max(0, Math.floor(Number(product.stock) || 0));
}

function sanitizeCartItems(items: CartItem[]): CartItem[] {
  const usedByProduct = new Map<string, number>();
  const sanitized: CartItem[] = [];

  for (const item of items) {
    if (!item?.product?.id) continue;
    const rawQty = Math.max(1, Math.round(Number(item.quantity) || 1));
    if (isPPOBProduct(item.product)) {
      sanitized.push({ ...item, quantity: rawQty });
      continue;
    }

    const maxStock = getStockLimit(item.product);
    const used = usedByProduct.get(item.product.id) || 0;
    const allowed = Math.max(0, maxStock - used);
    if (allowed <= 0) continue;

    const clampedQty = Math.min(rawQty, allowed);
    usedByProduct.set(item.product.id, used + clampedQty);

    const existingIdx = sanitized.findIndex(
      (s) =>
        s.product.id === item.product.id &&
        normalizeVariantKey(s.selectedVariant?.id) === normalizeVariantKey(item.selectedVariant?.id)
    );
    if (existingIdx > -1) {
      sanitized[existingIdx] = {
        ...sanitized[existingIdx],
        quantity: sanitized[existingIdx].quantity + clampedQty,
      };
    } else {
      sanitized.push({ ...item, quantity: clampedQty });
    }
  }

  return sanitized;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('warung_cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(sanitizeCartItems(parsed));
        }
      }
    } catch {
      // LocalStorage not available or failed
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to LocalStorage on change ONLY after initial load is finished!
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('warung_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, isLoaded]);

  const getProductCartQuantity = (productId: string): number => {
    return cart.reduce((sum, item) => (item.product.id === productId ? sum + item.quantity : sum), 0);
  };

  const addToCart = (product: Product, variant?: ProductVariant, quantity: number = 1): CartActionResult => {
    const requestedQty = Math.max(1, Math.round(Number(quantity) || 1));
    const maxStock = getStockLimit(product);
    const totalUsed = getProductCartQuantity(product.id);
    const remaining = isPPOBProduct(product)
      ? Number.MAX_SAFE_INTEGER
      : Math.max(0, maxStock - totalUsed);

    if (!isPPOBProduct(product) && remaining <= 0) {
      return {
        success: false,
        quantity: 0,
        remainingStock: 0,
        message: `Stok "${product.name}" tersisa ${maxStock} ${product.unit || 'pcs'} dan sudah maksimal di keranjang.`,
      };
    }

    const qtyToAdd = isPPOBProduct(product) ? requestedQty : Math.min(requestedQty, remaining);
    const variantKey = normalizeVariantKey(variant?.id);

    setCart((prev) => {
      const prevUsed = prev.reduce((sum, it) => (it.product.id === product.id ? sum + it.quantity : sum), 0);
      const prevRemaining = isPPOBProduct(product)
        ? Number.MAX_SAFE_INTEGER
        : Math.max(0, maxStock - prevUsed);
      const safeAdd = isPPOBProduct(product) ? requestedQty : Math.min(requestedQty, prevRemaining);
      if (safeAdd <= 0) return prev;

      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          normalizeVariantKey(item.selectedVariant?.id) === variantKey
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          product,
          quantity: updated[existingIndex].quantity + safeAdd,
        };
        return updated;
      }

      return [...prev, { product, quantity: safeAdd, selectedVariant: variant }];
    });

    if (!isPPOBProduct(product) && requestedQty > remaining) {
      return {
        success: false,
        quantity: qtyToAdd,
        remainingStock: 0,
        message: `Stok "${product.name}" hanya tersisa ${maxStock} ${product.unit || 'pcs'}.`,
      };
    }

    return {
      success: true,
      quantity: qtyToAdd,
      remainingStock: isPPOBProduct(product) ? Number.MAX_SAFE_INTEGER : Math.max(0, remaining - qtyToAdd),
    };
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    const targetKey = normalizeVariantKey(variantId);
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && normalizeVariantKey(item.selectedVariant?.id) === targetKey)
      )
    );
  };

  const updateQuantity = (productId: string, quantity: number, variantId?: string): CartActionResult => {
    const roundedQty = Math.round(Number(quantity) || 0);
    if (roundedQty <= 0) {
      removeFromCart(productId, variantId);
      return { success: true, quantity: 0, remainingStock: 0 };
    }

    const targetKey = normalizeVariantKey(variantId);
    const targetItem = cart.find(
      (item) => item.product.id === productId && normalizeVariantKey(item.selectedVariant?.id) === targetKey
    );

    if (!targetItem) {
      return { success: false, quantity: 0, remainingStock: 0 };
    }

    const maxStock = getStockLimit(targetItem.product);
    const otherRowsQty = cart.reduce((sum, item) => {
      if (item.product.id === productId && normalizeVariantKey(item.selectedVariant?.id) !== targetKey) {
        return sum + item.quantity;
      }
      return sum;
    }, 0);
    const maxAllowedForRow = isPPOBProduct(targetItem.product)
      ? Number.MAX_SAFE_INTEGER
      : Math.max(0, maxStock - otherRowsQty);
    const clampedQty = isPPOBProduct(targetItem.product)
      ? roundedQty
      : Math.min(roundedQty, maxAllowedForRow);

    if (!isPPOBProduct(targetItem.product) && maxAllowedForRow <= 0) {
      removeFromCart(productId, variantId);
      return {
        success: false,
        quantity: 0,
        remainingStock: 0,
        message: `Stok "${targetItem.product.name}" sudah habis.`,
      };
    }

    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && normalizeVariantKey(item.selectedVariant?.id) === targetKey) {
          const prevOther = prev.reduce((sum, it) => {
            if (it.product.id === productId && normalizeVariantKey(it.selectedVariant?.id) !== targetKey) {
              return sum + it.quantity;
            }
            return sum;
          }, 0);
          const safeMax = isPPOBProduct(item.product)
            ? Number.MAX_SAFE_INTEGER
            : Math.max(1, getStockLimit(item.product) - prevOther);
          return { ...item, quantity: Math.min(roundedQty, safeMax) };
        }
        return item;
      })
    );

    if (!isPPOBProduct(targetItem.product) && roundedQty > maxAllowedForRow) {
      return {
        success: false,
        quantity: clampedQty,
        remainingStock: 0,
        message: `Stok "${targetItem.product.name}" maksimal ${maxStock} ${targetItem.product.unit || 'pcs'}.`,
      };
    }

    return {
      success: true,
      quantity: clampedQty,
      remainingStock: isPPOBProduct(targetItem.product)
        ? Number.MAX_SAFE_INTEGER
        : Math.max(0, maxAllowedForRow - clampedQty),
    };
  };

  const updateVariant = (productId: string, currentVariantId: string | undefined, newVariant: ProductVariant) => {
    const currentKey = normalizeVariantKey(currentVariantId);
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && normalizeVariantKey(item.selectedVariant?.id) === currentKey) {
          return {
            ...item,
            selectedVariant: newVariant,
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem('warung_cart');
    } catch {
      // ignore
    }
  };

  const syncCartWithCatalog = (latestProducts: Product[]): { adjusted: string[]; removed: string[] } => {
    if (!Array.isArray(latestProducts) || latestProducts.length === 0) {
      return { adjusted: [], removed: [] };
    }

    const latestMap = new Map<string, Product>(latestProducts.map((p) => [p.id, p]));
    const adjusted: string[] = [];
    const removed: string[] = [];
    const usedByProduct = new Map<string, number>();
    let changed = false;

    const nextCart: CartItem[] = [];
    for (const item of cart) {
      const latest = latestMap.get(item.product.id);
      if (!latest) {
        nextCart.push(item);
        continue;
      }

      const mergedProduct: Product = {
        ...item.product,
        name: latest.name ?? item.product.name,
        price: latest.price ?? item.product.price,
        stock: latest.stock ?? item.product.stock,
        unit: latest.unit ?? item.product.unit,
        category: latest.category ?? item.product.category,
      };

      if (
        mergedProduct.stock !== item.product.stock ||
        mergedProduct.price !== item.product.price ||
        mergedProduct.name !== item.product.name
      ) {
        changed = true;
      }

      if (isPPOBProduct(mergedProduct)) {
        nextCart.push({ ...item, product: mergedProduct });
        continue;
      }

      const maxStock = getStockLimit(mergedProduct);
      const used = usedByProduct.get(mergedProduct.id) || 0;
      const available = Math.max(0, maxStock - used);

      if (available <= 0) {
        changed = true;
        removed.push(mergedProduct.name);
        continue;
      }

      const clampedQty = Math.min(item.quantity, available);
      if (clampedQty !== item.quantity) {
        changed = true;
        adjusted.push(`${mergedProduct.name} (maks. ${clampedQty} ${mergedProduct.unit || 'pcs'})`);
      }

      usedByProduct.set(mergedProduct.id, used + clampedQty);
      nextCart.push({ ...item, product: mergedProduct, quantity: clampedQty });
    }

    if (changed) {
      setCart(nextCart);
    }

    return { adjusted, removed };
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return sum + itemPrice * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateVariant,
        getProductCartQuantity,
        syncCartWithCatalog,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        fulfillmentType,
        setFulfillmentType,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
