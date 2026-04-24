---
name: cloudflare-local-deploy
description: Deprecated. Use ngrok-local-deploy instead for local public tunnel testing before production push.
---

# Cloudflare Local Deploy (Deprecated)

Skill này đã ngừng dùng trong workspace này.
Hãy dùng `ngrok-local-deploy` cho toàn bộ quy trình local tunnel test.

## Quy trình
1.  **Chỉnh sửa code (local):** Hoàn tất các thay đổi code cần thiết.
2.  **Chuẩn bị môi trường:** Đảm bảo `cloudflared` đã được cài đặt và xác thực (ví dụ: `cloudflared tunnel login`).
    *   `cloudflared` sẽ chạy trong một `exec` session riêng.
3.  **Deploy local (Cloudflare Tunnel):** Dùng script `start-tunnel.js` để khởi chạy Cloudflare Tunnel, expose cổng local của ứng dụng ra một URL công khai.
    *   Ứng dụng local cần đang chạy trên một cổng cụ thể (ví dụ: `http://localhost:3000`).
4.  **Test ứng dụng:** Dùng URL công khai do Cloudflare Tunnel cung cấp để kiểm tra ứng dụng.
5.  **Xin xác nhận trước khi push:** Sau khi kiểm tra local xong và mọi thứ hoạt động đúng, phải hỏi lại user để xác nhận đồng ý push production.
6.  **Push lên GitHub (production):** Chỉ commit và push khi user đã xác nhận rõ ràng.

## Helper script
Sử dụng `scripts/start-tunnel.js` để khởi tạo và quản lý tunnel.

### `scripts/start-tunnel.js`
Script này sẽ:
-   Kiểm tra sự tồn tại của `cloudflared`.
-   Sử dụng `cloudflared tunnel run <TUNNEL_NAME>` hoặc `cloudflared tunnel --url http://localhost:<PORT>` để tạo tunnel.
-   In ra URL công khai.

**Cách dùng:**
```bash
node scripts/start-tunnel.js --port <PORT_CỦA_ỨNG_DỤNG_LOCAL> --tunnel-name <TÊN_TUNNEL_DUY_NHẤT>
# hoặc dùng biến môi trường
PORT=3000 TUNNEL_NAME=my-app node scripts/start-tunnel.js
```

**Yêu cầu:**
-   `cloudflared` phải được cài đặt và có quyền truy cập.
-   `TUNNEL_NAME` phải là duy nhất hoặc bạn có thể dùng `--url` trực tiếp.
-   Ứng dụng local phải đang chạy trên `<PORT_CỦA_ỨNG_DỤNG_LOCAL>`.

## Biến môi trường quan trọng (cho Cloudflare Tunnel)
-   `CLOUDFLARE_TUNNEL_TOKEN`: Nếu bạn dùng token cho tunnel không quản lý bởi `cloudflared tunnel login`.
-   `CLOUDFLARE_ACCOUNT_ID`: ID tài khoản Cloudflare của bạn.

## Ghi nhớ
-   Sau khi test xong, cần đóng tunnel (`process kill` session nếu cần) để tránh tài nguyên bị chiếm dụng.
-   Quy trình này bắt buộc cho mọi task lập trình: local first qua Cloudflare Tunnel, test xong phải xin xác nhận user rồi mới được push production.
-   Deploy production vẫn qua GitHub/Vercel/Netlify như cũ.
