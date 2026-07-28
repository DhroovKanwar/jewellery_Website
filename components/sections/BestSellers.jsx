"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function BestSellers() {
  const scrollerRef = useRef(null);
  const items = products.filter((p) => p.tags.includes("bestseller")).slice(0, 6);

  const scroll = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section id="bestsellers" className="bg-[#faf7f2] py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col items-end justify-between gap-4 sm:flex-row">
          <div>
            <span className="mb-3 block text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">Loved by Many</span>
            <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">Bestsellers</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-neutral-300 text-neutral-700 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => scroll(1)} className="grid h-10 w-10 place-items-center rounded-full border border-neutral-300 text-neutral-700 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((p, idx) => (
            <div key={p.id} className="w-[70%] shrink-0 snap-start sm:w-[45%] md:w-[32%] lg:w-[24%]">
              <ProductCard product={p} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
