"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { brand, categories } from "@/lib/config";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { itemCount, wishlist, openCart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-white"
      }`}
    >
      {/* Top announcement bar */}
      <div className="bg-neutral-900 py-2 text-center text-[11px] uppercase tracking-[0.25em] text-white">
        Complimentary shipping worldwide · 30-day returns
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        {/* Mobile menu btn */}
        <button
          className="grid h-9 w-9 place-items-center md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-[#c9a24a] font-serif text-[#c9a24a]">
            {brand.logoMark}
          </span>
          <span className="font-serif text-xl tracking-[0.35em] text-neutral-900">
            {brand.logoText}
          </span>
        </Link>

        {/* Desktop nav */}
        <div
          className="relative hidden items-center gap-8 md:flex"
          onMouseLeave={() => setMenuOpen(false)}
        >
          <Link href="/" className="text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]">
            Home
          </Link>
          <button
            className="flex items-center gap-1 text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]"
            onMouseEnter={() => setMenuOpen(true)}
          >
            Shop <ChevronDown size={14} />
          </button>
          <Link href="#new-arrivals" className="text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]">
            New Arrivals
          </Link>
          <Link href="#bestsellers" className="text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]">
            Bestsellers
          </Link>
          <Link href="#about" className="text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]">
            Our Story
          </Link>
          <Link href="#contact" className="text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]">
            Contact
          </Link>

          {/* Mega menu */}
          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18 }}
                className="absolute left-1/2 top-full w-[860px] -translate-x-1/2 pt-3"
              >
                <div className="grid grid-cols-3 gap-6 rounded-md border border-neutral-100 bg-white p-6 shadow-xl">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/#shop`}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center gap-3 rounded-sm p-2 hover:bg-neutral-50"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-sm bg-neutral-100">
                        <img src={c.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                      <div>
                        <div className="font-serif text-[15px] text-neutral-900 group-hover:text-[#c9a24a]">{c.label}</div>
                        <div className="text-xs text-neutral-500">{c.blurb}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-1 md:gap-2">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <button className="hidden h-9 w-9 place-items-center rounded-full hover:bg-neutral-100 md:grid" aria-label="Account">
            <User size={18} />
          </button>
          <button className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100" aria-label="Wishlist">
            <Heart size={18} />
            {wishlist.length > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-[16px] place-items-center rounded-full bg-[#c9a24a] px-1 text-[10px] font-medium text-white">
                {wishlist.length}
              </span>
            ) : null}
          </button>
          <button
            onClick={openCart}
            className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100"
            aria-label="Cart"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-[16px] place-items-center rounded-full bg-[#c9a24a] px-1 text-[10px] font-medium text-white">
                {itemCount}
              </span>
            ) : null}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-neutral-100 bg-white"
          >
            <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 md:px-8">
              <Search size={18} className="text-neutral-400" />
              <input
                autoFocus
                placeholder="Search for rings, necklaces, gifts…"
                className="flex-1 bg-transparent py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
              />
              <button onClick={() => setSearchOpen(false)} className="text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-900">
                Close
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-neutral-100 bg-white md:hidden"
          >
            <div className="px-4 py-4">
              <div className="grid grid-cols-2 gap-3">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/#shop`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-sm border border-neutral-100 p-2"
                  >
                    <div className="h-10 w-10 overflow-hidden rounded-sm bg-neutral-100">
                      <img src={c.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="font-serif text-sm">{c.label}</div>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <Link href="#new-arrivals" onClick={() => setMobileOpen(false)}>New Arrivals</Link>
                <Link href="#bestsellers" onClick={() => setMobileOpen(false)}>Bestsellers</Link>
                <Link href="#about" onClick={() => setMobileOpen(false)}>Our Story</Link>
                <Link href="#contact" onClick={() => setMobileOpen(false)}>Contact</Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
