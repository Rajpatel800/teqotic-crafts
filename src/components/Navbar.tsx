"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const links = [
    { href: "/", label: "HOME" },
    { href: "/collections", label: "COLLECTIONS" },
    { href: "/about", label: "ABOUT" },
    { href: "/contact", label: "CONTACT" },
  ];

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "72px",
          background: scrolled ? "rgba(253,250,245,0.96)" : "#FFFFFF",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: "1px solid #E8E0D4",
          borderStyle: "solid",
          transition: "background 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <span
              className="serif"
              style={{
                fontSize: "17px",
                fontWeight: 400,
                letterSpacing: "4px",
                color: "#1A1510",
                textTransform: "uppercase",
              }}
            >
              Teqotic Crafts
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: "none", alignItems: "center", gap: "32px" }} className="md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2.5px",
                  color: "#6B5E4E",
                  textDecoration: "none",
                  transition: "color 0.2s",
                  textTransform: "uppercase",
                }}
                className="hover:text-stone-800"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Link href="/cart" style={{ position: "relative", color: "#1A1510", display: "flex" }}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-6px",
                    width: "16px",
                    height: "16px",
                    background: "#B8943F",
                    color: "#FFFFFF",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "9px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                  }}
                >
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#1A1510",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "4px",
              }}
              className="md:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(26,21,16,0.4)",
                zIndex: 48,
              }}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeInOut" }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "280px",
                background: "#FDFAF5",
                zIndex: 49,
                display: "flex",
                flexDirection: "column",
                padding: "80px 32px 40px",
              }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  color: "#1A1510",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <X size={22} strokeWidth={1.5} />
              </button>

              <p
                className="serif"
                style={{ fontSize: "22px", color: "#B8943F", letterSpacing: "3px", marginBottom: "40px" }}
              >
                TEQOTIC
              </p>

              <nav style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      letterSpacing: "3px",
                      color: "#1A1510",
                      textDecoration: "none",
                      textTransform: "uppercase",
                      padding: "18px 0",
                      borderBottom: "1px solid #E8E0D4",
                      borderStyle: "solid",
                      fontWeight: 400,
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div style={{ marginTop: "auto" }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F", letterSpacing: "1px" }}>
                  hello@teqoticcrafts.com
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#6B5E4E", marginTop: "4px" }}>
                  +91 98765 43210
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
