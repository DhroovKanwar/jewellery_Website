"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Heart, ShoppingBag, Truck, RefreshCw, ShieldCheck, Plus, Minus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import Stars from "@/components/Stars";
import { getProductById, getRelated, testimonials } from "@/lib/products";
import { useStore, formatPrice } from "@/lib/store";
import { brand } from "@/lib/config";

export default function ProductPage() {
  const params = useParams();
  const id = params?.id;
  const product = getProductById(id);
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const { addToCart, toggleWish, inWishlist } = useStore();

  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="mx-auto max-w-4xl px-6 pt-40 text-center">
          <h1 className="font-serif text-3xl">Product not found</h1>
          <Link href="/" className="mt-4 inline-block text-sm text-[#c9a24a]">Back to shop</Link>
        </div>
        <Footer />
      </main>
    );
  }

  const onSale = !!product.salePrice;
  const priceNow = product.salePrice ?? product.price;
  const related = getRelated(product.id);
  const wished = inWishlist(product.id);

  const handleMouseMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-[130px] md:px-10">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900">Home</Link>
          <ChevronRight size={12} />
          <Link href="/#shop" className="hover:text-neutral-900">Shop</Link>
          <ChevronRight size={12} />
          <span className="capitalize">{product.category}</span>
          <ChevronRight size={12} />
          <span className="text-neutral-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div className="flex flex-col-reverse gap-4 md:flex-row">
            <div className="flex gap-3 md:flex-col">
              {product.images.map((im, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`h-20 w-20 overflow-hidden rounded-sm border ${imgIdx === i ? "border-[#c9a24a]" : "border-neutral-200"}`}
                >
                  <img src={im} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div
              className="relative aspect-[4/5] flex-1 overflow-hidden rounded-sm bg-neutral-100"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[imgIdx]}
                alt={product.name}
                className={`h-full w-full object-cover transition-transform duration-300 ${zoom ? "scale-150" : "scale-100"}`}
                style={zoom ? { transformOrigin: `${pos.x}% ${pos.y}%` } : undefined}
              />
              {onSale ? (
                <span className="absolute left-4 top-4 rounded-sm bg-[#8b1e3f] px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white">
                  Sale
                </span>
              ) : null}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a24a]">{product.category}</div>
            <h1 className="mt-2 font-serif text-4xl leading-tight text-neutral-900 md:text-5xl">{product.name}</h1>

            <div className="mt-3 flex items-center gap-3">
              <Stars rating={product.rating} showValue />
              <span className="text-xs text-neutral-500">({product.reviews} reviews)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-serif text-3xl text-neutral-900">{formatPrice(priceNow)}</span>
              {onSale ? (
                <>
                  <span className="text-neutral-400 line-through">{formatPrice(product.price)}</span>
                  <span className="rounded-sm bg-[#8b1e3f]/10 px-2 py-0.5 text-xs font-medium text-[#8b1e3f]">
                    Save {formatPrice(product.price - product.salePrice)}
                  </span>
                </>
              ) : null}
            </div>

            <p className="mt-6 leading-relaxed text-neutral-600">{product.description}</p>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex items-center rounded-sm border border-neutral-200">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center hover:bg-neutral-50">
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="grid h-11 w-11 place-items-center hover:bg-neutral-50">
                  <Plus size={14} />
                </button>
              </div>
              <button
                onClick={() => addToCart(product.id, qty)}
                className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-neutral-900 py-3.5 text-xs uppercase tracking-widest text-white transition hover:bg-[#c9a24a]"
              >
                <ShoppingBag size={14} /> Add to Bag
              </button>
              <button
                onClick={() => toggleWish(product.id)}
                className={`grid h-[46px] w-[46px] place-items-center rounded-sm border ${wished ? "border-[#c9a24a] bg-[#c9a24a]/10 text-[#c9a24a]" : "border-neutral-200 text-neutral-700"}`}
                aria-label="Wishlist"
              >
                <Heart size={16} className={wished ? "fill-[#c9a24a]" : ""} />
              </button>
            </div>

            <a
              href={`https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(`Hi ${brand.name}! I'd like more info about ${product.name}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm border border-[#25D366] bg-white py-3 text-xs uppercase tracking-widest text-[#25D366] transition hover:bg-[#25D366] hover:text-white"
            >
              Chat on WhatsApp
            </a>

            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-neutral-100 pt-6">
              {[
                { icon: Truck, label: "Free shipping" },
                { icon: RefreshCw, label: "30-day returns" },
                { icon: ShieldCheck, label: "BIS certified" },
              ].map((f, i) => (
                <div key={i} className="flex flex-col items-center gap-2 text-center">
                  <f.icon size={18} className="text-[#c9a24a]" />
                  <span className="text-[11px] uppercase tracking-widest text-neutral-600">{f.label}</span>
                </div>
              ))}
            </div>

            {/* Reviews */}
            <div className="mt-12 border-t border-neutral-100 pt-8">
              <h3 className="font-serif text-2xl text-neutral-900">Reviews</h3>
              <div className="mt-4 space-y-4">
                {testimonials.slice(0, 2).map((t) => (
                  <div key={t.id} className="rounded-sm border border-neutral-100 p-4">
                    <div className="flex items-center justify-between">
                      <div className="font-serif text-sm">{t.name}</div>
                      <Stars rating={t.rating} />
                    </div>
                    <p className="mt-2 text-sm text-neutral-600">“{t.text}”</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 ? (
          <section className="mt-24 border-t border-neutral-100 pt-16">
            <div className="mb-8 flex flex-col items-center text-center">
              <span className="mb-2 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">You may also love</span>
              <h2 className="font-serif text-3xl md:text-4xl">Related Pieces</h2>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <div className="mt-24">
        <Footer />
      </div>
      <WhatsAppButton productName={product.name} />
    </main>
  );
}
