"use client";

import { motion } from "framer-motion";
import Stars from "@/components/Stars";
import { testimonials } from "@/lib/products";

export default function Testimonials() {
  return (
    <section className="bg-[#0f0e0c] py-20 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="mb-3 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">Loved & Trusted</span>
          <h2 className="font-serif text-4xl md:text-5xl">Kind Words from Our Circle</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-sm border border-white/10 bg-white/[0.03] p-6 backdrop-blur"
            >
              <Stars rating={t.rating} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/80">“{t.text}”</p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10">
                  <img src={t.photo} alt={t.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="font-serif text-sm">{t.name}</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/50">{t.location}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
