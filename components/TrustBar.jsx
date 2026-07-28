import { Truck, BadgeIndianRupee, RefreshCw, ShieldCheck } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Shipping", subtitle: "On all orders above ₹5,000" },
  { icon: BadgeIndianRupee, title: "Cash on Delivery", subtitle: "Available across India" },
  { icon: RefreshCw, title: "Easy 30-day Returns", subtitle: "No questions asked" },
  { icon: ShieldCheck, title: "BIS Hallmark Certified", subtitle: "Guaranteed premium quality" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-neutral-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 md:px-10">
        {items.map((it, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#c9a24a]/30 bg-[#faf6ee] text-[#c9a24a]">
              <it.icon size={20} />
            </div>
            <div>
              <div className="font-serif text-sm text-neutral-900">{it.title}</div>
              <div className="text-xs text-neutral-500">{it.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
