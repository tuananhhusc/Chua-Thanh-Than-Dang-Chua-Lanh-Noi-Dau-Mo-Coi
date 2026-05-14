import type { Metadata } from "next";
import { Lora, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BASE_PATH } from "@/lib/utils";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi — Đấng Chữa Lành Nỗi Đau Mồ Côi",
  description:
    "Báo cáo nghiên cứu chuyên sâu về vai trò của Chúa Thánh Thần trong việc chữa lành nỗi đau mồ côi và phục hồi vị thế nghĩa tử siêu nhiên. Phân tích chú giải Kinh Thánh, Thần học Ba Ngôi, Giáo hội học và các thực hành đạo đức Kitô giáo.",
  alternates: {
    canonical: "https://chuathanhthan.research.edu.vn", // Example domain
  },
  keywords: [
    "Chúa Thánh Thần",
    "Thần học Công giáo",
    "Mồ côi thuộc linh",
    "Dưỡng tử siêu nhiên",
    "Paraklêtos",
    "Đấng Bảo Trợ",
    "Tin Mừng Gioan",
    "Bí tích Thánh Thể",
  ],
  authors: [{ name: "Báo cáo nghiên cứu chuyên sâu" }],
  openGraph: {
    title: "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi — Đấng Chữa Lành Nỗi Đau Mồ Côi",
    description:
      "Nghiên cứu chuyên sâu về vai trò của Chúa Thánh Thần trong việc chữa lành và phục hồi vị thế nghĩa tử siêu nhiên cho nhân loại.",
    type: "article",
    locale: "vi_VN",
    images: [
      {
        url: `${BASE_PATH}/assets/hero-art.png`,
        width: 1200,
        height: 630,
        alt: "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi — Đấng Chữa Lành Nỗi Đau Mồ Côi",
    description: "Nghiên cứu chuyên sâu về vai trò của Chúa Thánh Thần trong việc chữa lành và phục hồi vị thế nghĩa tử siêu nhiên.",
    images: [`${BASE_PATH}/assets/hero-art.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${lora.variable} ${cormorantGaramond.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ScholarlyArticle",
              "headline": "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi — Đấng Chữa Lành Nỗi Đau Mồ Côi Và Phục Hồi Vị Thế Nghĩa Tử Siêu Nhiên",
              "description": "Nghiên cứu chuyên sâu về vai trò của Chúa Thánh Thần trong việc chữa lành nỗi đau mồ côi và phục hồi vị thế nghĩa tử siêu nhiên.",
              "author": {
                "@type": "Organization",
                "name": "Báo cáo nghiên cứu chuyên sâu"
              },
              "image": `https://tuananhhusc.github.io/Chua-Thanh-Than-Dang-Chua-Lanh-Noi-Dau-Mo-Coi/assets/hero-art.png`,
              "datePublished": "2026-05-13",
              "publisher": {
                "@type": "Organization",
                "name": "Thần Học Công Giáo",
                "logo": {
                  "@type": "ImageObject",
                  "url": `https://tuananhhusc.github.io/Chua-Thanh-Than-Dang-Chua-Lanh-Noi-Dau-Mo-Coi/assets/hero-art.png`
                }
              }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
