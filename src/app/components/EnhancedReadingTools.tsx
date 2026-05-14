"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface EnhancedReadingToolsProps {
  trigger?: number;
}

export default function EnhancedReadingTools({ trigger }: EnhancedReadingToolsProps) {
  const [showCitationToast, setShowCitationToast] = useState(false);

  useEffect(() => {
    if (trigger && trigger > 0) {
      copyCitation();
    }
  }, [trigger]);

  // Reading Progress Persistence
  useEffect(() => {
    const savedPosition = localStorage.getItem("reading-position");
    if (savedPosition) {
      // Delay slightly to ensure content is rendered
      setTimeout(() => {
        window.scrollTo({ top: parseInt(savedPosition), behavior: "smooth" });
      }, 500);
    }

    const handleScroll = () => {
      localStorage.setItem("reading-position", window.scrollY.toString());
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyCitation = () => {
    const citation = `Báo cáo nghiên cứu chuyên sâu: "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi: Đấng Chữa Lành Nỗi Đau Mồ Côi Và Phục Hồi Vị Thế Nghĩa Tử Siêu Nhiên", 2026. Truy cập từ: ${window.location.href}`;
    navigator.clipboard.writeText(citation);
    setShowCitationToast(true);
    setTimeout(() => setShowCitationToast(false), 3000);
  };

  return (
    <>
      {/* Toast Notification */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: showCitationToast ? 1 : 0, y: showCitationToast ? 0 : 50 }}
        style={{
          position: "fixed",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          background: "var(--charcoal)",
          color: "var(--gold)",
          padding: "0.75rem 1.5rem",
          borderRadius: "30px",
          zIndex: 200,
          boxShadow: "var(--shadow-elevated)",
          fontSize: "0.85rem",
          pointerEvents: "none"
        }}
      >
        Đã sao chép trích dẫn học thuật!
      </motion.div>
    </>
  );
}
