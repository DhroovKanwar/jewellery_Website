"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useStore, formatPrice } from "@/lib/store";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CartDrawer() {
  const { cartOpen, closeCart, cartDetailed, subtotal, setQty, removeFromCart, itemCount } = useStore();
  const [checkoutStep, setCheckoutStep] = useState(0); // 0 cart, 1 shipping, 2 payment, 3 done
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", pincode: "" });

  useEffect(() => {
    if (!cartOpen) setTimeout(() => setCheckoutStep(0), 300);
  }, [cartOpen]);

  return (
    <AnimatePresence>
      {cartOpen ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-black/40"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
              <div>
                <div className="font-serif text-xl text-neutral-900">
                  {checkoutStep === 0 && "Your Bag"}
                  {checkoutStep === 1 && "Shipping"}
                  {checkoutStep === 2 && "Payment"}
                  {checkoutStep === 3 && "Thank you"}
                </div>
                <div className="text-xs uppercase tracking-widest text-neutral-500">
                  {checkoutStep === 0 ? `${itemCount} item${itemCount !== 1 ? "s" : ""}` : `Step ${checkoutStep} of 2`}
                </div>
              </div>
              <button onClick={closeCart} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100">
                <X size={18} />
              </button>
            </header>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartDetailed.length === 0 && checkoutStep === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-neutral-100 text-neutral-400">
                    <ShoppingBag size={26} />
                  </div>
                  <div className="font-serif text-lg text-neutral-900">Your bag is empty</div>
                  <div className="text-sm text-neutral-500">Discover pieces that feel like yours.</div>
                  <button onClick={closeCart} className="mt-2 rounded-sm bg-neutral-900 px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#c9a24a]">
                    Continue shopping
                  </button>
                </div>
              ) : null}

              {checkoutStep === 0 && cartDetailed.length > 0 ? (
                <ul className="divide-y divide-neutral-100">
                  {cartDetailed.map((item) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-sm bg-neutral-100">
                        <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-serif text-[15px] text-neutral-900">{item.name}</div>
                            <div className="text-xs uppercase tracking-widest text-neutral-500">{item.category}</div>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-neutral-400 hover:text-neutral-900" aria-label="Remove">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-sm border border-neutral-200">
                            <button onClick={() => setQty(item.id, item.qty - 1)} className="grid h-8 w-8 place-items-center hover:bg-neutral-50">
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm">{item.qty}</span>
                            <button onClick={() => setQty(item.id, item.qty + 1)} className="grid h-8 w-8 place-items-center hover:bg-neutral-50">
                              <Plus size={14} />
                            </button>
                          </div>
                          <div className="text-sm font-medium">{formatPrice(item.lineTotal)}</div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              {checkoutStep === 1 ? (
                <div className="flex flex-col gap-3 py-2">
                  {[
                    { k: "name", label: "Full name" },
                    { k: "email", label: "Email" },
                    { k: "address", label: "Address" },
                    { k: "city", label: "City" },
                    { k: "pincode", label: "Pincode" },
                  ].map((f) => (
                    <label key={f.k} className="flex flex-col gap-1">
                      <span className="text-[11px] uppercase tracking-widest text-neutral-500">{f.label}</span>
                      <input
                        value={form[f.k]}
                        onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                        className="rounded-sm border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-[#c9a24a]"
                      />
                    </label>
                  ))}
                </div>
              ) : null}

              {checkoutStep === 2 ? (
                <div className="flex flex-col gap-3 py-2">
                  <div className="rounded-sm border border-neutral-200 p-4">
                    <div className="font-serif text-sm">Cash on Delivery</div>
                    <div className="text-xs text-neutral-500">Pay when your parcel arrives.</div>
                  </div>
                  <div className="rounded-sm border border-dashed border-neutral-300 p-4 text-xs text-neutral-500">
                    Card / UPI checkout coming soon. This demo will place a dummy order.
                  </div>
                </div>
              ) : null}

              {checkoutStep === 3 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-[#c9a24a]/15 font-serif text-3xl text-[#c9a24a]">✓</div>
                  <div className="font-serif text-xl text-neutral-900">Order placed</div>
                  <div className="text-sm text-neutral-500">A confirmation has been sent. This is a demo order.</div>
                </div>
              ) : null}
            </div>

            {/* Footer */}
            {cartDetailed.length > 0 && checkoutStep < 3 ? (
              <footer className="border-t border-neutral-100 px-6 py-5">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="uppercase tracking-widest text-neutral-500">Subtotal</span>
                  <span className="font-serif text-lg">{formatPrice(subtotal)}</span>
                </div>
                <div className="mb-4 text-xs text-neutral-500">Shipping and taxes calculated at checkout.</div>
                {checkoutStep === 0 ? (
                  <button
                    onClick={() => setCheckoutStep(1)}
                    className="w-full rounded-sm bg-neutral-900 py-3.5 text-xs uppercase tracking-widest text-white transition hover:bg-[#c9a24a]"
                  >
                    Checkout
                  </button>
                ) : null}
                {checkoutStep === 1 ? (
                  <div className="flex gap-2">
                    <button onClick={() => setCheckoutStep(0)} className="flex-1 rounded-sm border border-neutral-300 py-3 text-xs uppercase tracking-widest">
                      Back
                    </button>
                    <button onClick={() => setCheckoutStep(2)} className="flex-1 rounded-sm bg-neutral-900 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#c9a24a]">
                      Continue
                    </button>
                  </div>
                ) : null}
                {checkoutStep === 2 ? (
                  <div className="flex gap-2">
                    <button onClick={() => setCheckoutStep(1)} className="flex-1 rounded-sm border border-neutral-300 py-3 text-xs uppercase tracking-widest">
                      Back
                    </button>
                    <button onClick={() => setCheckoutStep(3)} className="flex-1 rounded-sm bg-[#c9a24a] py-3 text-xs uppercase tracking-widest text-white hover:bg-neutral-900">
                      Place order
                    </button>
                  </div>
                ) : null}
              </footer>
            ) : null}

            {checkoutStep === 3 ? (
              <footer className="border-t border-neutral-100 px-6 py-5">
                <button onClick={closeCart} className="w-full rounded-sm bg-neutral-900 py-3.5 text-xs uppercase tracking-widest text-white hover:bg-[#c9a24a]">
                  Continue shopping
                </button>
              </footer>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
