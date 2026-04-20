"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const artisans = [
  { name: "Rajan Mehra", role: "MASTER WOODWORKER", years: "35 years · Jodhpur", quote: "The wood speaks, if you are willing to listen.", color: "#C4A882" },
  { name: "Priya Sharma", role: "MASTER WEAVER", years: "28 years · Varanasi", quote: "Each thread carries a prayer from the hands that spun it.", color: "#D4C4A8" },
  { name: "Karim Ansari", role: "MASTER POTTER", years: "22 years · Jaipur", quote: "Clay holds the memory of the earth. I only reveal it.", color: "#C07850" },
];

const timeline = [
  { year: "1994", event: "Founded in Jaipur by Rajan Mehra with 5 artisans." },
  { year: "2001", event: "Expanded to Varanasi to include silk weaving and textiles." },
  { year: "2008", event: "First international export — UK, France, and UAE." },
  { year: "2015", event: "Artisan Fellowship Program launched, supporting 50+ families." },
  { year: "2024", event: "200+ artisans, 35+ countries, 5,000+ pieces crafted." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div
        style={{
          background: "#F3EEE6",
          paddingTop: "120px",
          paddingBottom: "64px",
          textAlign: "center",
          borderBottom: "1px solid #E8E0D4",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="label-gold" style={{ marginBottom: "16px" }}>OUR STORY</p>
          <h1 className="serif" style={{ fontSize: "clamp(38px, 6vw, 62px)", color: "#1A1510", fontWeight: 300, lineHeight: 1.15 }}>
            Thirty Years of<br />Handcrafted Excellence
          </h1>
          <span className="gold-line" style={{ margin: "24px auto 0" }} />
        </motion.div>
      </div>

      {/* Brand Story */}
      <section style={{ background: "#FFFFFF", padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-16 items-start">
            {/* Text 60% */}
            <motion.div
              className="md:col-span-3"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="label-gold" style={{ marginBottom: "16px" }}>OUR HERITAGE</p>
              <h2 className="serif" style={{ fontSize: "clamp(28px, 3.5vw, 40px)", color: "#1A1510", marginBottom: "20px", lineHeight: 1.2 }}>
                A Legacy Born in the Heart of Rajasthan
              </h2>
              <span className="gold-line" style={{ marginBottom: "28px" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.9, marginBottom: "20px" }}>
                In 1994, master craftsman Rajan Mehra opened a small workshop on Amber Road, Jaipur, with a single vision: to create handcrafted objects worthy of being passed down through generations. He began with five artisans and a collection of hand tools inherited from his grandfather.
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.9, marginBottom: "20px" }}>
                Today, that vision has grown into a community of 200+ master artisans spanning 8 Indian states — from the forests of Jodhpur to the silk farms of Varanasi and the clay beds of Khurja.
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.9, marginBottom: "36px" }}>
                We export to interior designers, galleries, and private collectors in 35+ countries. Each piece leaves our studio with a certificate of authenticity and the artisan's name — because we believe you should know who made the things you treasure.
              </p>
              <Link
                href="/collections"
                className="flex items-center gap-2 transition-all hover:gap-3"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F", letterSpacing: "2px", textDecoration: "none", textTransform: "uppercase", display: "inline-flex" }}
              >
                EXPLORE COLLECTION <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </motion.div>

            {/* Stats 40% */}
            <motion.div
              className="md:col-span-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div
                style={{
                  aspectRatio: "4/5",
                  background: "linear-gradient(160deg, #C4A882, #8B6B45)",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "16px", color: "rgba(255,255,255,0.4)", letterSpacing: "3px" }}>
                  AMBER ROAD STUDIO
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { num: "30+", label: "Years of Excellence" },
                  { num: "200+", label: "Master Artisans" },
                  { num: "35+", label: "Countries" },
                  { num: "5,000+", label: "Pieces Crafted" },
                ].map((s) => (
                  <div
                    key={s.num}
                    style={{ background: "#FDFAF5", border: "1px solid #E8E0D4", padding: "16px", textAlign: "center" }}
                  >
                    <p className="serif" style={{ fontSize: "28px", color: "#B8943F" }}>{s.num}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#6B5E4E", fontWeight: 300 }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Artisan Spotlight */}
      <section style={{ background: "#FDFAF5", padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="label-gold" style={{ marginBottom: "12px" }}>OUR CRAFTSPEOPLE</p>
            <h2 className="serif" style={{ fontSize: "38px", color: "#1A1510" }}>The Hands Behind the Craft</h2>
            <span className="gold-line" style={{ margin: "16px auto 0" }} />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artisans.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{ background: "#FFFFFF", border: "1px solid #E8E0D4" }}
              >
                <div style={{ aspectRatio: "4/3", background: a.color }} />
                <div style={{ padding: "20px" }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#1A1510", fontWeight: 500, letterSpacing: "1px", marginBottom: "4px" }}>{a.name}</p>
                  <p className="label-gold" style={{ fontSize: "9px", marginBottom: "4px" }}>{a.role}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E", marginBottom: "12px" }}>{a.years}</p>
                  <p className="serif" style={{ fontSize: "16px", fontStyle: "italic", color: "#6B5E4E", lineHeight: 1.7 }}>"{a.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: "#F3EEE6", padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="label-gold" style={{ marginBottom: "12px" }}>OUR JOURNEY</p>
            <h2 className="serif" style={{ fontSize: "38px", color: "#1A1510" }}>Three Decades of Heritage</h2>
          </motion.div>

          <div className="space-y-0">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-8 items-start py-6"
                style={{ borderBottom: i < timeline.length - 1 ? "1px solid #E8E0D4" : "none" }}
              >
                <p className="serif flex-shrink-0" style={{ fontSize: "24px", color: "#B8943F", minWidth: "80px" }}>{t.year}</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.7 }}>{t.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "#FFFFFF", padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="serif" style={{ fontSize: "38px", color: "#1A1510" }}>Our Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Heritage Preservation", body: "Every technique we employ has roots stretching back centuries. We document, teach, and practice traditional methods that might otherwise be lost to industrialisation." },
              { title: "Artisan Welfare", body: "Our artisans receive fair wages, healthcare support, and access to training programs. Their welfare is not a policy — it is our founding principle." },
              { title: "Sustainable Luxury", body: "We source only from ethical suppliers: sustainably harvested wood, natural dyes, recycled metals, and clay from responsibly managed deposits." },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <span className="gold-line" style={{ marginBottom: "20px" }} />
                <h3 className="serif" style={{ fontSize: "24px", color: "#1A1510", marginBottom: "16px" }}>{v.title}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.8 }}>{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
