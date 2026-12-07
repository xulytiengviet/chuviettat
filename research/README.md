# Kho dữ liệu nghiên cứu v1.4

Long Ngo · Chữ Viết Tắt

Website giữ nguyên giao diện tối giản và 1692 dòng tra cứu. Công cụ SQLite độc lập dùng Python 3, không cần cài thư viện.

```sh
python tools/build_dictionary.py build --phonetic /path/to/non-vietnamese-words.csv
python tools/build_dictionary.py lookup ATF
python tools/build_dictionary.py lookup camera --kind phonetic
python -m unittest discover -s tools -p "test_*.py"
```

Nếu không có CSV, bỏ --phonetic để tạo cơ sở dữ liệu viết tắt. Tệp SQLite được xây dựng nguyên tử, kiểm tra toàn vẹn, có SHA-256 từng đầu vào, phiên bản schema, chỉ mục mã và truy vấn tham số hóa. Mỗi dòng giữ định danh hoặc số thứ tự nguồn. Bản CSV có 17.716 dòng; giữ cả các dòng trùng để truy vết. View review_candidates chỉ là giao cắt khóa chuẩn hóa, không phải kết luận hai mục có cùng nghĩa hoặc cùng cách đọc. Không hiển thị các kết quả phiên âm này như nghĩa viết tắt.

Nguồn tham chiếu: [minhqnd/dictionary](https://github.com/minhqnd/dictionary), [dict.minhqnd.com](https://dict.minhqnd.com). ZIP chỉ chứa mã nguồn, không chứa dictionary.db; tác giả công bố mã MIT, dữ liệu/API CC BY-SA 4.0. Không sao chép dữ liệu hoặc mã từ dự án này; chỉ tham khảo kiến trúc SQLite. Khi nhập dữ liệu upstream trong tương lai, cần kiểm tra điều khoản nguồn, ghi công và tách giấy phép tương ứng.

CSV không có giấy phép trong tệp, không đưa vào repo công khai; nhập tại máy cục bộ. Mã nguồn mới MIT; quyền đối với dữ liệu gốc chưa được xác minh. Các tệp SQLite và nguồn CSV cục bộ được loại khỏi Git. Không suy diễn nghĩa hoặc tự chuyển từ ngoại ngữ thành chữ viết tắt.

Xem `data/expansion-audit.json` để kiểm tra số lượng bổ sung theo chuyên ngành và trạng thái thẩm định. Xây dựng lại SQLite sau mỗi lần thay đổi dữ liệu.

## Corpus 100K

Xem [CORPUS100K.md](CORPUS100K.md) để nhập ứng viên, duyệt nghĩa và kiểm tra quyền dữ liệu. Công cụ SQLite hiện tại vẫn hỗ trợ tra cứu rộng; case-sensitive notation được phân biệt chính xác trong website.

## v1.6

Tiếng lóng: [SLANG-SOURCES.md](SLANG-SOURCES.md). 84 dòng bổ sung và 3 dòng được gắn dẫn chứng; trạng thái review.

# VAC-100K — v1.7–v1.9 accelerated release

v1.7 Social Media Corpus: ingest attached English-Vietnamese tables (215 source rows, six groups). v1.8 Teencode: distinguish contractions, informal variants, abbreviations and numeric forms. v1.9 Contextual Slang Dictionary: lexical code + context query, e.g. ATM máy rút tiền / ATM ngay lúc này, MD bác sĩ / MD giám đốc. No ML or automatic certainty claims. v2.0 remains target 100000 distinct pairs.

New public rows: 134; 69 existing rows linked to source evidence; 20 uncertain source rows in research/english-candidates.json, not embedded. 8 compound entries split. Source line numbers retained in research/english-intake.json. Editorial corrections and notes in data/corpus100k-audit.json; independent source verification pending. No full source prose copied. Existing legacy senses preserved. No private social data collected.

# Gen Z 217 — v1.9.1

Nguồn do người dùng cung cấp, 217 mục, 24 diễn giải bị cắt cuối. 200 mục mới, 17 mục liên kết với nghĩa đã có. Chỉ dùng phần nguồn còn đọc được; nghĩa diễn giải ngắn, không sao chép toàn văn. Các dạng đầy đủ tiếng Anh của mã CV, GPA, DTR, IYKYK, MVP, OP, OT... là bổ sung biên tập, chưa xác minh độc lập. Không khẳng định hiệu quả mewing. Phân loại general_term cho từ ngữ thông dụng; không tính là chữ viết tắt. Giữ đa nghĩa OP, OT, Cap, NPC. Nguồn line và ordinal trong evidence; danh mục tiếp nhận genz217-intake.json. Các mục mới status=review. Không thay đổi giao diện tối giản.
