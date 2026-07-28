"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/lib/config";

export default function CategoryStrip() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-3 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">Shop by Category</span>
          <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">Curated Collections</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href="#shop" className="group block">
                <div className="relative aspect-square overflow-hidden rounded-full bg-[#faf6ee]">
                  <img
                    src={c.image}
                    alt={c.label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="mt-3 text-center font-serif text-sm text-neutral-900 group-hover:text-[#c9a24a]">{c.label}</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
