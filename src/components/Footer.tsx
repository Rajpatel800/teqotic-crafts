import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "#FDFAF5", borderTop: "1px solid #E8E0D4" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <p className="serif" style={{ fontSize: "20px", letterSpacing: "3px", color: "#1A1510", marginBottom: "12px" }}>
              TEQOTIC CRAFTS
            </p>
            <span style={{ display: "block", width: "40px", height: "1px", background: "#B8943F", marginBottom: "16px" }} />
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.8 }}>
              Export-quality handcrafted goods from 200+ master artisans across India. Est. 1994, Jaipur.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F", letterSpacing: "1px", textDecoration: "none" }} aria-label="Instagram">IG</a>
              <a href="#" style={{ color: "#B8943F" }} aria-label="Email"><Mail size={16} strokeWidth={1.5} /></a>
              <a href="#" style={{ color: "#B8943F" }} aria-label="Phone"><Phone size={16} strokeWidth={1.5} /></a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#B8943F", fontWeight: 500, marginBottom: "16px", textTransform: "uppercase" }}>
              Collections
            </p>
            {["Woodwork", "Textiles", "Pottery", "Decor & Art", "Lighting"].map((item) => (
              <Link
                key={item}
                href="/collections"
                className="block mb-2 transition-colors hover:text-amber-700"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", fontWeight: 300, textDecoration: "none" }}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#B8943F", fontWeight: 500, marginBottom: "16px", textTransform: "uppercase" }}>
              Company
            </p>
            {[
              { href: "/about", label: "Our Story" },
              { href: "/about", label: "Artisans" },
              { href: "/about", label: "Process" },
              { href: "/collections", label: "Shop All" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block mb-2 transition-colors hover:text-amber-700"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", fontWeight: 300, textDecoration: "none" }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#B8943F", fontWeight: 500, marginBottom: "16px", textTransform: "uppercase" }}>
              Studio
            </p>
            <div className="flex items-start gap-2 mb-3">
              <MapPin size={14} strokeWidth={1.5} style={{ color: "#B8943F", flexShrink: 0, marginTop: "2px" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", fontWeight: 300, lineHeight: 1.6 }}>
                12, Craft Lane, Amber Road,<br />Jaipur, Rajasthan 302001
              </p>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Phone size={14} strokeWidth={1.5} style={{ color: "#B8943F" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", fontWeight: 300 }}>
                +91 98765 43210
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} strokeWidth={1.5} style={{ color: "#B8943F" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#6B5E4E", fontWeight: 300 }}>
                hello@teqoticcrafts.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between mt-12 pt-6"
          style={{ borderTop: "1px solid #E8E0D4" }}
        >
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F", letterSpacing: "1px" }}>
            © {currentYear} Teqotic Crafts. All rights reserved.
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#D1C5B2", letterSpacing: "1px" }}>
            Crafted with tradition · Designed for luxury
          </p>
        </div>
      </div>
    </footer>
  );
}
