# Chữ Viết Tắt v1.1 — tra cứu Việt–Anh

Phục dựng Chuviettat.com từ trang chủ lưu ngày 28/02/2019 và ZIP chuviettat_data.zip do người dùng cung cấp. Giao diện đen trắng, HTML/CSS/JS thuần, không ảnh, không backend, không CDN. Mở index.html trực tiếp hoặc dùng GitHub Pages.

## Dữ liệu
- 450 dòng mới, 18 tệp nguồn (A B C D E G H I K L M N O P Q R S T), mỗi tệp 25 dòng.
- 361 dòng có hai trường nghĩa; 89 dòng chỉ còn một trường vì TXT mất thông tin cột trống. Giữ nguyên trong trường single; không tự điền vào cột Việt/Anh.
- 398 mã nếu không phân biệt hoa thường trong bộ 450 dòng. Không xóa các nghĩa khác nhau hay các dòng lịch sử.
- 24 dòng trang chủ giữ lại riêng, gồm 10 thống kê thiếu nghĩa và 2 ABC thiếu nghĩa. Tổng 474 dòng lịch sử, không phải 474 mã duy nhất.
- data/A-G.txt, H-N.txt, O-T.txt: bản trích dòng theo thứ tự nguồn, phân cách |; mỗi nhóm 150 dòng. SHA-256 kiểm tra trong tests/site.test.cjs.
- data/dictionary.json: dữ liệu cấu trúc id/code/vi/en/single/source, có tên tệp nguồn và STT.
- index.html chứa toàn bộ bảng tĩnh, dùng được ngoại tuyến và đọc được khi JS tắt. Không cần fetch.
- Dữ liệu chỉ gồm trang đầu của 18 danh mục, không phải toàn bộ website lịch sử; thiếu F J U V W X Y Z trong ZIP mới. Giữ chính tả, nghĩa và thuật ngữ cũ như nguồn, không chứng nhận chính xác chuyên ngành.

## Tra cứu
Tìm theo chữ tắt hoặc nghĩa Việt/Anh, không dấu, không phân biệt hoa thường. Ưu tiên mã chính xác, hỗ trợ khớp ký hiệu rút gọn, lọc A–Z và #, phân trang 25/50/100. Nghĩa đơn tìm bằng chế độ Tất cả. Mục cá nhân lưu LocalStorage; xuất JSON kết quả hoặc dữ liệu cá nhân. Không gửi thông tin lên máy chủ.

## Kiểm tra
```sh
node --test tests/site.test.cjs
```
Các kiểm tra gồm checksum nguồn, số dòng, mã trùng, tìm kiếm hai chiều, dấu tiếng Việt, cú pháp và HTML. Không thay thế kiểm thử trình duyệt đầu cuối.

## GitHub Pages
Settings → Pages → Deploy from a branch → main → /(root) → Save.
Website: https://xulytiengviet.github.io/chuviettat/
Nguồn lịch sử: https://web.archive.org/web/20190228102004/http://www.chuviettat.com/
Giữ bản quyền lịch sử năm 2015. Bài viết/trang con chưa có toàn văn được giữ liên kết gốc.
