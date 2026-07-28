import { Playfair_Display, Inter } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import CartDrawer from "@/components/CartDrawer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "Aurelune — Timeless Jewellery, Handcrafted",
  description: "A modern atelier of goldsmiths crafting heirloom-quality 18K gold jewellery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-white font-sans text-neutral-900 antialiased">
        <StoreProvider>
          {children}
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
