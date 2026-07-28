import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function NewArrivals() {
  const items = products.filter((p) => p.newArrival).slice(0, 4);
  return (
    <section id="new-arrivals" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-3 text-[11px] uppercase tracking-[0.4em] text-[#c9a24a]">Just Dropped</span>
          <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">New Arrivals</h2>
          <p className="mt-3 max-w-lg text-sm text-neutral-500">The freshest pieces from our atelier — designed this season, made to last a lifetime.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {items.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
