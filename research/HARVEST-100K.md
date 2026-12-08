# VAC-100K — nhập nguồn lớn theo lô

Mục tiêu 100.000 cặp đã xác minh, không phải 100.000 dòng thử nghiệm.

## Nguồn và cách chạy

- Wikidata: https://www.wikidata.org/wiki/Property:P1813 (CC0). P1813 là tên rút gọn, không tự động xem là chữ viết tắt. Tạo truy vấn giới hạn theo ngôn ngữ và phân trang:
  `node tools/harvest100k.cjs query vi 1000 0`
  Chạy tại https://query.wikidata.org/, tải JSON rồi:
  `node tools/harvest100k.cjs wikidata export.json candidates.jsonl`
  OFFSET có thể chậm và dữ liệu có thể đổi giữa các lần truy vấn. Dùng snapshot/dump cho quy mô lớn; khử trùng xuyên lô.
- Kaikki: https://kaikki.org/dictionary/ (dữ liệu Wiktionary, giữ nguồn trang, snapshot, giấy phép CC BY-SA tương ứng; xác minh điều khoản snapshot trước nhập). Chỉ nhận nghĩa có nhãn viết tắt/acronym/initialism, không nhập cả từ điển:
  `node tools/harvest100k.cjs kaikki english-edition.jsonl.gz candidates.jsonl YYYY-MM-DD`
  Công cụ xử lý dòng theo luồng; không tự tải, không tự dịch. Các file ứng viên không phải dữ liệu công bố. Tiếng Anh trong gloss không được gắn thành nghĩa Việt.
- PanLex: https://panlex.org/license/ (CC0), dùng làm từ điển đối chiếu ngôn ngữ dân tộc, không tự xem cặp dịch là viết tắt.
- MACRONYM: https://aclanthology.org/2022.coling-1.292/; dữ liệu CC BY-NC-SA, chỉ dùng nghiên cứu phù hợp giấy phép, không nhập kho công khai hiện tại.
- Lịch sử Việt Nam: phân kỳ, lưu tên gọi theo nguồn sử liệu và niên đại; không quy tên cổ là chữ viết tắt. Phương ngữ: ghi vùng và ngữ cảnh, không đồng nhất dân tộc với phương ngữ. Hmong Trắng, Khmer và các ngôn ngữ khác cần người nói bản ngữ tham gia duyệt.

## Cổng xuất bản

JSONL ứng viên có status=candidate, rightsReviewed=false. Duyệt nghĩa và quyền sử dụng từng lô, giữ nguồn, người duyệt thật, ngày duyệt; chuyển sang mảng approved.json, sau đó dùng công cụ merge hiện tại. CC BY-SA giữ giấy phép tương ứng trên phần dữ liệu nguồn; MIT chỉ áp dụng mã nguồn dự án. Tên rút gọn, phương ngữ, tiếng dân tộc và emoji là các loại riêng, không tính vào chữ viết tắt nghiêm ngặt. Theo dõi riêng số nghĩa Việt, số abbreviation có nghĩa Việt, số approved. Kiểm tra snapshot thật trước công bố, không dùng mẫu giả lập để bù chỉ tiêu.
