# Chữ Viết Tắt

Công cụ tra cứu chữ viết tắt Việt–Anh tối giản. Phát triển: Long Ngo.

- Website: https://xulytiengviet.github.io/chuviettat/
- Tìm theo chữ tắt hoặc nghĩa; lọc A–Z, số và ký hiệu; không phân biệt hoa thường hoặc dấu tiếng Việt.
- Dữ liệu 3646 dòng; mục tiêu 100.000 chưa đạt.
- 89 dòng từ tệp nguồn có một trường nghĩa chưa xác định cột, hiển thị không gắn nhãn ngôn ngữ.
- Dữ liệu cá nhân lưu cục bộ theo khóa LocalStorage tương thích phiên bản trước.
- Không có menu, bài viết, hình ảnh, liên kết lịch sử, analytics, CDN, backend hoặc yêu cầu mạng khi tra cứu.
- Mở index.html trực tiếp hoặc triển khai GitHub Pages nhánh main, thư mục root.
- data/dictionary.json chứa dữ liệu có nguồn gốc để nghiên cứu; index.html nhúng dữ liệu tra cứu để dùng ngoại tuyến. Không nhập các mục chỉ có mã nhưng không có nghĩa từ trang chủ.
- Kiểm tra: node --test tests/site.test.cjs

## Giấy phép

Mã nguồn mới: MIT, Copyright (c) 2026 Long Ngo. Dữ liệu trích từ bản lưu do người dùng cung cấp không mặc nhiên được cấp phép MIT; quyền đối với nội dung nguồn thuộc chủ thể tương ứng. Không khẳng định đã xác minh giấy phép dữ liệu. Dữ liệu có thể chứa lỗi chính tả và thuật ngữ cũ.

## Kho nghiên cứu v1.3

[Hướng dẫn xây dựng SQLite và nhập nguồn phiên âm](research/README.md). Website chỉ tra cứu chữ viết tắt; từ ngoại ngữ được giữ riêng.

## v1.4 — Data Expansion

- Ngôn ngữ mạng: 36 dòng mới
- Quản lý và hành chính: 30 dòng mới
- Giáo dục và khoa học: 33 dòng mới
- Công nghệ thông tin và AI: 64 dòng mới
- GIS và xây dựng: 27 dòng mới
- Kinh tế và tổ chức: 40 dòng mới
- Y tế và môi trường: 24 dòng mới

Các mục bổ sung có category, source, status=review (chưa thẩm định độc lập). Dạng rút gọn hội thoại đối chiếu wordsData.js trong ZIP vietnamesewords-main (63 mục gốc, không thấy giấy phép trong ZIP); chỉ dùng cặp chữ tắt/nghĩa ngắn mang tính từ vựng, không sao chép mã, phần mô tả dài hoặc bản dịch nguyên bộ. Các thuật ngữ chuyên ngành do biên soạn độc lập, không phải dữ liệu trích từ SQLite/API. CSV 17.716 dòng phiên âm chỉ dùng cục bộ trong kho nghiên cứu; CEO và CFO có nghĩa biên soạn độc lập. ZIP minhqnd/dictionary không chứa dictionary.db; dữ liệu/API công bố CC BY-SA 4.0, mã nguồn MIT. Không nhập nguyên bộ dữ liệu hoặc phiên âm chưa rõ quyền. MIT áp dụng mã nguồn của Long Ngo, không mặc nhiên áp dụng cho dữ liệu.

## v1.5 Corpus100K

1608 dòng tra cứu (gồm ký hiệu và biến thể), 892 bổ sung, 87 từ g2p-hamster Apache-2.0 đã chọn lọc nghĩa, không nhập phiên âm. 118 ký hiệu nguyên tố IUPAC; 40 ký hiệu đơn vị BIPM. Nghĩa tiếng Việt tự biên soạn, chưa thẩm định độc lập. Các mục mới hiển thị chuyên ngành, nhãn chờ thẩm định nếu review. Kiểm thử 100.000 dòng giả lập chỉ là kiểm tra sức chứa, không xuất bản dữ liệu giả. MIT cho mã nguồn, dữ liệu bên thứ ba giữ giấy phép tương ứng.

- Pipeline Corpus100K: [research/CORPUS100K.md](research/CORPUS100K.md). Nguồn mới chỉ được nhập sau duyệt nghĩa và giấy phép; kiểm thử giả lập không được tính vào kho thật.

