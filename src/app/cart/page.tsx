"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div
        style={{
          paddingTop: "72px",
          minHeight: "100vh",
          background: "#FDFAF5",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "140px 24px",
        }}
      >
        <ShoppingBag size={48} strokeWidth={1} style={{ color: "#E8E0D4", marginBottom: "24px" }} />
        <h2 className="serif" style={{ fontSize: "32px", color: "#1A1510", marginBottom: "12px" }}>Your cart is empty</h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", marginBottom: "32px" }}>
          Discover our handcrafted collections
        </p>
        <Link
          href="/collections"
          className="flex items-center gap-2"
          style={{
            background: "#1A1510",
            color: "#FDFAF5",
            fontFamily: "Inter, sans-serif",
            fontSize: "11px",
            letterSpacing: "2px",
            padding: "14px 28px",
            textDecoration: "none",
            textTransform: "uppercase",
          }}
        >
          EXPLORE COLLECTION <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "72px", minHeight: "100vh", background: "#FDFAF5" }}>
      <div
        style={{
          background: "#F3EEE6",
          padding: "48px 24px",
          textAlign: "center",
          borderBottom: "1px solid #E8E0D4",
        }}
      >
        <p className="label-gold" style={{ marginBottom: "8px" }}>REVIEW YOUR ORDER</p>
        <h1 className="serif" style={{ fontSize: "42px", color: "#1A1510", fontWeight: 300 }}>Your Cart</h1>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Items */}
          <div className="md:col-span-2">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex gap-5 py-6"
                style={{ borderBottom: "1px solid #E8E0D4" }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    flexShrink: 0,
                    background: item.imageColor,
                  }}
                />
                <div className="flex-1">
                  <p className="serif" style={{ fontSize: "18px", color: "#1A1510" }}>{item.name}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", marginTop: "4px" }}>
                    {formatPrice(item.price)} each
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center" style={{ border: "1px solid #E8E0D4" }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{ width: "32px", height: "32px", background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: "16px", color: "#1A1510" }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          width: "32px",
                          textAlign: "center",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "13px",
                          borderLeft: "1px solid #E8E0D4",
                          borderRight: "1px solid #E8E0D4",
                          lineHeight: "32px",
                          display: "inline-block",
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ width: "32px", height: "32px", background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: "16px", color: "#1A1510" }}
                      >
                        +
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#D1C5B2" }}>
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
                <p className="serif" style={{ fontSize: "18px", color: "#1A1510", flexShrink: 0 }}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </motion.div>
            ))}

            <button
              onClick={clearCart}
              style={{
                marginTop: "16px",
                fontFamily: "Inter, sans-serif",
                fontSize: "11px",
                color: "#6B5E4E",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                letterSpacing: "1px",
              }}
            >
              CLEAR CART
            </button>
          </div>

          {/* Summary */}
          <div>
            <div style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", padding: "28px" }}>
              <h3 className="serif" style={{ fontSize: "22px", color: "#1A1510", marginBottom: "20px" }}>Order Summary</h3>
              <div className="flex justify-between mb-3">
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E" }}>Subtotal</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#1A1510" }}>{formatPrice(total)}</p>
              </div>
              <div className="flex justify-between mb-3">
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E" }}>Shipping</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#B8943F" }}>
                  {total >= 10000 ? "Free" : formatPrice(499)}
                </p>
              </div>
              <div style={{ borderTop: "1px solid #E8E0D4", margin: "16px 0" }} />
              <div className="flex justify-between mb-6">
                <p className="serif" style={{ fontSize: "18px", color: "#1A1510" }}>Total</p>
                <p className="serif" style={{ fontSize: "18px", color: "#1A1510" }}>
                  {formatPrice(total < 10000 ? total + 499 : total)}
                </p>
              </div>
              <button
                className="w-full flex items-center justify-center gap-2 transition-opacity hover:opacity-80"
                style={{
                  background: "#B8943F",
                  color: "#1A1510",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  height: "52px",
                  textTransform: "uppercase",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                PROCEED TO CHECKOUT <ArrowRight size={14} strokeWidth={1.5} />
              </button>
              <p className="text-center mt-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#6B5E4E" }}>
                Free shipping on orders above ₹10,000
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
