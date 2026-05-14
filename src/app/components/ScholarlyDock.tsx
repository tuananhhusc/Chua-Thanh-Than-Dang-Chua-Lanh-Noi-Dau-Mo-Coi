"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface ScholarlyDockProps {
  onSearch: () => void;
  onReadingTools: () => void;
  onToc: () => void;
  onCitation: () => void;
  isReadingToolsOpen?: boolean;
}

export default function ScholarlyDock({ 
  onSearch, 
  onReadingTools, 
  onToc, 
  onCitation,
  isReadingToolsOpen 
}: ScholarlyDockProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`scholarly-nav ${scrolled ? "nav-scrolled" : ""}`}
    >
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="nav-inner"
      >
        <div className="nav-group">
          <button onClick={onSearch} className="nav-btn" aria-label="Tìm kiếm">
            <div className="icon-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <span>Tìm kiếm</span>
          </button>

          <button 
            onClick={onReadingTools} 
            className={`nav-btn ${isReadingToolsOpen ? "active" : ""}`} 
            aria-label="Giao diện"
          >
            <div className="icon-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
            </div>
            <span>Giao diện</span>
          </button>
        </div>

        <div className="nav-divider" />

        <div className="nav-group">
          <button onClick={onToc} className="nav-btn" aria-label="Mục lục">
            <div className="icon-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            </div>
            <span>Mục lục</span>
          </button>

          <button onClick={onCitation} className="nav-btn" aria-label="Trích dẫn">
            <div className="icon-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <span>Trích dẫn</span>
          </button>
        </div>
      </motion.div>

      <style jsx>{`
        .scholarly-nav {
          position: fixed !important;
          top: 1.5rem !important;
          left: 0 !important;
          right: 0 !important;
          z-index: 2147483647 !important;
          display: flex !important;
          justify-content: center !important;
          pointer-events: none;
          width: 100% !important;
          transition: top 0.3s ease;
        }

        :global(.nav-inner) {
          pointer-events: auto;
          background: rgba(26, 26, 26, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 100px;
          display: flex;
          align-items: center;
          padding: 0.5rem 1.25rem;
          gap: 0.5rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
          width: fit-content;
        }

        .nav-scrolled {
          top: 0.75rem !important;
        }

        .nav-scrolled :global(.nav-inner) {
          background: rgba(15, 15, 15, 0.98);
          border-color: rgba(212, 175, 55, 0.6);
          transform: scale(0.96);
          transition: all 0.3s ease;
        }

        .nav-group {
          display: flex;
          gap: 0.25rem;
        }

        .nav-divider {
          width: 1px;
          height: 20px;
          background: rgba(212, 175, 55, 0.3);
          margin: 0 0.5rem;
        }

        .nav-btn {
          background: none;
          border: none;
          color: var(--gold-light);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
          padding: 0.4rem 0.75rem;
          border-radius: 100px;
        }

        .icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-btn span {
          font-family: var(--font-cormorant), serif;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          white-space: nowrap;
        }

        .nav-btn:hover {
          background: rgba(212, 175, 55, 0.15);
          color: var(--gold);
        }

        .nav-btn.active {
          background: var(--gold);
          color: var(--charcoal);
        }

        @media (max-width: 768px) {
          .scholarly-nav {
            top: 1rem !important;
          }
          
          :global(.nav-inner) {
            padding: 0.4rem 0.5rem;
            justify-content: center;
            gap: 0.25rem;
            width: 92%;
            max-width: 400px;
          }

          .nav-btn {
            padding: 0.4rem 0.5rem;
            gap: 0.3rem;
          }

          .nav-btn span {
            font-size: 0.65rem;
            letter-spacing: 0.02em;
          }

          .nav-divider {
            margin: 0 0.25rem;
          }
        }

        @media (max-width: 480px) {
          .nav-btn span {
            display: none;
          }
          :global(.nav-inner) {
            padding: 0.6rem 0.75rem;
            gap: 0.75rem;
          }
          .nav-btn {
            padding: 0.5rem;
          }
        }
      `}</style>
    </nav>
  );
}
