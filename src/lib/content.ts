/**
 * Converts the raw thanhthan.md content into properly formatted Markdown
 * with heading syntax, tables, blockquotes, and footnotes.
 */

interface TocItem {
  id: string;
  text: string;
  level: number;
}

// Headings identified from the document structure
const H1_TITLE = "Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi: Đấng Chữa Lành Nỗi Đau Mồ Côi Và Phục Hồi Vị Thế Nghĩa Tử Siêu Nhiên";

const H2_HEADINGS = [
  "Dẫn Nhập: Chiều Kích Hiện Sinh Của Sự Cô Đơn Và Lời Hứa Mặc Khải",
  "Phân Tích Hiện Tượng Học Và Thần Học Về Khái Niệm \"Mồ Côi\"",
  "Nền Tảng Chú Giải Kinh Thánh Tin Mừng Gioan: Lời Hứa Không Bị Bỏ Rơi",
  "Thần Học Ba Ngôi Lấy Chúa Thánh Thần Làm Trung Tâm (Pneumatology)",
  "Bí Tích Học Và Tiến Trình Chữa Lành Vết Thương Tâm Linh",
  "Chiều Kích Giáo Hội Học: Hiệp Nhất Nhân Loại Và Kỷ Nguyên Hậu Babel",
  "Tích Hợp Đức Tin Trải Nghiệm: Thần Khí Trong Đời Sống Thường Nhật",
  "Tóm Lược Thần Học Về Đặc Ân Dưỡng Tử Siêu Nhiên (Supernatural Adoption)",
  "Kết Luận Chung Về Hành Trình Hóa Giải Nỗi Đau Mồ Côi",
  "Nguồn trích dẫn",
];

const H3_HEADINGS = [
  "Sự Mồ Côi Tự Nhiên Và Khát Vọng Hiện Sinh Về Tình Yêu Tuyệt Đối",
  "Giải Ảo Khái Niệm \"Linh Hồn Mồ Côi\" Trong Tín Lý Luyện Ngục",
  "Phê Phán Thần Học Về Kiến Tạo \"Tinh Thần Mồ Côi\" Trong Đời Sống Tâm Linh",
  "Bối Cảnh Văn Hóa Môn Đệ Học Và Khủng Hoảng Chia Ly Tại Bữa Tiệc Ly",
  "Đấng Bảo Trợ (Paraklêtos): Hiện Diện Thường Trực Thông Qua Hai Chức Năng Cốt Lõi",
  "Tình Yêu Và Việc Tuân Giữ Giới Răn Như Điều Kiện Của Sự Hiệp Thông Nội Tại",
  "Ngôi Vị Tính Của Tình Yêu Và Ân Huệ Chữa Lành",
  "Động Lực Nội Tại Của Sự Chữa Lành: Xuất Thần, Tự Hạ Và Kết Hợp",
  "Mô Thức Chữa Lành Từ Biến Cố Emmaus Đến Bàn Tiệc Thánh Thể",
  "Ân Huệ Thêm Sức Và Hệ Quả Biến Đổi Của Các Hoa Trái Thánh Thần",
  "Hiện Xuống Như Lời Giải Đáp Hoàn Hảo Cho Sự Rạn Nứt Babel",
  "Kỷ Nguyên Vatican II Và Lời Nguyện Xin Một Lễ Hiện Xuống Mới",
  "Ngôn Ngữ Phục Vụ Và Yêu Thương Như Giải Pháp Toàn Cầu",
  "Ba Lời Khuyên Định Hướng Hiện Sinh Của Đấng An Ủi",
  "Cầu Nguyện Liên Lỉ Và Hành Động Dấn Thân Theo Tinh Thần Tin Mừng",
  "Sự Hữu Hạn Của Việc Nhận Con Nuôi Trần Thế So Với Sự Hòa Giải Bản Thể",
];

// Tables data extracted from the document
const TABLE_1 = `| Đặc Điểm So Sánh | Khái Niệm Mồ Côi Tự Nhiên | Khái Niệm Linh Hồn Mồ Côi | Kiến Tạo "Tinh Thần Mồ Côi" |
|---|---|---|---|
| Đối tượng áp dụng | Trẻ em mất cha mẹ sinh học.² | Các linh hồn nơi Luyện ngục.³ | Tín hữu mang tổn thương tâm lý.⁴ |
| Bản chất sự thiếu vắng | Thiếu tình yêu, sự chăm sóc vật chất, giáo dục.² | Thiếu lời cầu nguyện từ người còn sống.³ | Cảm giác bị từ chối, tự ti, mặc cảm (chủ quan).⁴ |
| Góc độ Thần học | Vết thương khao khát Tình Yêu Tuyệt Đối.² | Vẫn được Chúa yêu thương, thuộc về Giáo hội.³ | Thiếu cơ sở Kinh Thánh, tạo ra sự lên án.⁴ |
| Giải pháp | Sự bảo trợ xã hội và dưỡng tử siêu nhiên. | Sự hiệp thông các thánh, cầu nguyện chung.³ | Từ bỏ thuật ngữ, ý thức về Thần Khí nghĩa tử.⁴ |`;

