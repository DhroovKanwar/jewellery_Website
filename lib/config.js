// ============================================================
// BRAND CONFIG — Edit this file to rebrand the entire site.
// ============================================================

export const brand = {
  name: "Aurelune",
  tagline: "Timeless Jewellery, Handcrafted for You",
  logoText: "AURELUNE",
  logoMark: "A", // Single letter used as the mark
  currency: "₹",
  contact: {
    phone: "+91 98765 43210",
    whatsapp: "919876543210", // digits only, no +
    email: "hello@aurelune.example",
    address: "12 Marine Drive, Mumbai 400020, India",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    pinterest: "https://pinterest.com",
    youtube: "https://youtube.com",
  },
  hero: [
    {
      eyebrow: "NEW COLLECTION",
      title: "The Solaire Edit",
      subtitle: "Radiant 18K gold pieces that catch every light.",
      cta: "Shop the Edit",
      href: "#shop",
      image: "https://images.unsplash.com/photo-1611540497578-4cb17aa00718",
    },
    {
      eyebrow: "HANDCRAFTED",
      title: "Whispers of Rose Gold",
      subtitle: "Delicate silhouettes, deeply personal stories.",
      cta: "Discover Rose",
      href: "#shop",
      image: "https://images.pexels.com/photos/32610505/pexels-photo-32610505.jpeg",
    },
    {
      eyebrow: "BRIDAL 2025",
      title: "For Forever, and a Day",
      subtitle: "Heirloom-quality bridal sets, made to be passed on.",
      cta: "Explore Bridal",
      href: "#shop",
      image: "https://images.unsplash.com/photo-1583095880514-777b51b6c771",
    },
  ],
  about: {
    heading: "A House Built on Craft",
    body: "Founded on the belief that jewellery is a language of memory, Aurelune is a modern atelier of goldsmiths, designers, and gem-cutters. Every piece is hand-finished in our Mumbai workshop using ethically sourced 18K gold and lab-graded stones — designed to be loved daily, and inherited someday.",
    image: "https://cdn.pixabay.com/photo/2022/08/22/12/11/beauty-7403551_1280.jpg",
    stats: [
      { label: "Years of Craft", value: "25+" },
      { label: "Artisans", value: "40" },
      { label: "Happy Clients", value: "12k" },
      { label: "Countries", value: "18" },
    ],
  },
  newsletter: {
    heading: "Join the Aurelune Circle",
    subheading: "Sign up and enjoy 10% off your first order, plus early access to new drops.",
    incentive: "10% OFF",
  },
  policies: [
    { label: "Privacy Policy", href: "#" },
    { label: "Returns & Refunds", href: "#" },
    { label: "Shipping & Delivery", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Craftsmanship", href: "#about" },
    { label: "Store Locator", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
};

// Category structure (drives Navbar mega-menu and filters)
export const categories = [
  {
    slug: "bracelets",
    label: "Bracelets",
    blurb: "Cuffs, chains & tennis bracelets",
    image: "https://cdn.pixabay.com/photo/2015/05/31/14/57/bracelet-792047_1280.jpg",
  },
  {
    slug: "pendants",
    label: "Pendants",
    blurb: "Solo statements, worn close",
    image: "https://cdn.pixabay.com/photo/2017/03/16/16/46/necklace-2149668_1280.jpg",
  },
  {
    slug: "rings",
    label: "Rings",
    blurb: "Solitaires, bands & signet",
    image: "https://cdn.pixabay.com/photo/2017/12/20/17/26/ring-3030338_1280.jpg",
  },
  {
    slug: "earrings",
    label: "Earrings",
    blurb: "Studs, hoops & drops",
    image: "https://cdn.pixabay.com/photo/2017/10/29/20/27/earrings-2900740_640.jpg",
  },
  {
    slug: "necklaces",
    label: "Necklaces",
    blurb: "Chokers, chains & layered",
    image: "https://cdn.pixabay.com/photo/2018/03/04/15/57/ornament-3198384_1280.jpg",
  },
  {
    slug: "gifts",
    label: "Gift Ideas",
    blurb: "Curated with love",
    image: "https://cdn.pixabay.com/photo/2016/11/08/12/49/wedding-gifts-1808235_1280.jpg",
  },
];
