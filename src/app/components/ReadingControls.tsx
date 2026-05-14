"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "parchment" | "sepia" | "charcoal";

interface ReadingControlsProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function ReadingControls({ isOpen: externalIsOpen, onOpenChange }: ReadingControlsProps) {
  const [theme, setTheme] = useState<Theme>("parchment");
  const [fontScale, setFontScale] = useState(1);
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen = onOpenChange || setInternalIsOpen;

  useEffect(() => {
    const savedTheme = localStorage.getItem("reading-theme") as Theme;
    const savedScale = localStorage.getItem("reading-font-scale");
    
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = savedTheme !== "parchment" ? `theme-${savedTheme}` : "";
    }
    if (savedScale) {
      const scale = parseFloat(savedScale);
      setFontScale(scale);
      document.documentElement.style.setProperty("--font-scale", scale.toString());
    }
  }, []);

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("reading-theme", newTheme);
    document.body.className = newTheme !== "parchment" ? `theme-${newTheme}` : "";
  };

  const changeFontScale = (delta: number) => {
    const newScale = Math.min(Math.max(fontScale + delta, 0.8), 1.5);
    setFontScale(newScale);
    localStorage.setItem("reading-font-scale", newScale.toString());
    document.documentElement.style.setProperty("--font-scale", newScale.toString());
  };

  return (
    <div className="reading-controls-overlay" style={{ pointerEvents: isOpen ? "auto" : "none" }}>
      <AnimatePresence>
        {isOpen && (
          <div 
            style={{ 
              position: "fixed", 
              inset: 0, 
              background: "rgba(0,0,0,0.4)", 
              zIndex: 1900, 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center",
              backdropFilter: "blur(4px)"
            }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "var(--parchment-warm)",
                padding: "2rem",
                borderRadius: "24px",
                boxShadow: "var(--shadow-elevated)",
                border: "1px solid var(--gold)",
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
                width: "min(320px, 90vw)",
                position: "relative"
              }}
            >
              <button 
                onClick={() => setIsOpen(false)}
                style={{ position: "absolute", top: "1rem", right: "1rem", background: "none", border: "none", color: "var(--gold)", cursor: "pointer", fontSize: "1.2rem" }}
              >✕</button>

              <h3 style={{ fontFamily: "var(--font-cormorant), serif", textAlign: "center", color: "var(--charcoal)", margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Tùy Chỉnh Giao Diện</h3>

              {/* Theme Switcher */}
              <div>
                <p style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold)", fontWeight: 700, marginBottom: "1rem", textAlign: "center", letterSpacing: "0.05em" }}>Chủ đề hiển thị</p>
                <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
                  {(["parchment", "sepia", "charcoal"] as Theme[]).map((t) => (
                    <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                      <button
                        onClick={() => changeTheme(t)}
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "50%",
                          border: theme === t ? "3px solid var(--gold)" : "1px solid var(--gold-faint)",
                          background: t === "parchment" ? "#FDFBF7" : t === "sepia" ? "#F4ECD8" : "#121212",
                          cursor: "pointer",
                          boxShadow: theme === t ? "0 0 15px rgba(212, 175, 55, 0.3)" : "none",
                          transition: "all 0.2s ease"
                        }}
                        title={t.charAt(0).toUpperCase() + t.slice(1)}
                      />
                      <span style={{ fontSize: "0.6rem", textTransform: "uppercase", opacity: 0.6 }}>{t === "parchment" ? "Sáng" : t === "sepia" ? "Ấm" : "Tối"}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ height: "1px", background: "var(--gold-faint)" }} />

              {/* Font Scale */}
              <div>
                <p style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold)", fontWeight: 700, marginBottom: "1rem", textAlign: "center", letterSpacing: "0.05em" }}>Kích thước văn bản</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem" }}>
                  <button 
                    onClick={() => changeFontScale(-0.1)}
                    style={{ width: "40px", height: "40px", background: "none", border: "1px solid var(--gold)", color: "var(--gold)", borderRadius: "50%", cursor: "pointer", fontSize: "0.9rem", fontWeight: 700 }}
                  >A-</button>
                  <span style={{ fontSize: "1.1rem", fontWeight: 700, fontFamily: "var(--font-cormorant), serif", minWidth: "60px", textAlign: "center" }}>{Math.round(fontScale * 100)}%</span>
                  <button 
                    onClick={() => changeFontScale(0.1)}
                    style={{ width: "40px", height: "40px", background: "none", border: "1px solid var(--gold)", color: "var(--gold)", borderRadius: "50%", cursor: "pointer", fontSize: "0.9rem", fontWeight: 700 }}
                  >A+</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