const TABLE_2 = `| Tiêu Chí | Đức Giêsu Kitô (Đấng Bảo Trợ Thứ Nhất) | Chúa Thánh Thần (Đấng Bảo Trợ Khác) |
|---|---|---|
| Trạng thái hiện diện | Hiện diện hữu hình, trong giới hạn thời gian và không gian lịch sử. | Hiện diện vô hình, nội tại ("ở trong"), xuyên suốt lịch sử.¹ |
| Vai trò chính | Mặc khải trọn vẹn về Chúa Cha, thực hiện ơn cứu độ qua Thập Giá. | Soi sáng, nhắc nhớ Chân Lý, thánh hóa và ban sức mạnh.¹ |
| Mối quan hệ với môn đệ | Đồng hành như người Thầy (Rabbi) bên ngoài.¹ | Ngự trị như nguyên lý sự sống bên trong tâm hồn.¹ |`;

const TABLE_3 = `| Đặc Điểm Biến Cố | Biến Cố Tháp Babel (Cựu Ước) | Biến Cố Hiện Xuống (Tân Ước) |
|---|---|---|
| Động cơ cốt lõi | Sự kiêu ngạo, tham vọng xây tháp lên trời tự tôn vinh bản thân.¹¹ | Sự khiêm nhường, chờ đợi ân sủng từ trời cao ban xuống.¹¹ |
| Hành động của Thiên Chúa | Xáo trộn ngôn ngữ, gây nhầm lẫn.¹¹ | Ban ân huệ nói tiếng lạ, giúp thấu hiểu kỳ công Thiên Chúa.¹¹ |
| Hệ quả đối với nhân loại | Bất đồng, chia rẽ, phân tán khắp mặt đất.¹¹ | Thấu hiểu, hiệp nhất, quy tụ về một thân thể Nhiệm thể.¹¹ |
| Ý nghĩa Thần học hiện sinh | Con người tự tạo ra sự mồ côi, tha hóa khỏi nguồn cội.¹¹ | Thánh Thần chữa lành sự mồ côi, kiến tạo gia đình nhân loại mới.¹¹ |`;

const TABLE_4 = `| Chiều Kích Khảo Sát | Sự Nhận Con Nuôi Trần Thế (Natural Adoption) | Sự Dưỡng Tử Siêu Nhiên (Supernatural Adoption) |
|---|---|---|
| Bản chất pháp lý và khởi nguồn | Thỏa thuận nhân đạo giữa con người với nhau, mang tính bù đắp. | Đặc ân ân sủng vô nhường, vô điều kiện từ tình yêu Thiên Chúa.¹⁵ |
| Tác động đến bản tính (Ontology) | Hoàn toàn không làm thay đổi bản tính sinh học của người được nhận. | Biến đổi bản thể sâu sắc, tuôn đổ Thần Khí làm con (Rom 8:15).⁵ |
| Mức độ chữa lành và hệ quả tâm lý | Có thể còn tồn đọng nỗi đau mất mát cội nguồn, khao khát cố hương.¹⁶ | Sự hòa giải hoàn hảo, chữa lành mọi chia cắt, thăng hoa bản tính.¹⁶ |
| Tính vĩnh cửu và sự bảo đảm | Bị chi phối bởi hoàn cảnh hữu hạn, thời gian và cái chết của con người. | Đồng hành vĩnh cửu, cam kết bất diệt, Thiên Chúa không bao giờ từ bỏ.² |`;

