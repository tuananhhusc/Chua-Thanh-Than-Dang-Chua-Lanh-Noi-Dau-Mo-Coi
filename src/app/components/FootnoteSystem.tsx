"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FootnoteData {
  id: number;
  text: string;
  url: string;
}

export default function FootnoteSystem() {
  const [activeNote, setActiveNote] = useState<{ id: number; rect: DOMRect } | null>(null);
  const [noteContent, setNoteContent] = useState<string>("");

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("footnote-ref")) {
        const id = parseInt(target.getAttribute("data-note") || "0");
        const rect = target.getBoundingClientRect();
        
        // Find content from the footnotes section at the bottom
        const footerNote = document.querySelector(`.footnotes-section li:nth-child(${id})`);
        if (footerNote) {
          setNoteContent(footerNote.innerHTML);
          setActiveNote({ id, rect });
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("footnote-ref")) {
        // Use a small delay to allow moving into the popover if needed
        setTimeout(() => {
           // Basic close, can be improved with more complex logic
           setActiveNote(null);
        }, 1500);
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    // document.addEventListener("mouseout", handleMouseOut); // Keep open for a bit

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      // document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <AnimatePresence>
      {activeNote && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          style={{
            position: "fixed",
            top: activeNote.rect.bottom + window.scrollY + 10 - window.scrollY,
            left: Math.min(activeNote.rect.left, window.innerWidth - 320),
            width: "300px",
            background: "var(--parchment-warm)",
            border: "1px solid var(--gold)",
            padding: "1rem",
            borderRadius: "8px",
            boxShadow: "var(--shadow-elevated)",
            zIndex: 1000,
            fontSize: "0.85rem",
            color: "var(--charcoal-light)",
            lineHeight: 1.5
          }}
          onMouseLeave={() => setActiveNote(null)}
        >
          <div style={{ fontWeight: 700, color: "var(--crimson)", marginBottom: "0.5rem" }}>
            Trích dẫn [{activeNote.id}]
          </div>
          <div 
            dangerouslySetInnerHTML={{ __html: noteContent }} 
            className="footnote-popover-content"
          />
          <button 
            onClick={() => setActiveNote(null)}
            style={{ 
              position: "absolute", 
              top: "0.5rem", 
              right: "0.5rem", 
              background: "none", 
              border: "none", 
              cursor: "pointer",
              color: "var(--gold)"
            }}
          >✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
