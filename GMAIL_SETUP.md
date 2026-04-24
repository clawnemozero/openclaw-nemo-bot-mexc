# Hướng Dẫn Thiết Lập Gmail API

## Bước 1: Tạo Google Cloud Project
1. Truy cập https://console.cloud.google.com/
2. Nhấp "Create Project"
3. Đặt tên project: "OpenClaw Gmail"
4. Nhấp "Create"

## Bước 2: Kích Hoạt Gmail API
1. Trong Cloud Console, tìm kiếm "Gmail API"
2. Nhấp vào Gmail API
3. Nhấp nút "Enable"

## Bước 3: Tạo OAuth 2.0 Credentials
1. Vào "Credentials" (Thông tin xác thực) ở menu trái
2. Nhấp "Create Credentials" → "OAuth client ID"
3. Chọn "Desktop application" (hoặc "Other")
4. Nhấp "Create"
5. Tải xuống JSON file (credentials.json)
6. Lưu file này vào: ~/.openclaw/workspace/credentials/gmail_credentials.json

## Bước 4: Chạy Setup Script
Sau khi lưu credentials.json, chạy:
```bash
node ~/.openclaw/workspace/gmail_oauth_setup.js
```

Nó sẽ:
- Mở trình duyệt để bạn cho phép truy cập Gmail
- Lưu token refresh vào ~/.openclaw/workspace/.gmail_token.json
- Token này dùng để truy cập Gmail mà không cần nhập mật khẩu

## Bước 5: Đọc Email
Sau khi setup xong, chạy:
```bash
node ~/.openclaw/workspace/gmail_fetch.js
```

Nó sẽ truy cập inbox và in ra thông tin email mới nhất.
