"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product, ProductVariant } from "@/types/product";

export interface ProductOptions {
  length: string;
  laceType: string;
  density: string;
  color: string;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  selectedOptions: ProductOptions;
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;

  addToCart: (
    product: Product,
    variant: ProductVariant,
    options: ProductOptions
  ) => void;

  increaseQuantity: (variantId: string) => void;
  decreaseQuantity: (variantId: string) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "ssuxuluxe-cart-v2";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          const validCart = parsedCart.filter(
            (item): item is CartItem =>
              typeof item?.product?.id === "string" &&
              typeof item?.variant?.id === "string" &&
              Number.isFinite(Number(item?.variant?.price)) &&
              Number(item.variant.price) >= 0 &&
              Number.isFinite(item.quantity) &&
              item.quantity > 0 &&
              typeof item?.selectedOptions === "object"
          );

          setCart(validCart);
        }
      }
    } catch (error) {
      console.error("Error loading cart:", error);
      localStorage.removeItem(CART_STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  // Add product variant to cart
  const addToCart = (
    product: Product,
    variant: ProductVariant,
    options: ProductOptions)=>{
     if (!variant || typeof variant.id !== "string" || 
      !Number.isFinite(Number(variant.price))){
        console.error("Invalid product variant:", variant);
        return;
      }
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.variant.id === variant.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.variant.id === variant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        {
          product,
          variant,
          quantity: 1,
          selectedOptions: options,
        },
      ];
    });
  };

  // Increase quantity
  const increaseQuantity = (variantId: string) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.variant.id === variantId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (variantId: string) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.variant.id === variantId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item
  const removeFromCart = (variantId: string) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.variant.id !== variantId)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total number of items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal using actual variant prices
  const subtotal = cart.reduce(
    (total, item) => total + item.variant.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}