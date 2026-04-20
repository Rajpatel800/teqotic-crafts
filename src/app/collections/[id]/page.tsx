"use client";

import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Heart, ArrowRight, Minus, Plus, ShoppingBag } from "lucide-react";
import { getProductById, getRelatedProducts, formatPrice } from "@/lib/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProductById(params.id as string);
  const { addItem } = useCart();

  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [wishlist, setWishlist] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) return notFound();

  const related = getRelatedProducts(product);

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, price: product.price, imageColor: product.imageColor });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const thumbVariants = [
    { opacity: 1, scale: 1 },
    { opacity: 0.85, scale: 0.98 },
    { opacity: 0.7, scale: 0.96 },
    { opacity: 0.9, scale: 0.99 },
  ];

  return (
    <>
      <div style={{ paddingTop: "72px", background: "#FDFAF5" }}>
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F" }}>
            <Link href="/" style={{ color: "#B8943F", textDecoration: "none" }}>Home</Link>
            {" / "}
            <Link href="/collections" style={{ color: "#B8943F", textDecoration: "none" }}>Collections</Link>
            {" / "}
            <Link href="/collections" style={{ color: "#B8943F", textDecoration: "none" }}>{product.category}</Link>
            {" / "}
            <span style={{ color: "#6B5E4E" }}>{product.name}</span>
          </p>
        </div>

        {/* Product Section */}
        <section style={{ background: "#FFFFFF", padding: "40px 0 60px" }}>
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {/* LEFT: Images */}
              <div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={activeThumb}
                  style={{
                    aspectRatio: "4/3",
                    background: product.imageColor,
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ...thumbVariants[activeThumb],
                  }}
                >
                  <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "18px", color: "rgba(255,255,255,0.5)", letterSpacing: "4px" }}>
                    {product.name}
                  </span>
                </motion.div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
                  {[0, 1, 2, 3].map((i) => (
                    <button
                      key={i}
                      onClick={() => setActiveThumb(i)}
                      style={{
                        aspectRatio: "1/1",
                        background: product.imageColor,
                        border: "2px solid",
                        borderStyle: "solid",
                        borderColor: activeThumb === i ? "#B8943F" : "transparent",
                        cursor: "pointer",
                        opacity: activeThumb === i ? 1 : 0.55,
                        transition: "all 0.2s",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* RIGHT: Info */}
              <div>
                <p className="label-gold" style={{ marginBottom: "12px" }}>{product.category}</p>
                <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", color: "#1A1510", fontWeight: 300, marginBottom: "16px", lineHeight: 1.2 }}>
                  {product.name}
                </h1>
                <span className="gold-line" style={{ marginBottom: "20px" }} />

                <p className="serif" style={{ fontSize: "26px", color: "#1A1510", fontWeight: 400, marginBottom: "6px" }}>
                  {formatPrice(product.price)}
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E", fontWeight: 300, marginBottom: "16px" }}>
                  Inclusive of taxes · Free shipping above ₹10,000
                </p>

                {/* Stars */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={12} style={{ fill: s < product.rating ? "#B8943F" : "transparent", color: "#B8943F" }} />
                    ))}
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E" }}>
                    ({product.reviewCount} verified reviews)
                  </p>
                </div>

                {/* Divider */}
                <div style={{ borderTop: "1px solid #E8E0D4", borderStyle: "solid", margin: "20px 0" }} />

                {/* Description */}
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.8, marginBottom: "24px" }}>
                  {product.description}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-6">
                  {[
                    ["MATERIAL", product.material],
                    ["ORIGIN", product.origin],
                    ["DIMENSIONS", product.dimensions],
                    ["FINISH", product.finish],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <p className="label-gold" style={{ fontSize: "9px", marginBottom: "4px" }}>{label}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#1A1510", fontWeight: 300, lineHeight: 1.4 }}>{val}</p>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: "1px solid #E8E0D4", borderStyle: "solid", margin: "20px 0" }} />

                {/* Quantity */}
                <div style={{ marginBottom: "20px" }}>
                  <p className="label-gold" style={{ fontSize: "9px", marginBottom: "10px" }}>QUANTITY</p>
                  <div style={{ display: "inline-flex", alignItems: "center", border: "2px solid #E8E0D4", borderStyle: "solid" }}>
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      style={{ width: "44px", height: "44px", background: "transparent", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                    >
                      <Minus size={14} strokeWidth={2} style={{ color: "#1A1510" }} />
                    </button>
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "15px",
                        fontWeight: 500,
                        color: "#1A1510",
                        width: "48px",
                        textAlign: "center",
                        borderLeft: "1px solid #E8E0D4",
                        borderRight: "1px solid #E8E0D4",
                        borderStyle: "solid",
                        height: "44px",
                        lineHeight: "44px",
                        display: "inline-block",
                      }}
                    >
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      style={{ width: "44px", height: "44px", background: "transparent", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                    >
                      <Plus size={14} strokeWidth={2} style={{ color: "#1A1510" }} />
                    </button>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={handleAddToCart}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    background: addedToCart ? "#B8943F" : "#1A1510",
                    borderColor: addedToCart ? "#B8943F" : "#1A1510",
                    height: "56px",
                    marginBottom: "12px",
                    transition: "background 0.3s, border-color 0.3s",
                    fontSize: "12px",
                  }}
                >
                  <ShoppingBag size={16} strokeWidth={1.5} />
                  {addedToCart ? "ADDED TO CART ✓" : "ADD TO CART"}
                </button>

                <button
                  onClick={() => setWishlist(!wishlist)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: "transparent",
                    border: "2px solid #E8E0D4",
                    borderStyle: "solid",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "11px",
                    letterSpacing: "1.5px",
                    color: wishlist ? "#B8943F" : "#6B5E4E",
                    cursor: "pointer",
                    height: "48px",
                    textTransform: "uppercase",
                    transition: "all 0.2s",
                  }}
                >
                  <Heart size={14} strokeWidth={1.5} style={{ fill: wishlist ? "#B8943F" : "transparent", color: wishlist ? "#B8943F" : "#6B5E4E" }} />
                  {wishlist ? "Saved to Wishlist" : "Add to Wishlist"}
                </button>

                <div style={{ borderTop: "1px solid #E8E0D4", borderStyle: "solid", marginTop: "20px", paddingTop: "20px" }}>
                  <p className="serif" style={{ fontSize: "15px", fontStyle: "italic", color: "#6B5E4E", lineHeight: 1.7 }}>
                    Each piece is unique — natural variations in grain, texture, and colour are a mark of authentic craftsmanship, not imperfection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Artisan Story */}
        <section style={{ background: "#F3EEE6", padding: "60px 0" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="label-gold" style={{ marginBottom: "12px" }}>THE ARTISAN'S STORY</p>
                <h2 className="serif" style={{ fontSize: "32px", color: "#1A1510", marginBottom: "16px" }}>
                  Crafted by Master Rajan Mehra
                </h2>
                <span className="gold-line" style={{ marginBottom: "20px" }} />
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.8, marginBottom: "16px" }}>
                  With over 35 years of experience in traditional woodcraft, Rajan Mehra has dedicated his life to preserving the ancient techniques of Jodhpur's carving tradition, passed to him by his father.
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.8 }}>
                  Each piece he creates is a conversation between the raw material and its maker — the wood guides the form as much as the chisel does.
                </p>
              </div>
              <div
                style={{
                  aspectRatio: "4/3",
                  background: "linear-gradient(135deg, #A08060, #6B4A2A)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "18px", color: "rgba(255,255,255,0.4)", letterSpacing: "3px" }}>
                  RAJAN MEHRA · ARTISAN
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section style={{ background: "#FFFFFF", padding: "60px 0" }}>
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="serif text-center" style={{ fontSize: "32px", color: "#1A1510", marginBottom: "40px" }}>
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/collections/${p.id}`} className="block group" style={{ textDecoration: "none" }}>
                  <div style={{ aspectRatio: "1/1", background: p.imageColor, marginBottom: "10px", overflow: "hidden", position: "relative" }}>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "rgba(26,21,16,0.15)" }} />
                  </div>
                  <p className="label-gold" style={{ fontSize: "9px", marginBottom: "4px" }}>{p.category}</p>
                  <p className="serif" style={{ fontSize: "16px", color: "#1A1510" }}>{p.name}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#B8943F" }}>{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
