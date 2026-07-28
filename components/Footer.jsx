import Link from "next/link";
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from "lucide-react";
import { brand, categories } from "@/lib/config";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0f0e0c] text-white/85">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-4 md:px-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[#c9a24a] font-serif text-[#c9a24a]">{brand.logoMark}</span>
            <span className="font-serif text-lg tracking-[0.35em] text-white">{brand.logoText}</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{brand.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a href={brand.social.instagram} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 hover:border-[#c9a24a] hover:text-[#c9a24a]"><Instagram size={16} /></a>
            <a href={brand.social.facebook} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 hover:border-[#c9a24a] hover:text-[#c9a24a]"><Facebook size={16} /></a>
            <a href={brand.social.youtube} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 hover:border-[#c9a24a] hover:text-[#c9a24a]"><Youtube size={16} /></a>
          </div>
        </div>

        <div>
          <div className="mb-5 text-[11px] uppercase tracking-[0.3em] text-[#c9a24a]">Shop</div>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            {categories.map((c) => (
              <li key={c.slug}><Link href="/#shop" className="hover:text-[#c9a24a]">{c.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-5 text-[11px] uppercase tracking-[0.3em] text-[#c9a24a]">Company</div>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            {brand.company.map((c, i) => (
              <li key={i}><a href={c.href} className="hover:text-[#c9a24a]">{c.label}</a></li>
            ))}
          </ul>
          <div className="mb-3 mt-8 text-[11px] uppercase tracking-[0.3em] text-[#c9a24a]">Policies</div>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            {brand.policies.map((p, i) => (
              <li key={i}><a href={p.href} className="hover:text-[#c9a24a]">{p.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-5 text-[11px] uppercase tracking-[0.3em] text-[#c9a24a]">Contact</div>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 text-[#c9a24a]" /> {brand.contact.address}</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-[#c9a24a]" /> {brand.contact.phone}</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-[#c9a24a]" /> {brand.contact.email}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-white/50 md:flex-row md:px-10">
          <div>© {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span>Crafted with care in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
