"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, ArrowRight, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "general",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    height: "44px",
    background: "#FDFAF5",
    border: "1px solid #E8E0D4",
    padding: "0 14px",
    fontFamily: "Inter, sans-serif",
    fontSize: "14px",
    fontWeight: 300,
    color: "#1A1510",
    outline: "none",
  };

  const labelStyle = {
    fontFamily: "Inter, sans-serif",
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#B8943F",
    textTransform: "uppercase" as const,
    fontWeight: 500,
    display: "block",
    marginBottom: "6px",
  };

  return (
    <>
      {/* Header */}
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
          <p className="label-gold" style={{ marginBottom: "16px" }}>GET IN TOUCH</p>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#1A1510", fontStyle: "italic", fontWeight: 300 }}>
            Let's Create Together
          </h1>
          <span className="gold-line" style={{ margin: "20px auto" }} />
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300 }}>
            For interior designers, collectors, and wholesale buyers
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <section style={{ background: "#FFFFFF", padding: "64px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {/* Form — takes 2 cols */}
            <motion.div
              className="md:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E8E0D4",
                padding: "40px",
              }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle size={40} style={{ color: "#B8943F", marginBottom: "20px" }} strokeWidth={1.5} />
                  <h3 className="serif" style={{ fontSize: "32px", color: "#1A1510", marginBottom: "12px" }}>
                    Message Sent
                  </h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.8 }}>
                    Thank you for reaching out. A member of our team will respond within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 className="serif" style={{ fontSize: "26px", color: "#1A1510", marginBottom: "28px" }}>Send a Message</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label style={labelStyle}>Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Rajan Mehra"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Your Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="hello@example.com"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label style={labelStyle}>Phone Number (Optional)</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Inquiry Type</label>
                      <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        style={{ ...inputStyle, paddingRight: "32px" }}
                      >
                        <option value="general">General Inquiry</option>
                        <option value="custom">Custom Order</option>
                        <option value="wholesale">Wholesale</option>
                        <option value="export">Export / International</option>
                        <option value="press">Press & Media</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label style={labelStyle}>Your Message</label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your project, requirements, or questions..."
                      style={{
                        ...inputStyle,
                        height: "auto",
                        padding: "14px",
                        resize: "vertical",
                        lineHeight: 1.7,
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 transition-opacity hover:opacity-80"
                    style={{
                      background: "#1A1510",
                      color: "#FDFAF5",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      letterSpacing: "2px",
                      height: "52px",
                      textTransform: "uppercase",
                      border: "none",
                      cursor: loading ? "not-allowed" : "pointer",
                      opacity: loading ? 0.7 : 1,
                    }}
                  >
                    {loading ? "SENDING..." : "SEND MESSAGE"}
                    {!loading && <ArrowRight size={14} strokeWidth={1.5} />}
                  </button>

                  <p className="text-center mt-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B5E4E" }}>
                    ✓ We respond within 24 business hours
                  </p>
                </form>
              )}
            </motion.div>

            {/* Studio Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="serif" style={{ fontSize: "26px", color: "#1A1510", marginBottom: "16px" }}>Our Jaipur Studio</h2>
              <span className="gold-line" style={{ marginBottom: "24px" }} />

              <div className="space-y-4 mb-8">
                {[
                  { Icon: MapPin, text: "12, Craft Lane, Amber Road,\nJaipur, Rajasthan 302001" },
                  { Icon: Phone, text: "+91 98765 43210" },
                  { Icon: Mail, text: "hello@teqoticcrafts.com" },
                  { Icon: Clock, text: "Mon–Sat: 10 AM – 6 PM IST" },
                ].map(({ Icon, text }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Icon size={16} strokeWidth={1.5} style={{ color: "#B8943F", flexShrink: 0, marginTop: "2px" }} />
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.7, whiteSpace: "pre-line" }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid #E8E0D4", paddingTop: "24px", marginBottom: "24px" }}>
                <h3 className="serif" style={{ fontSize: "22px", color: "#1A1510", marginBottom: "12px" }}>Follow Our Journey</h3>
                {[
                  { label: "Instagram", sub: "@teqoticcrafts" },
                  { label: "Pinterest", sub: "Teqotic Crafts" },
                  { label: "LinkedIn", sub: "Teqotic Crafts Pvt. Ltd." },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #F3EEE6" }}>
                    <div>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#1A1510" }}>{s.label}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#6B5E4E" }}>{s.sub}</p>
                    </div>
                    <ArrowRight size={14} strokeWidth={1.5} style={{ color: "#B8943F" }} />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section
        style={{
          background: "#F3EEE6",
          padding: "64px",
          textAlign: "center",
          borderTop: "1px solid #E8E0D4",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <MapPin size={28} strokeWidth={1.5} style={{ color: "#B8943F", margin: "0 auto 16px" }} />
          <h2 className="serif" style={{ fontSize: "32px", color: "#1A1510", marginBottom: "8px" }}>
            Visit Our Studio in Jaipur
          </h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", marginBottom: "24px" }}>
            12, Craft Lane, Amber Road, Jaipur 302001 · Open Mon–Sat
          </p>
          <button
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "11px",
              letterSpacing: "2px",
              color: "#1A1510",
              border: "1px solid #1A1510",
              padding: "12px 28px",
              background: "transparent",
              cursor: "pointer",
              textTransform: "uppercase",
            }}
          >
            GET DIRECTIONS → (Google Maps)
          </button>
        </motion.div>
      </section>
    </>
  );
}
