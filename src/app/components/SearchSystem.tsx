"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface SearchSystemProps {
  items: TocItem[];
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function SearchSystem({ items, isOpen: externalIsOpen, onOpenChange }: SearchSystemProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen = onOpenChange || setInternalIsOpen;

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<TocItem[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const filtered = items.filter(item => 
      item.text.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query, items]);

  const navigateTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false);
      setQuery("");
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div 
            style={{ 
              position: "fixed", 
              inset: 0, 
              background: "rgba(0,0,0,0.6)", 
              zIndex: 2000, 
              display: "flex", 
              justifyContent: "center", 
              paddingTop: "10vh",
              backdropFilter: "blur(4px)"
            }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "min(600px, 90vw)",
                background: "var(--parchment)",
                borderRadius: "16px",
                boxShadow: "var(--shadow-elevated)",
                overflow: "hidden",
                border: "1px solid var(--gold)"
              }}
            >
              <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--gold-faint)" }}>
                <input
                  autoFocus
                  placeholder="Tìm kiếm mục lục hoặc thuật ngữ..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    fontSize: "1.2rem",
                    fontFamily: "var(--font-cormorant), serif",
                    color: "var(--charcoal)",
                    outline: "none"
                  }}
                />
              </div>
              
              <div style={{ maxHeight: "400px", overflowY: "auto", padding: "0.5rem" }}>
                {results.length > 0 ? (
                  results.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "0.75rem 1rem",
                        background: "none",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                        transition: "background 0.2s"
                      }}
                      className="search-result-item"
                    >
                      <span style={{ fontSize: "0.9rem", color: "var(--charcoal)", fontWeight: 600 }}>{item.text}</span>
                      <span style={{ fontSize: "0.7rem", color: "var(--gold)", textTransform: "uppercase" }}>{item.level === 2 ? "Chương" : "Mục nhỏ"}</span>
                    </button>
                  ))
                ) : query ? (
                  <div style={{ padding: "2rem", textAlign: "center", color: "var(--charcoal-muted)", fontSize: "0.9rem" }}>
                    Không tìm thấy kết quả nào cho "{query}"
                  </div>
                ) : (
                  <div style={{ padding: "2rem", textAlign: "center", color: "var(--charcoal-muted)", fontSize: "0.9rem" }}>
                    Nhập nội dung để tìm kiếm trong mục lục...
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .search-result-item:hover {
          background: var(--gold-faint) !important;
        }
      `}</style>
    </>
  );
}
