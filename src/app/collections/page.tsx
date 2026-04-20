"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { products, categories, formatPrice } from "@/lib/products";

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [sort, setSort] = useState("featured");

  const filtered = products
    .filter((p) => activeCategory === "ALL" || p.category === activeCategory)
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <>
      {/* Page Header */}
      <div
        style={{
          background: "#F3EEE6",
          paddingTop: "120px",
          paddingBottom: "52px",
          textAlign: "center",
          borderBottom: "1px solid #E8E0D4",
        }}
      >
        <p className="label-gold" style={{ marginBottom: "12px" }}>
          Home / Collections
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(32px, 5vw, 56px)", color: "#1A1510", fontWeight: 300 }}>
          Our Collections
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, marginTop: "12px" }}>
          Handcrafted excellence from 200+ master artisans across India
        </p>
      </div>

      {/* Filter Bar */}
      <div
        style={{
          background: "#FFFFFF",
          borderBottom: "1px solid #E8E0D4",
          position: "sticky",
          top: "72px",
          zIndex: 40,
        }}
      >
        <div className="container" style={{ paddingTop: "0", paddingBottom: "0" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              padding: "14px 0",
            }}
          >
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E", fontWeight: 300, flexShrink: 0 }}>
              {filtered.length} pieces
            </p>

            {/* Category filters — scrollable on mobile */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px", overflowX: "auto", flex: 1, justifyContent: "center" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "10px",
                    letterSpacing: "2px",
                    fontWeight: activeCategory === cat ? 500 : 400,
                    color: activeCategory === cat ? "#1A1510" : "#6B5E4E",
                    borderBottom: activeCategory === cat ? "2px solid #B8943F" : "2px solid transparent",
                    padding: "8px 10px",
                    background: "transparent",
                    border: "none",
                    borderBottom: activeCategory === cat ? "2px solid #B8943F" : "2px solid transparent",
                    borderStyle: "solid",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                    lineHeight: 1,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "11px",
                  color: "#1A1510",
                  border: "1px solid #E8E0D4",
                  borderStyle: "solid",
                  padding: "8px 32px 8px 12px",
                  background: "transparent",
                  cursor: "pointer",
                  outline: "none",
                  appearance: "none",
                  letterSpacing: "1px",
                }}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
              </select>
              <ChevronDown
                size={12}
                style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#6B5E4E", pointerEvents: "none" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="section-pad" style={{ background: "#FDFAF5" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px",
            }}
            className="sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.3) }}
              >
                <Link
                  href={`/collections/${product.id}`}
                  className="block group"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #E8E0D4",
                    borderStyle: "solid",
                    textDecoration: "none",
                    display: "block",
                    transition: "box-shadow 0.25s ease",
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      aspectRatio: "4/3",
                      background: product.imageColor,
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      style={{ objectFit: "cover", transition: "transform 0.45s ease" }}
                      className="group-hover:scale-105"
                      unoptimized
                    />
                    <div
                      className="group-hover:opacity-100"
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "rgba(26,21,16,0.28)",
                        display: "flex",
                        alignItems: "flex-end",
                        padding: "14px",
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                      }}
                    >
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", color: "#FDFAF5", letterSpacing: "2px", fontWeight: 500 }}>
                        VIEW DETAILS →
                      </span>
                    </div>
                  </div>
                  {/* Info */}
                  <div style={{ padding: "18px" }}>
                    <p className="label-gold" style={{ fontSize: "9px", marginBottom: "8px" }}>{product.category}</p>
                    <p className="serif" style={{ fontSize: "18px", color: "#1A1510", marginBottom: "6px", lineHeight: 1.2 }}>
                      {product.name}
                    </p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E", fontWeight: 300, marginBottom: "10px" }}>
                      {product.origin}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#1A1510", fontWeight: 500 }}>
                        {formatPrice(product.price)}
                      </p>
                      <span
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "10px",
                          color: "#B8943F",
                          letterSpacing: "1px",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          fontWeight: 500,
                        }}
                      >
                        VIEW <ArrowRight size={10} strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E" }}>
                No pieces found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
