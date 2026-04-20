import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Teqotic Crafts — Luxury Indian Handicrafts",
  description:
    "Export-quality handcrafted goods from 200+ master artisans across India. Woodwork, textiles, pottery, and decor for the discerning collector and interior designer.",
  keywords: "Indian handicrafts, luxury crafts, handmade furniture, export quality, Jaipur artisans, woodwork, pottery, textiles",
  openGraph: {
    title: "Teqotic Crafts — Luxury Indian Handicrafts",
    description: "Export-quality handcrafted goods from 200+ master artisans across India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Chatbot />
        </CartProvider>
      </body>
    </html>
  );
}
