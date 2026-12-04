# Học tiếng Anh cùng Nữ Thúy Hằng

Web tiếng Việt học tiếng Anh theo lớp 1–12. Các chủ đề là nội dung bổ trợ, được sắp xếp theo độ khó và không gắn với một bộ sách cụ thể. Mỗi bài có phát âm, ví dụ, bài kiểm tra 5 câu, quiz 30 giây và ghép cặp từ.

## Chạy trên máy

Yêu cầu Node.js 22.12 trở lên.

```sh
npm ci
npm run dev
```

Ứng dụng hỗ trợ học thử và lưu kết quả trong trình duyệt. Để bật tài khoản và lưu kết quả qua thiết bị, sao chép `.env.example` thành `.env.local` rồi điền URL dự án và publishable key của Supabase.

## Supabase và Vercel

1. Áp dụng các migration trong `supabase/migrations` theo thứ tự tên tệp vào dự án Supabase. Supabase Auth dùng email và mật khẩu. Bảng `quiz_attempts` bật RLS để mỗi tài khoản đọc và ghi kết quả của chính mình.
2. Nhập kho GitHub vào Vercel với preset **Vite**. Thêm `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY` vào môi trường Vercel rồi triển khai. Các biến Vite xuất hiện trong mã trình duyệt, vì vậy chỉ dùng publishable key.
3. Trong **Supabase → Authentication → URL Configuration**, đặt **Site URL** bằng địa chỉ Vercel chính thức và thêm các địa chỉ thử được phép vào **Redirect URLs**. Sau đó thử đăng ký, xác nhận thư, hoàn thành bài luyện và tải lại trang tiến độ.

Kết quả học thử nằm trong trình duyệt và tách khỏi lịch sử của tài khoản. Điểm dùng để tự luyện, được tính trong trình duyệt.
