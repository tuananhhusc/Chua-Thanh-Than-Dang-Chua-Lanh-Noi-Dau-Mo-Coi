"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TableOfContents from "./TableOfContents";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface MobileTocProps {
  items: TocItem[];
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function MobileToc({ items, isOpen: externalIsOpen, onOpenChange }: MobileTocProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen = onOpenChange || setInternalIsOpen;

  return (
    <div className="mobile-toc-container">
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0, 0, 0, 0.6)",
                zIndex: 1000,
                backdropFilter: "blur(4px)"
              }}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "min(320px, 85vw)",
                background: "var(--parchment)",
                zIndex: 1001,
                padding: "2rem 1.5rem",
                boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.2)",
                display: "flex",
                flexDirection: "column"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "1.5rem", color: "var(--gold)", margin: 0 }}>Mục Lục</h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--charcoal-muted)" }}
                >✕</button>
              </div>

              <div style={{ overflowY: "auto", flex: 1 }} onClick={() => setIsOpen(false)}>
                <TableOfContents items={items} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @media (min-width: 1280px) {
          .mobile-toc-container {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
