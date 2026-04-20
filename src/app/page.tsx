"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { getFeaturedProducts, formatPrice } from "@/lib/products";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: "easeOut", delay },
});

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* ─── HERO ─── */}
      <section
        style={{
          background: "#FDFAF5",
          minHeight: "100vh",
          paddingTop: "72px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
          }}
          className="flex-col md:flex-row"
        >
          {/* Left — Hero Image (hidden on mobile, shown on md+) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="hidden md:flex"
            style={{
              width: "50%",
              minHeight: "calc(100vh - 72px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Image
              src="https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1200&q=85&fit=crop"
              alt="Indian artisan at work in Jaipur workshop"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              priority
              unoptimized
            />
            {/* Subtle dark overlay */}
            <div style={{ position: "absolute", inset: 0, background: "rgba(26,21,16,0.22)" }} />
            {/* Caption badge */}
            <div
              style={{
                position: "absolute",
                bottom: 40,
                left: 40,
                background: "rgba(253,250,245,0.92)",
                padding: "16px 20px",
                borderLeft: "3px solid #B8943F",
              }}
            >
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", color: "#B8943F", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 500 }}>
                Est. 1994 · Jaipur, India
              </p>
            </div>
          </motion.div>

          {/* Right — Content */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "60px 40px",
            }}
            className="md:px-16 lg:px-20"
          >
            <motion.p {...fadeUp(0.1)} className="label-gold" style={{ marginBottom: "20px" }}>
              Handcrafted · Export Quality · Est. 1994
            </motion.p>

            <motion.h1
              {...fadeUp(0.2)}
              className="serif"
              style={{
                fontSize: "clamp(38px, 6vw, 64px)",
                color: "#1A1510",
                fontWeight: 300,
                lineHeight: 1.12,
                marginBottom: "20px",
                maxWidth: "520px",
              }}
            >
              Crafted with Tradition,
              <br />
              Designed for Luxury.
            </motion.h1>

            <motion.span {...fadeUp(0.25)} className="gold-line" style={{ marginBottom: "24px" }} />

            <motion.p
              {...fadeUp(0.3)}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                color: "#6B5E4E",
                fontWeight: 300,
                lineHeight: 1.8,
                marginBottom: "40px",
                maxWidth: "420px",
              }}
            >
              Export-quality handcrafted goods for the discerning collector and interior designer. Each piece, a singular work of art.
            </motion.p>

            <motion.div {...fadeUp(0.36)} style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/collections" className="btn-primary">
                Explore Collection <ArrowRight size={14} strokeWidth={2} />
              </Link>
              <Link href="/about" className="btn-outline">
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAND ─── */}
      <section style={{ background: "#F3EEE6", borderTop: "1px solid #E8E0D4", borderBottom: "1px solid #E8E0D4" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 0,
            }}
            className="md:grid-cols-4"
          >
            {[
              { num: "30+", label: "Years of Excellence" },
              { num: "200+", label: "Master Artisans" },
              { num: "35+", label: "Countries Exported" },
              { num: "5,000+", label: "Pieces Crafted" },
            ].map((stat, i) => (
              <motion.div
                key={stat.num}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  textAlign: "center",
                  padding: "28px 16px",
                  borderRight: i % 2 === 0 ? "1px solid #E8E0D4" : "none",
                  borderBottom: i < 2 ? "1px solid #E8E0D4" : "none",
                }}
                className="md:border-b-0 md:border-r"
              >
                <p className="serif" style={{ fontSize: "34px", color: "#B8943F", fontWeight: 400, lineHeight: 1 }}>
                  {stat.num}
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#6B5E4E", marginTop: "6px", letterSpacing: "0.5px" }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <p className="label-gold" style={{ marginBottom: "12px" }}>FEATURED CREATIONS</p>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 4vw, 42px)", color: "#1A1510" }}>Our Finest Work</h2>
            <span className="gold-line" style={{ margin: "16px auto 0" }} />
          </motion.div>

          {/* Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px",
            }}
            className="lg:grid-cols-4"
          >
            {featured.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <Link href={`/collections/${product.id}`} className="block group" style={{ textDecoration: "none" }}>
                  {/* Image */}
                  <div
                    style={{
                      aspectRatio: "4/3",
                      background: product.imageColor,
                      marginBottom: "14px",
                      position: "relative",
                      overflow: "hidden",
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
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "rgba(26,21,16,0.32)",
                        display: "flex",
                        alignItems: "flex-end",
                        padding: "12px",
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                      }}
                      className="group-hover:opacity-100"
                    >
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", color: "#FDFAF5", letterSpacing: "2px", fontWeight: 500 }}>
                        VIEW →
                      </span>
                    </div>
                  </div>
                  {/* Info */}
                  <p className="label-gold" style={{ fontSize: "9px", marginBottom: "6px" }}>{product.category}</p>
                  <p className="serif" style={{ fontSize: "18px", color: "#1A1510", marginBottom: "6px", lineHeight: 1.25 }}>{product.name}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#1A1510", fontWeight: 500 }}>
                    {formatPrice(product.price)}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="/collections" className="btn-outline">
              View All Collections <ArrowRight size={14} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── BRAND STORY ─── */}
      <section className="section-pad" style={{ background: "#FDFAF5" }}>
        <div className="container">
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: "48px", alignItems: "center" }}
            className="md:grid-cols-2"
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{
                aspectRatio: "4/5",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85&fit=crop"
                alt="Artisan crafting pottery in Rajasthan workshop"
                fill
                style={{ objectFit: "cover", objectPosition: "center top" }}
                unoptimized
              />
              <div style={{ position: "absolute", inset: 0, background: "rgba(26,21,16,0.18)" }} />
              <div
                style={{
                  position: "absolute",
                  bottom: 24,
                  left: 24,
                  background: "rgba(253,250,245,0.88)",
                  padding: "10px 16px",
                  borderLeft: "3px solid #B8943F",
                }}
              >
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", color: "#B8943F", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 500 }}>
                  Workshop · 1994
                </span>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="label-gold" style={{ marginBottom: "16px" }}>OUR HERITAGE</p>
              <h2 className="serif" style={{ fontSize: "clamp(28px, 3.5vw, 40px)", color: "#1A1510", marginBottom: "16px", lineHeight: 1.2 }}>
                A Legacy Born in<br />Rajasthan
              </h2>
              <span className="gold-line" style={{ marginBottom: "24px" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.85, marginBottom: "16px" }}>
                Founded in 1994 in Jaipur by master craftsman Rajan Mehra, Teqotic Crafts began with five artisans and a vision to preserve India's finest craft traditions.
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.85, marginBottom: "36px" }}>
                Today, we collaborate with 200+ master artisans across 8 states, exporting to interior designers, galleries, and collectors in 35+ countries.
              </p>
              <Link href="/about" className="btn-outline" style={{ display: "inline-flex" }}>
                Discover Our Story <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES ─── */}
      <section className="section-pad" style={{ background: "#F3EEE6" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: "40px" }}
          >
            <p className="label-gold" style={{ marginBottom: "12px" }}>SHOP BY CRAFT</p>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 4vw, 42px)", color: "#1A1510" }}>Explore Categories</h2>
          </motion.div>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}
            className="md:grid-cols-4"
          >
            {[
              { name: "Woodwork",   label: "38 pieces", color: "#C4A882", img: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=80&fit=crop" },
              { name: "Textiles",   label: "24 pieces", color: "#D4C4A8", img: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=600&q=80&fit=crop" },
              { name: "Pottery",    label: "19 pieces", color: "#C07850", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80&fit=crop" },
              { name: "Decor & Art",label: "31 pieces", color: "#C9A84C", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80&fit=crop" },
            ].map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link href="/collections" className="block group" style={{ textDecoration: "none" }}>
                  <div
                    style={{
                      aspectRatio: "1/1",
                      background: cat.color,
                      marginBottom: "10px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={cat.img}
                      alt={cat.name}
                      fill
                      style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
                      className="group-hover:scale-105"
                      unoptimized
                    />
                    <div style={{ position: "absolute", inset: 0, background: "rgba(26,21,16,0.15)", transition: "background 0.3s ease" }} className="group-hover:bg-black/30" />
                  </div>
                  <p className="serif" style={{ fontSize: "20px", color: "#1A1510", textAlign: "center" }}>{cat.name}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F", textAlign: "center", marginTop: "4px" }}>{cat.label}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIAL ─── */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}
          >
            <p className="serif" style={{ fontSize: "72px", color: "#B8943F", lineHeight: 0.7, marginBottom: "28px", opacity: 0.45 }}>&ldquo;</p>
            <p className="serif" style={{ fontSize: "clamp(18px, 2.4vw, 24px)", color: "#1A1510", fontWeight: 300, fontStyle: "italic", lineHeight: 1.65, marginBottom: "28px" }}>
              Every piece from Teqotic Crafts feels like owning a fragment of history. The craftsmanship is exceptional — I've specified their work in three luxury hotel projects.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "16px" }}>
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={13} style={{ fill: "#B8943F", color: "#B8943F" }} />)}
            </div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E", letterSpacing: "1px" }}>
              — Sarah Mitchell, Interior Designer, London
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA DARK ─── */}
      <section className="section-pad" style={{ background: "#1A1510" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
          >
            <p className="label-gold" style={{ marginBottom: "20px" }}>BESPOKE COMMISSIONS</p>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "#FDFAF5", fontWeight: 300, marginBottom: "20px", lineHeight: 1.2 }}>
              Commission Your Masterpiece
            </h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "rgba(253,250,245,0.6)", fontWeight: 300, lineHeight: 1.8, marginBottom: "40px" }}>
              Work directly with our master artisans to create a bespoke piece tailored to your vision, space, and story.
            </p>
            <Link href="/contact" className="btn-gold">
              Start Your Commission <ArrowRight size={14} strokeWidth={2} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
