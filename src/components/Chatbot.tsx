"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  time: string;
}

const BOT_RESPONSES: Record<string, string> = {
  hello: "Hello! Welcome to Teqotic Crafts. I'm here to help you discover our handcrafted collections. What can I assist you with today?",
  hi: "Hi there! Welcome to Teqotic Crafts. How can I help you explore our luxury handicraft collection?",
  pricing: "Our pieces range from ₹3,500 for terracotta planters to ₹45,000+ for our signature teak root furniture. Each piece is priced based on the material, complexity, and artisan hours involved.",
  shipping: "We offer free shipping on orders above ₹10,000 within India. International shipping to 35+ countries is available — please contact us for a quote.",
  custom: "Yes! We accept custom commissions. Our artisans can create bespoke pieces tailored to your specifications — materials, size, finish, and design. Contact us at hello@teqoticcrafts.com to begin.",
  return: "We accept returns within 7 days of delivery for standard items in original condition. Custom-commissioned pieces are non-returnable. Please inspect your piece on arrival.",
  artisan: "We work with 200+ master artisans across 8 Indian states — from the woodcarvers of Jodhpur to the weavers of Varanasi. Each artisan has 10–40 years of experience in their craft.",
  material: "We use only ethically sourced materials — recycled teak root, sustainably harvested mango wood, natural silk from Varanasi, and high-fire stoneware clay.",
  about: "Teqotic Crafts was founded in 1994 in Jaipur by master craftsman Rajan Mehra. Over 30 years, we've grown from 5 artisans to 200+ and now export to 35+ countries.",
  wood: "Our woodwork collection includes teak root console tables, rosewood jewelry armoires, and mango wood bookshelves. All crafted by hand in our Jodhpur workshop.",
  textile: "Our textile collection features hand-woven silk throws, block-print linen cushions, and natural dye fabrics. Crafted by weavers in Varanasi and Bagru.",
  pottery: "Our pottery includes raku-fired ceramic vases and terracotta planters. Fired in our Jaipur and Khurja kilns using traditional techniques.",
  contact: "You can reach us at:\n📧 hello@teqoticcrafts.com\n📞 +91 98765 43210\n🏠 12, Craft Lane, Amber Road, Jaipur 302001\n⏰ Mon–Sat, 10 AM – 6 PM IST",
  payment: "We accept all major credit/debit cards, UPI, net banking, and bank transfers for large orders. International orders can be paid via wire transfer.",
  wholesale: "We offer wholesale pricing for interior designers, hotels, and bulk buyers. Minimum order values apply. Please email wholesale@teqoticcrafts.com for our trade catalog.",
  default: "Thank you for your message! For detailed inquiries, please reach out to us at hello@teqoticcrafts.com or call us at +91 98765 43210. Our team responds within 24 business hours.",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, response] of Object.entries(BOT_RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  return BOT_RESPONSES.default;
}

function getTime() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "bot",
      text: "Welcome to Teqotic Crafts! 🪔 I'm here to help you explore our handcrafted collections. Ask me about products, pricing, shipping, or custom orders.",
      time: getTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: Date.now(), role: "user", text, time: getTime() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

    const botReply: Message = {
      id: Date.now() + 1,
      role: "bot",
      text: getBotResponse(text),
      time: getTime(),
    };
    setMessages((prev) => [...prev, botReply]);
    setTyping(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickReplies = ["Pricing", "Shipping", "Custom Orders", "About Us"];

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg"
        style={{ background: "#1A1510", color: "#FDFAF5" }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X size={22} strokeWidth={1.5} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle size={22} strokeWidth={1.5} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 flex flex-col shadow-2xl"
            style={{
              width: "360px",
              height: "500px",
              background: "#FFFFFF",
              border: "1px solid #E8E0D4",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4 flex-shrink-0"
              style={{ background: "#1A1510", color: "#FDFAF5" }}
            >
              <div>
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "18px", fontWeight: 400, letterSpacing: "1px" }}>
                  Teqotic Crafts
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#B8943F", letterSpacing: "1px" }}>
                  ● Online — typically replies in a few seconds
                </p>
              </div>
              <button onClick={() => setOpen(false)} style={{ color: "#D4C8B8", opacity: 0.8 }}>
                <Minimize2 size={16} strokeWidth={1.5} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4" style={{ background: "#FDFAF5" }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`mb-4 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div style={{ maxWidth: "80%" }}>
                    <div
                      className="px-4 py-3"
                      style={{
                        background: msg.role === "user" ? "#1A1510" : "#FFFFFF",
                        color: msg.role === "user" ? "#FDFAF5" : "#1A1510",
                        border: msg.role === "bot" ? "1px solid #E8E0D4" : "none",
                        fontFamily: "Inter, sans-serif",
                        fontSize: "13px",
                        fontWeight: 300,
                        lineHeight: 1.6,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {msg.text}
                    </div>
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "10px",
                        color: "#B8943F",
                        marginTop: "4px",
                        textAlign: msg.role === "user" ? "right" : "left",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start mb-4">
                  <div
                    className="px-4 py-3"
                    style={{ background: "#FFFFFF", border: "1px solid #E8E0D4" }}
                  >
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: "#B8943F" }}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Replies */}
            <div
              className="flex gap-2 px-4 py-2 overflow-x-auto flex-shrink-0"
              style={{ borderTop: "1px solid #E8E0D4", background: "#FDFAF5" }}
            >
              {quickReplies.map((r) => (
                <button
                  key={r}
                  onClick={() => { setInput(r); }}
                  className="flex-shrink-0 px-3 py-1 text-xs transition-colors hover:bg-stone-200"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "10px",
                    letterSpacing: "1px",
                    color: "#6B5E4E",
                    border: "1px solid #E8E0D4",
                    background: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Input */}
            <div
              className="flex items-center gap-2 px-4 py-3 flex-shrink-0"
              style={{ borderTop: "1px solid #E8E0D4", background: "#FFFFFF" }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type your message..."
                className="flex-1 outline-none"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  fontWeight: 300,
                  color: "#1A1510",
                  background: "transparent",
                  border: "none",
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="transition-opacity"
                style={{
                  color: input.trim() ? "#B8943F" : "#D1C5B2",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Send size={18} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
