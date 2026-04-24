---
name: ngrok-local-deploy
description: Expose local web apps via ngrok for non-production testing before any production push. Use when user asks to share a local app link for test/review.
---

# Ngrok Local Deploy

## Quy trình bắt buộc
1. Sửa code local.
2. Chạy app local (ví dụ `http://localhost:3000`).
3. Mở ngrok tunnel để tạo public URL test.
4. Test đầy đủ trên URL ngrok.
5. Hỏi user xác nhận rõ ràng trước khi commit/push production.

## Lệnh nhanh
- Chạy app static local:
  `serve -s <project-path> -l 3000`
- Mở tunnel:
  `ngrok http 3000 --log=stdout`

## Yêu cầu môi trường
- Cài `ngrok` CLI.
- Nếu ngrok yêu cầu tài khoản, cấu hình token:
  `ngrok config add-authtoken <TOKEN>`

## Ghi nhớ
- Đây là quy trình non-production (local test public).
- Không push production khi chưa có xác nhận user.
