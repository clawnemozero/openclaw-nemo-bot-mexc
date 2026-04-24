
## Quy trình Phát triển mới (ngrok Tunnel) - 2026-04-18
Từ giờ, tất cả các yêu cầu lập trình sẽ tuân thủ quy trình sau:
1.  **Sửa code (local):** Thực hiện các thay đổi code trong môi trường local.
2.  **Deploy local (ngrok Tunnel):** Sử dụng skill `ngrok-local-deploy` để expose ứng dụng local ra một URL công khai tạm thời thông qua ngrok.
3.  **Test (local URL):** Kiểm tra ứng dụng bằng URL công khai từ ngrok.
4.  **Xác nhận trước push:** Sau khi test local xong, phải hỏi và chờ Nemo xác nhận đồng ý.
5.  **Push (GitHub):** Chỉ commit/push code lên GitHub (production) sau khi có xác nhận ở bước 4.

### Skill liên quan
-   `ngrok-local-deploy`: Skill quản lý ngrok tunnel và quy trình deploy/test local.

### Lưu ý
-   Đảm bảo `ngrok` đã được cài đặt và cấu hình authtoken trước khi dùng skill này.
-   Deploy production vẫn qua GitHub/Vercel/Netlify như cũ.

## Project `openclaw-nemo-bot-mexc` - Hoàn tất - 2026-04-24
**Status:** ✅ Hoàn tất, sẵn sàng push

**Tính năng:**
- Firebase login: `mexc-kien@gmail.com` / `UPJiRMwWRx`
- Token lưu trong `token.json`
- Server Express ở port 3000
- Ngrok tunnel: `https://preteen-discard-illicitly.ngrok-free.dev`

**API Endpoints:**
- `GET /api/status` - Trạng thái server
- `GET /api/token` - Thông tin token
- `GET /api/user` - User info (mexc-kien)
- `GET /api/configs` - Cấu hình
- `GET /api/strategy` - Danh sách strategy
- `POST /api/strategy` - Tạo strategy
- `PUT /api/strategy/:id` - Cập nhật strategy
- `DELETE /api/strategy/:id` - Xóa strategy
- `POST /api/strategy/deleteMany` - Xóa nhiều strategy
- `POST /api/v2/strategy/turnOnMany` - Bật nhiều strategy
- `POST /api/v2/strategy/turnOffMany` - Tắt nhiều strategy

**Test:**
- Login thành công ✅
- Token lưu ✅
- Tất cả endpoint hoạt động ✅
- Ngrok tunnel chạy ✅
