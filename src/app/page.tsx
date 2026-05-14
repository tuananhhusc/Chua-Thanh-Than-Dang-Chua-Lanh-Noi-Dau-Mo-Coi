import fs from "fs";
import path from "path";
import { processContent, extractTocItems } from "@/lib/content";
import MarkdownRenderer from "./components/MarkdownRenderer";
import ClientWrapper from "./components/ClientWrapper";
import { getAssetPath } from "@/lib/utils";
import TableOfContents from "./components/TableOfContents";
import HeroContent from "./components/HeroContent";

export default function HomePage() {
  // Read markdown file (Server Component)
  const filePath = path.join(process.cwd(), "thanhthan.md");
  const rawContent = fs.readFileSync(filePath, "utf-8");
  const processedContent = processContent(rawContent);
  const tocItems = extractTocItems();

  return (
    <>
      <ClientWrapper tocItems={tocItems} />

      <header
        style={{
          background: "linear-gradient(180deg, rgba(26,26,26,0.95) 0%, rgba(26,26,26,0.85) 100%)",
          color: "var(--parchment)",
          textAlign: "center",
          padding: "5rem 1.5rem 4rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Hero Background Image with Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${getAssetPath("/assets/hero-art.png")}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
            filter: "grayscale(20%) sepia(20%)"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at center, transparent 0%, rgba(26,26,26,0.95) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.03,
            backgroundImage: `radial-gradient(circle at 25% 25%, var(--gold) 1px, transparent 1px),
                              radial-gradient(circle at 75% 75%, var(--gold) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <HeroContent>
          <div className="cross-ornament" style={{ fontSize: "2rem", marginBottom: "1rem" }}>
            ✝
          </div>

          <p style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: "1.5rem",
            fontWeight: 600,
          }}>
            Báo Cáo Nghiên Cứu Chuyên Sâu
          </p>

          <h1 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            fontWeight: 700,
            lineHeight: 1.25,
            color: "var(--parchment)",
            marginBottom: "1.5rem",
            letterSpacing: "0.02em",
          }}>
            Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi
          </h1>

          <div className="ornamental-divider" style={{ maxWidth: "20rem", margin: "0 auto 1.5rem" }}>
            ✦
          </div>

          <p style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            fontStyle: "italic",
            color: "rgba(253, 251, 247, 0.8)",
            lineHeight: 1.6,
            maxWidth: "36rem",
            margin: "0 auto",
          }}>
            Đấng Chữa Lành Nỗi Đau Mồ Côi Và Phục Hồi Vị Thế Nghĩa Tử Siêu Nhiên
          </p>

          {/* Removed tagline block */}
        </HeroContent>
      </header>


      {/* Main Content Area */}
      <main
        style={{
          padding: "3rem 1.5rem 5rem",
        }}
        className="main-grid"
      >
        {/* Left column - TOC (only on large screens) */}
        <aside className="toc-column">
          <TableOfContents items={tocItems} />
        </aside>

        {/* Article Content */}
        <article>
          <MarkdownRenderer content={processedContent} />
        </article>

        {/* Right spacer (only on large screens) */}
        <div className="grid-spacer" />
      </main>

      <footer
        style={{
          background: "linear-gradient(180deg, rgba(26,26,26,0.95) 0%, rgba(26,26,26,1) 100%)",
          color: "rgba(253, 251, 247, 0.5)",
          textAlign: "center",
          padding: "3rem 1.5rem",
          borderTop: "1px solid rgba(212, 175, 55, 0.2)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Footer Art Background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${getAssetPath("/assets/footer-art.png")}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.08,
            pointerEvents: "none"
          }}
        />
        <div style={{ maxWidth: "56rem", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="cross-ornament" style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>
            ✝
          </div>
          <p
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              color: "var(--gold)",
              marginBottom: "0.5rem",
            }}
          >
            Ad Maiorem Dei Gloriam
          </p>
          <p
            style={{
              fontSize: "0.8rem",
              fontFamily: "var(--font-lora), serif",
              fontStyle: "italic",
            }}
          >
            &ldquo;Thầy sẽ không để anh em mồ côi&rdquo; — Ga 14,18
          </p>
          <div className="ornamental-divider" style={{ maxWidth: "12rem", margin: "1.5rem auto 1rem" }}>
            ※
          </div>
          <p style={{ fontSize: "0.7rem" }}>
            © 2026 · Báo cáo nghiên cứu Công Giáo · Mọi quyền được bảo lưu
          </p>
        </div>
      </footer>
    </>
  );
}
