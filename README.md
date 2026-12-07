# Chữ Viết Tắt

Công cụ tra cứu chữ viết tắt Việt–Anh tối giản. Phát triển: Long Ngo.

- Website: https://xulytiengviet.github.io/chuviettat/
- Tìm theo chữ tắt hoặc nghĩa; lọc A–Z, số và ký hiệu; không phân biệt hoa thường hoặc dấu tiếng Việt.
- Dữ liệu 462 dòng: 450 dòng từ tệp tra cứu và 12 dòng có nghĩa từ bản lưu trang chủ; giữ đa nghĩa, không suy diễn nghĩa còn thiếu.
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