## v1.6 — Slang & Gen Z

84 dòng mới; 3 dòng đã có được gắn dẫn chứng bổ sung. Phân loại chữ viết tắt, tiếng lóng, cụm từ lóng, mã số, cách nói bóng, biến thể phát âm; hiện nhãn ngữ cảnh trên kết quả. Tài liệu nguồn và chú thích: research/SLANG-SOURCES.md. Không xác minh độc lập từng bài báo. Không sao chép văn bản nguồn dài. Xem data/corpus100k-audit.json.

# VAC-100K — v1.7–v1.9 accelerated release

v1.7 Social Media Corpus: ingest attached English-Vietnamese tables (215 source rows, six groups). v1.8 Teencode: distinguish contractions, informal variants, abbreviations and numeric forms. v1.9 Contextual Slang Dictionary: lexical code + context query, e.g. ATM máy rút tiền / ATM ngay lúc này, MD bác sĩ / MD giám đốc. No ML or automatic certainty claims. v2.0 remains target 100000 distinct pairs.

New public rows: 134; 69 existing rows linked to source evidence; 20 uncertain source rows in research/english-candidates.json, not embedded. 8 compound entries split. Source line numbers retained in research/english-intake.json. Editorial corrections and notes in data/corpus100k-audit.json; independent source verification pending. No full source prose copied. Existing legacy senses preserved. No private social data collected.

# Gen Z 217 — v1.9.1

Nguồn do người dùng cung cấp, 217 mục, 24 diễn giải bị cắt cuối. 200 mục mới, 17 mục liên kết với nghĩa đã có. Chỉ dùng phần nguồn còn đọc được; nghĩa diễn giải ngắn, không sao chép toàn văn. Các dạng đầy đủ tiếng Anh của mã CV, GPA, DTR, IYKYK, MVP, OP, OT... là bổ sung biên tập, chưa xác minh độc lập. Không khẳng định hiệu quả mewing. Phân loại general_term cho từ ngữ thông dụng; không tính là chữ viết tắt. Giữ đa nghĩa OP, OT, Cap, NPC. Nguồn line và ordinal trong evidence; danh mục tiếp nhận genz217-intake.json. Các mục mới status=review. Không thay đổi giao diện tối giản.

# v1.9.2 — Gen Z, Teencode & Emoji

Source: three user-supplied files, 63 JS groups (83 variants), 145 slang CSV rows, 73 emoji CSV rows. Repository https://github.com/NandKishor-10/gen-Z-directory has no license or static slang dataset in inspected tree; app calls Supabase. No remote data retrieved, no upstream code copied. It informs architecture only.

{
  "slang": {
    "added": 103,
    "linked": 37,
    "candidate": 6
  },
  "emoji": {
    "added": 65,
    "linked": 0,
    "candidate": 8
  },
  "words": {
    "added": 34,
    "linked": 47,
    "candidate": 2
  }
}

One slang source (Asl) has two senses. Source row counts differ from outcome counts. Held items are kept in research/genz192-candidates.json (term and reason only), not public search. Definitions independently phrased in Vietnamese, review pending. Emoji are Unicode text, not pictures, and meanings depend on context. Variation selectors and spaces ignored for emoji exact lookup. The MIT license applies to original software, not unknown third-party datasets. See corpus100k-audit.json for metrics; 100K remains target.

# VAC-100K v1.9.3 — multilingual foundation

3646 mixed lookup records; 1200 new CC0 English source pairs, 218 editorial seed records. Target 100,000 is not reached. 80 defined domains, 19 language profiles; taxonomy does not imply data coverage. Five Khmer/White Hmong lexical examples are not abbreviations; other minority-language profiles are metadata only. English-only records explicitly show missing Vietnamese. Historical names are not ancient abbreviations. Distinguish dialect usage from ethnicity and language. 

CC0 source: https://github.com/unitedstates/acronym, exact blobs in audit; snapshot may contain obsolete names; not official current nomenclature. MIT for original software only. Other sources for future candidate acquisition: Wikidata P1813 CC0; Kaikki/Wiktionary (retain attribution and applicable CC BY-SA); PanLex CC0 (translation lexicon, not an abbreviation dictionary); MACRONYM (research only, CC BY-NC-SA data). No full downloads of these sources in this release. Do not claim 100K or 50 filled domains.

- [VAC-100K batch ingestion](research/HARVEST-100K.md): source candidate extraction, no automatic publication.
