"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { brand } from "@/lib/config";

export default function Hero() {
  const slides = brand.hero;
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const s = slides[i];

  return (
    <section className="relative mt-[92px] h-[85vh] min-h-[560px] w-full overflow-hidden bg-neutral-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-10">
        <motion.div
          key={`text-${i}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl text-white"
        >
          <div className="mb-4 inline-block border-b border-[#c9a24a] pb-1 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">
            {s.eyebrow}
          </div>
          <h1 className="font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl">{s.title}</h1>
          <p className="mt-5 max-w-md text-base text-white/85 md:text-lg">{s.subtitle}</p>
          <a
            href={s.href}
            className="group mt-8 inline-flex items-center gap-3 rounded-sm bg-[#c9a24a] px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-neutral-900"
          >
            {s.cta}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-between px-6 md:px-10">
        <div className="flex gap-2">
          {slides.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className={`h-[2px] transition-all ${k === i ? "w-10 bg-[#c9a24a]" : "w-6 bg-white/50"}`}
              aria-label={`Slide ${k + 1}`}
            />
          ))}
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            onClick={() => setI((i - 1 + slides.length) % slides.length)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-neutral-900"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setI((i + 1) % slides.length)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-neutral-900"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
