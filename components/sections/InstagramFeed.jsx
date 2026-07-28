import { Instagram } from "lucide-react";
import { instagramFeed } from "@/lib/products";
import { brand } from "@/lib/config";

export default function InstagramFeed() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-3 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">@{brand.logoText.toLowerCase()}</span>
          <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">Follow Our Journey</h2>
          <p className="mt-3 text-sm text-neutral-500">Tag us for a chance to be featured.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {instagramFeed.map((src, i) => (
            <a
              key={i}
              href={brand.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-square overflow-hidden bg-neutral-100"
            >
              <img src={src} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                <Instagram className="text-white" size={24} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
