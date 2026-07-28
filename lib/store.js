"use client";

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { getProductById } from "@/lib/products";

const StoreCtx = createContext(null);

const initial = { cart: [], wishlist: [], cartOpen: false };

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload };
    case "OPEN_CART":
      return { ...state, cartOpen: true };
    case "CLOSE_CART":
      return { ...state, cartOpen: false };
    case "ADD_CART": {
      const { id, qty = 1 } = action.payload;
      const existing = state.cart.find((c) => c.id === id);
      const cart = existing
        ? state.cart.map((c) => (c.id === id ? { ...c, qty: c.qty + qty } : c))
        : [...state.cart, { id, qty }];
      return { ...state, cart, cartOpen: true };
    }
    case "REMOVE_CART":
      return { ...state, cart: state.cart.filter((c) => c.id !== action.payload.id) };
    case "SET_QTY":
      return {
        ...state,
        cart: state.cart
          .map((c) => (c.id === action.payload.id ? { ...c, qty: action.payload.qty } : c))
          .filter((c) => c.qty > 0),
      };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "TOGGLE_WISH": {
      const id = action.payload.id;
      const wishlist = state.wishlist.includes(id)
        ? state.wishlist.filter((x) => x !== id)
        : [...state.wishlist, id];
      return { ...state, wishlist };
    }
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("aurelune_store");
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({ type: "HYDRATE", payload: { cart: parsed.cart || [], wishlist: parsed.wishlist || [] } });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "aurelune_store",
        JSON.stringify({ cart: state.cart, wishlist: state.wishlist })
      );
    } catch {}
  }, [state.cart, state.wishlist]);

  const value = useMemo(() => {
    const cartDetailed = state.cart
      .map((c) => {
        const p = getProductById(c.id);
        if (!p) return null;
        const unit = p.salePrice ?? p.price;
        return { ...p, qty: c.qty, unitPrice: unit, lineTotal: unit * c.qty };
      })
      .filter(Boolean);
    const subtotal = cartDetailed.reduce((s, x) => s + x.lineTotal, 0);
    const itemCount = state.cart.reduce((s, x) => s + x.qty, 0);

    return {
      cart: state.cart,
      cartDetailed,
      subtotal,
      itemCount,
      wishlist: state.wishlist,
      cartOpen: state.cartOpen,
      openCart: () => dispatch({ type: "OPEN_CART" }),
      closeCart: () => dispatch({ type: "CLOSE_CART" }),
      addToCart: (id, qty = 1) => dispatch({ type: "ADD_CART", payload: { id, qty } }),
      removeFromCart: (id) => dispatch({ type: "REMOVE_CART", payload: { id } }),
      setQty: (id, qty) => dispatch({ type: "SET_QTY", payload: { id, qty } }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
      toggleWish: (id) => dispatch({ type: "TOGGLE_WISH", payload: { id } }),
      inWishlist: (id) => state.wishlist.includes(id),
    };
  }, [state]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};

export const formatPrice = (n, currency = "₹") =>
  `${currency}${(n || 0).toLocaleString("en-IN")}`;
