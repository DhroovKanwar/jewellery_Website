"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import { useStore, formatPrice } from "@/lib/store";
import Stars from "@/components/Stars";

export default function ProductCard({ product, index = 0 }) {
  const { toggleWish, inWishlist, addToCart } = useStore();
  const wished = inWishlist(product.id);
  const onSale = !!product.salePrice;
  const discount = onSale ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.04 }}
      className="group relative flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-neutral-100">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          {product.images[1] ? (
            <img
              src={product.images[1]}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          ) : null}
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {onSale ? (
            <span className="rounded-sm bg-[#8b1e3f] px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white">
              -{discount}%
            </span>
          ) : null}
          {product.newArrival ? (
            <span className="rounded-sm bg-neutral-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white">
              New
            </span>
          ) : null}
        </div>

        {/* Wishlist */}
        <button
          aria-label="Toggle wishlist"
          onClick={() => toggleWish(product.id)}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:bg-white"
        >
          <Heart
            size={16}
            className={wished ? "fill-[#c9a24a] text-[#c9a24a]" : "text-neutral-700"}
          />
        </button>

        {/* Hover actions */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 gap-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => addToCart(product.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-neutral-900 px-3 py-2.5 text-xs font-medium uppercase tracking-widest text-white transition hover:bg-[#c9a24a]"
          >
            <ShoppingBag size={14} /> Add
          </button>
          <Link
            href={`/product/${product.id}`}
            className="grid h-[38px] w-[38px] place-items-center rounded-sm bg-white text-neutral-900 transition hover:bg-[#c9a24a] hover:text-white"
            aria-label="Quick view"
          >
            <Eye size={16} />
          </Link>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1">
        <Link href={`/product/${product.id}`} className="font-serif text-[15px] leading-tight text-neutral-900 hover:text-[#c9a24a]">
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-[11px] text-neutral-500">({product.reviews})</span>
        </div>
        <div className="mt-0.5 flex items-baseline gap-2">
          {onSale ? (
            <>
              <span className="text-[15px] font-medium text-neutral-900">{formatPrice(product.salePrice)}</span>
              <span className="text-[12px] text-neutral-400 line-through">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-[15px] font-medium text-neutral-900">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
