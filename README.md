# Kachiusa — Photography Portfolio

Website portfolio 13 trang, HTML/CSS/JS thuần, không cần build.

## Cấu trúc
- `index.html`: nội dung (chữ, liên kết), chia theo từng PAGE
- `style.css`: giao diện và hiệu ứng
- `script.js`: chuyển cảnh, điều hướng
- `page-01.jpg` … `page-13.jpg`: ảnh nền từng trang

## Xem thử
Mở `index.html` bằng trình duyệt (cần mạng để tải phông chữ).

## Đưa lên GitHub Pages
1. Tạo repository mới (Public).
2. Giải nén, chọn **Add file → Upload files**, kéo toàn bộ file (không có thư mục con) vào rồi Commit.
3. Vào **Settings → Pages**, chọn *Deploy from a branch*, nhánh `main`, thư mục `/ (root)`.
4. Đợi vài phút, địa chỉ web hiện ngay trên trang đó.

## Chỉnh sửa
- **Chữ:** sửa nội dung trong thẻ `<span class="t ...">`; mỗi thẻ là một dòng. `left`, `top` là vị trí, `font-size` là cỡ chữ.
- Nếu dòng mới dài hơn hoặc ngắn hơn nhiều, xóa thuộc tính `data-w` của dòng đó để chữ không bị co giãn.
- **Ảnh:** thay file `page-XX.jpg` (giữ nguyên tên, tỉ lệ 16:9). Mỗi ảnh là cả một trang, không gồm phần chữ sửa được.
- **Chữ viết tay** nằm trong ảnh, không sửa được bằng HTML.
- **Liên kết liên hệ:** tìm `class="hot"` ở trang 13 (sửa cả chữ hiển thị và `href`).
