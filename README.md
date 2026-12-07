# Chữ Viết Tắt

Bản phục dựng tối giản đen trắng của trang chủ **chuviettat.com**, dựa trên bản lưu Wayback Machine ngày 28/02/2019 do người dùng cung cấp.

- [Nguồn lịch sử](https://web.archive.org/web/20190228102004/http://www.chuviettat.com/)
- [Website dự kiến khi bật Pages](https://xulytiengviet.github.io/chuviettat/)

## Phạm vi

| Hạng mục | Phục hồi |
| --- | ---: |
| CVT mới / hay nhất | 7 dòng (2 dòng ABC không có nghĩa) |
| Ví dụ trong hướng dẫn và thư ngỏ | 7 dòng |
| CVT xem nhiều nhất | 10 dòng và số lượt xem lịch sử |
| Liên kết A–Z | 26 |
| Thư ngỏ | Toàn văn trong bản HTML |
| Bài viết, nghiên cứu, slide, video và liên kết website | Tiêu đề, mô tả và liên kết có trong nguồn |
| Hình ảnh, iframe, mã quảng cáo, theo dõi, thư viện cũ | Không đưa vào website |

24 dòng không đồng nghĩa với 24 mã duy nhất hoặc 24 nghĩa đã xác minh. Các nội dung nguồn có thể chứa sai sót, ví dụ các nghĩa của ABC; giữ nguyên để bảo tồn dữ liệu, không tự sửa hoặc suy diễn. Các mục thống kê không có nghĩa trong nguồn. Không có cơ sở dữ liệu máy chủ, mã nguồn máy tìm kiếm gốc, toàn văn trang con hay nội dung âm thanh/video trong ZIP; các trang con được dẫn về bản lưu, không cam kết còn truy cập được. Nội dung chữ có thể đọc từ ảnh được chuyển thành văn bản; hình ảnh và chi tiết thị giác không được phục dựng. Từ điển cá nhân là chức năng mới, không phải cơ sở dữ liệu gốc.

## Sử dụng

Mở `index.html` trong trình duyệt hiện đại hoặc chạy:

```sh
python -m http.server 8000
```

Mở http://localhost:8000. Tìm theo mã hoặc nghĩa, không phân biệt dấu và hoa thường. Bộ lọc A–Z kết hợp với truy vấn; nút Xóa lọc trở về toàn bộ dữ liệu. Mục cá nhân lưu cục bộ bằng localStorage, xuất JSON hoặc xóa được; không đồng bộ lên máy chủ. Không cần cài npm, CDN hay backend.

## Kiểm tra

```sh
node --test tests/site.test.cjs
```

Bài kiểm tra xác nhận cấu trúc, số dòng nguồn, liên kết A–Z, thống kê, không nhúng media và cú pháp JavaScript. Đây không phải kiểm thử trình duyệt đầu cuối hay kiểm định nội dung toàn bộ website lịch sử.

## GitHub Pages

Trong Settings → Pages, chọn Deploy from a branch → main → /(root) → Save. Website tĩnh có thể chạy trực tiếp từ nhánh main. Không cần workflow xây dựng. Trạng thái xuất bản phụ thuộc vào cấu hình Pages thực tế của repository.

## Bảo tồn

Giữ dòng bản quyền lịch sử năm 2015. Bản phục dựng không tự nhận là website gốc đang vận hành; không thay đổi quyền sở hữu nội dung gốc.
