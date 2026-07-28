"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { categories } from "@/lib/config";

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "bestselling", label: "Best-selling" },
  { value: "price-asc", label: "Price — Low to High" },
  { value: "price-desc", label: "Price — High to Low" },
];

export default function ProductGridSection() {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(300000);
  const [showFilters, setShowFilters] = useState(false);

  const items = useMemo(() => {
    let out = products.filter((p) => (p.salePrice ?? p.price) <= maxPrice);
    if (cat !== "all") out = out.filter((p) => p.category === cat);
    switch (sort) {
      case "price-asc":
        out = [...out].sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case "price-desc":
        out = [...out].sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case "bestselling":
        out = [...out].sort((a, b) => b.reviews - a.reviews);
        break;
      case "newest":
      default:
        out = [...out].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return out;
  }, [cat, sort, maxPrice]);

  return (
    <section id="shop" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-3 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">The Collection</span>
          <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">Shop All Pieces</h2>
          <p className="mt-3 max-w-lg text-sm text-neutral-500">Discover our full range of handcrafted jewellery. Filter by category, price, and more to find pieces that feel like yours.</p>
        </div>

        {/* Category chips */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setCat("all")}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest transition ${
              cat === "all" ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-900"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setCat(c.slug)}
              className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest transition ${
                cat === c.slug ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-900"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mb-8 flex flex-col items-center justify-between gap-3 border-y border-neutral-100 py-4 sm:flex-row">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-800 hover:text-[#c9a24a]"
          >
            {showFilters ? <X size={14} /> : <SlidersHorizontal size={14} />}
            {showFilters ? "Hide filters" : "Show filters"}
          </button>
          <div className="text-xs text-neutral-500">{items.length} products</div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-neutral-500">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-sm border border-neutral-200 bg-white px-3 py-1.5 text-xs uppercase tracking-widest text-neutral-800 outline-none focus:border-[#c9a24a]"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {showFilters ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mb-8 overflow-hidden rounded-sm border border-neutral-100 bg-neutral-50 p-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-500">
                  Max price: ₹{maxPrice.toLocaleString("en-IN")}
                </label>
                <input
                  type="range"
                  min={10000}
                  max={300000}
                  step={5000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#c9a24a]"
                />
              </div>
            </div>
          </motion.div>
        ) : null}

        {/* Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>

        {items.length === 0 ? (
          <div className="py-20 text-center text-sm text-neutral-500">No products match your filters.</div>
        ) : null}
      </div>
    </section>
  );
}
