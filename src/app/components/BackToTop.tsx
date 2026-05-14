"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            aria-label="Quay về đầu trang"
            className="bottom-fixed-button"
            style={{
              position: "fixed",
              right: "2rem",
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--charcoal), #2a2a2a)",
              color: "var(--gold)",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
              boxShadow: "var(--shadow-elevated)",
              zIndex: 50,
              transition: "border-color 0.3s ease, transform 0.3s ease",
            }}
            whileHover={{ scale: 1.1, borderColor: "var(--gold)" }}
            whileTap={{ scale: 0.95 }}
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
      <style jsx global>{`
        @media (max-width: 1024px) {
          .bottom-fixed-button {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