// Footnotes references
const FOOTNOTES = [
  { id: 1, text: "Các Bài Chú Giải và suy niệm Tin Mừng Chúa Nhật VI Phục Sinh", url: "https://giaodantanthaison.com/tin-chinh/phan-tich-va-chia-se-loi-chua-bai-giang/cac-bai-chu-giai-va-suy-niem-tin-mung-chua-nhat-vi-phuc-sinh-nam-a.html" },
  { id: 2, text: "Mồ côi — VietCatholic.net", url: "http://www.vietcatholic.net/News/Html/90193.htm" },
  { id: 3, text: "Cô hồn – Linh hồn mồ côi — Đạo Binh Đức Mẹ", url: "https://www.daobinh.com/tu-sach-tai-lieu/tu-vung-cong-giao/co-hon-linh-hon-mo-coi.htm" },
  { id: 4, text: "Can we leave the orphan spirit behind us, please? — David Tensen", url: "https://davidtensen.com/can-we-leave-the-orphan-spirit-behind-us-please/" },
  { id: 5, text: "Rô-ma 8:15-16 / BTT / Kinh Thánh — VietChristian", url: "https://vietchristian.com/kinhthanh/tim.asp?btt/44/8:15-16" },
  { id: 6, text: "What is the Doctrine of Adoption? — For The Church", url: "https://ftc.co/resource-library/articles/what-is-the-doctrine-of-adoption/" },
  { id: 7, text: "Bài Giảng Đức Thánh Cha — Lễ Chúa Thánh Thần Hiện Xuống Năm B", url: "https://hdgmvietnam.com/chi-tiet/bai-giang-duc-thanh-cha---le-chua-thanh-than-hien-xuong-nam-b" },
  { id: 8, text: "Về Thần Tính Và Ngôi Vị Tính Của Chúa Thánh Thần", url: "https://hdgmvietnam.com/chi-tiet/ve-than-tinh-va-ngoi-vi-tinh-cua-chua-thanh-than-41893" },
  { id: 9, text: "Chúa Thánh Thần Trong Đời Sống Kitô Hữu — Giáo Phận Đà Lạt", url: "https://giaophandalat.com/chua-thanh-than-trong-doi-song-kito-huu.html" },
  { id: 10, text: "Thánh Thể Chữa Lành", url: "https://legiomariaevn.com/chi-tiet-tin-tuc/2341/thanh-the-chua-lanh.html" },
  { id: 11, text: "Các Bài Suy niệm Lễ Chúa Thánh Thần Hiện Xuống — Giáo Phận Cần Thơ", url: "https://gpcantho.com/cac-bai-suy-niem-le-chua-thanh-than-hien-xuong/" },
  { id: 12, text: "Chúa Thánh Thần — Đấng Hướng Dẫn Giáo Hội — Giáo Phận Bắc Ninh", url: "https://giaophanbacninh.org/chua-thanh-than-dang-huong-dan-giao-hoi/" },
  { id: 13, text: "Các hoa trái của Chúa Thánh Thần", url: "https://liengiaophan.de/tam-linh/1559-c%C3%A1c-hoa-tr%C3%A1i-c%E1%BB%A7a-ch%C3%BAa-th%C3%A1nh-th%E1%BA%A7n.html" },
  { id: 14, text: "Sống Đức Tin Trong Công Việc Và Đời Sống Hằng Ngày — HĐGM Việt Nam", url: "https://hdgmvietnam.com/chi-tiet/song-duc-tin-trong-cong-viec-va-doi-song-hang-ngay-loi-moi-goi-tro-thanh-anh-sang-trong-moi-hanh-dong" },
  { id: 15, text: "Supernatural Adoption — Catholic Answers Encyclopedia", url: "https://www.catholic.com/encyclopedia/supernatural-adoption" },
  { id: 16, text: "A Caution about Orphan Care and Adoption Theology — Gospel-Centered Family", url: "https://gospelcenteredfamily.com/blog/a-caution-about-orphan-care-and-adoption-theology" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[""]/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .trim();
}

/**
 * Extracts TOC items from the structured headings.
 */
export function extractTocItems(): TocItem[] {
  const items: TocItem[] = [];

  // We go through the H2 headings
  const h2Order = [...H2_HEADINGS];
  // H3 headings belong to their parent H2s based on document order
  const h3Order = [...H3_HEADINGS];

  // Build ordered list from document structure
  // Based on the document, we know the ordering
  const structure: { text: string; level: number }[] = [
    { text: h2Order[0], level: 2 }, // Dẫn Nhập
    { text: h2Order[1], level: 2 }, // Phân Tích Hiện Tượng Học
    { text: h3Order[0], level: 3 }, // Sự Mồ Côi Tự Nhiên
    { text: h3Order[1], level: 3 }, // Giải Ảo
    { text: h3Order[2], level: 3 }, // Phê Phán
    { text: h2Order[2], level: 2 }, // Nền Tảng Chú Giải
    { text: h3Order[3], level: 3 }, // Bối Cảnh Văn Hóa
    { text: h3Order[4], level: 3 }, // Đấng Bảo Trợ
    { text: h3Order[5], level: 3 }, // Tình Yêu Và Việc Tuân Giữ
    { text: h2Order[3], level: 2 }, // Thần Học Ba Ngôi
    { text: h3Order[6], level: 3 }, // Ngôi Vị Tính
    { text: h3Order[7], level: 3 }, // Động Lực Nội Tại
    { text: h2Order[4], level: 2 }, // Bí Tích Học
    { text: h3Order[8], level: 3 }, // Mô Thức Chữa Lành
    { text: h3Order[9], level: 3 }, // Ân Huệ Thêm Sức
    { text: h2Order[5], level: 2 }, // Chiều Kích Giáo Hội Học
    { text: h3Order[10], level: 3 }, // Hiện Xuống
    { text: h3Order[11], level: 3 }, // Kỷ Nguyên Vatican II
    { text: h3Order[12], level: 3 }, // Ngôn Ngữ Phục Vụ
    { text: h2Order[6], level: 2 }, // Tích Hợp Đức Tin
    { text: h3Order[13], level: 3 }, // Ba Lời Khuyên
    { text: h3Order[14], level: 3 }, // Cầu Nguyện Liên Lỉ
    { text: h2Order[7], level: 2 }, // Tóm Lược Thần Học
    { text: h3Order[15], level: 3 }, // Sự Hữu Hạn
    { text: h2Order[8], level: 2 }, // Kết Luận
  ];

  for (const item of structure) {
    items.push({
      id: slugify(item.text),
      text: item.text,
      level: item.level,
    });
  }

  return items;
}

/**
 * Processes the raw text content into proper Markdown format.
 */
export function processContent(rawContent: string): string {
  const lines = rawContent.split(/\r?\n/);
  const processedLines: string[] = [];

  // Track which table data lines we've processed
  const tableDataLineNumbers = new Set<number>();

  // Identify table row lines (lines 17-36, 50-61, 91-105, 128-142)
  const tableRanges = [
    { start: 16, end: 35, table: TABLE_1 },
    { start: 49, end: 61, table: TABLE_2 },
    { start: 90, end: 105, table: TABLE_3 },
    { start: 127, end: 142, table: TABLE_4 },
  ];

  for (const range of tableRanges) {
    for (let i = range.start; i <= range.end; i++) {
      tableDataLineNumbers.add(i);
    }
  }

  // Also skip reference lines 148-165
  const refLineNumbers = new Set<number>();
  for (let i = 147; i < lines.length; i++) {
    refLineNumbers.add(i);
  }

  let tableInserted: Record<number, boolean> = {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Skip empty lines between table rows
    if (tableDataLineNumbers.has(i)) {
      // Insert table markdown at the start of each table range
      for (const range of tableRanges) {
        if (i === range.start && !tableInserted[range.start]) {
          processedLines.push("");
          processedLines.push(range.table);
          processedLines.push("");
          tableInserted[range.start] = true;
        }
      }
      continue;
    }

    // Skip reference lines - we'll add footnotes section
    if (refLineNumbers.has(i)) {
      continue;
    }

    // Skip empty lines
    if (!line) {
      processedLines.push("");
      continue;
    }

    // Skip the H1 title since it's rendered in the hero header
    if (line === H1_TITLE) {
      continue;
    }

    // Check if H2 heading
    if (H2_HEADINGS.includes(line)) {
      processedLines.push("");
      processedLines.push(`## ${line}`);
      processedLines.push("");
      continue;
    }

    // Check if H3 heading
    if (H3_HEADINGS.includes(line)) {
      processedLines.push("");
      processedLines.push(`### ${line}`);
      processedLines.push("");
      continue;
    }

    // Process footnote references in text
    // The document uses format like: "text.1" or "text.11" where the number is a footnote ref
    let processedLine = line;
    // Match footnote pattern: word/punctuation followed by a number (1-16) that is a footnote
    processedLine = processedLine.replace(
      /([\p{L}\)\]"»'\.])(\.?)(\d{1,2})(?=\s|$|[,;:!?\)])/gu,
      (match, prefix, dot, num) => {
        const footnoteNum = parseInt(num);
        if (footnoteNum >= 1 && footnoteNum <= 16) {
          return `${prefix}${dot}<sup class="footnote-ref" data-note="${footnoteNum}">${footnoteNum}</sup>`;
        }
        return match;
      }
    );

    processedLines.push(processedLine);
  }

  // Add footnotes section
  processedLines.push("");
  processedLines.push("");
  processedLines.push('<div class="ornamental-divider">✦ ✦ ✦</div>');
  processedLines.push("");
  processedLines.push("");
  processedLines.push('<div class="footnotes-section">');
  processedLines.push("<ol>");
  for (const fn of FOOTNOTES) {
    processedLines.push(
      `<li>${fn.text} — <a href="${fn.url}" target="_blank" rel="noopener noreferrer">${fn.url}</a></li>`
    );
  }
  processedLines.push("</ol>");
  processedLines.push("</div>");

  return processedLines.join("\n");
}
