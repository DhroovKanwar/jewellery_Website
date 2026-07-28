"use client";

import { motion } from "framer-motion";
import { brand } from "@/lib/config";

export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[4/5] overflow-hidden rounded-sm"
        >
          <img src={brand.about.image} alt="Our story" className="h-full w-full object-cover" />
          <div className="absolute -bottom-4 -right-4 hidden h-32 w-32 rounded-sm border-2 border-[#c9a24a] md:block" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-3 block text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">Our Story</span>
          <h2 className="font-serif text-4xl leading-tight text-neutral-900 md:text-5xl">{brand.about.heading}</h2>
          <p className="mt-6 text-base leading-relaxed text-neutral-600">{brand.about.body}</p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-neutral-100 pt-8 sm:grid-cols-4">
            {brand.about.stats.map((s, i) => (
              <div key={i}>
                <div className="font-serif text-3xl text-[#c9a24a]">{s.value}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-neutral-500">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
