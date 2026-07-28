"use client";

import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { brand } from "@/lib/config";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setTimeout(() => {
      setEmail("");
      setDone(false);
    }, 3500);
  };

  return (
    <section className="relative overflow-hidden bg-[#faf6ee] py-20">
      <div className="absolute -left-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#c9a24a]/10 blur-3xl" />
      <div className="absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#b76e79]/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
        <div className="mb-4 inline-block rounded-full bg-white px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-[#c9a24a] shadow-sm">
          {brand.newsletter.incentive} first order
        </div>
        <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">{brand.newsletter.heading}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-neutral-600">{brand.newsletter.subheading}</p>

        <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-sm border border-neutral-200 bg-white p-1.5 shadow-sm">
          <div className="pl-3 text-neutral-400"><Mail size={16} /></div>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-neutral-400"
          />
          <button className="flex items-center gap-2 rounded-sm bg-neutral-900 px-4 py-2.5 text-xs uppercase tracking-widest text-white transition hover:bg-[#c9a24a]">
            {done ? "Thanks!" : "Subscribe"}
            <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </section>
  );
}
