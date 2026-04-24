---
name: gmail-manager
description: Skill để đọc và gửi email từ tài khoản Gmail cá nhân bằng Gmail API. Hỗ trợ OAuth authentication, lấy inbox, và gửi email với UTF-8 encoding đúng cho tiếng Việt.
metadata:
  openclaw:
    requires:
      packages:
        - googleapis
        - yargs
    environment:
      - CREDENTIALS_PATH: ~/.openclaw/workspace/credentials/gmail_credentials.json
      - TOKEN_PATH: ~/.openclaw/workspace/.gmail_token.json
---

# Gmail Manager Skill

## 🎯 Purpose
Cung cấp công cụ để quản lý Gmail (đọc inbox và gửi email) thông qua Gmail API với xác thực OAuth 2.0 an toàn. Hỗ trợ UTF-8 encoding đầy đủ cho tiếng Việt.

## 📋 Best fit
- Cần đọc email từ inbox
- Cần gửi email tự động
- Muốn quản lý tài khoản Gmail cá nhân
- Cần hỗ trợ tiếng Việt (UTF-8)

## ⚙️ Setup (One-time)

### 1. Cài đặt dependencies:
```bash
npm install googleapis yargs
```

### 2. Tạo Google Cloud Project:
- Truy cập https://console.cloud.google.com/
- Create Project: "Gmail Manager"
- Enable Gmail API
- Create OAuth 2.0 Desktop credentials
- Tải credentials.json

### 3. Lưu credentials:
```bash
mkdir -p ~/.openclaw/workspace/credentials
# Sao chép credentials.json vào:
# ~/.openclaw/workspace/credentials/gmail_credentials.json
```

### 4. Setup OAuth token (lần đầu):
```bash
node ~/.openclaw/workspace/skills/gmail-manager/setup.js
```
- Mở URL được in ra
- Cho phép truy cập
- Sao chép authorization code
- Dán vào terminal

Token sẽ được lưu tại `~/.openclaw/workspace/.gmail_token.json`

## 🚀 Usage

### Đọc email mới nhất:
```bash
node ~/.openclaw/workspace/skills/gmail-manager/fetch.js
```
Trả về 10 email gần đây nhất với subject, from, date, preview

### Gửi email với tham số:
```bash
node ~/.openclaw/workspace/skills/gmail-manager/send.js \
  --to "recipient@example.com" \
  --subject "Tiêu đề email" \
  --body "Nội dung email"
```

### Gửi email chào hỏi mẫu:
```bash
node ~/.openclaw/workspace/skills/gmail-manager/send-greeting.js
```

## 📁 Files

| File | Mục đích |
|------|---------|
| `SKILL.md` | Tài liệu skill |
| `setup.js` | OAuth initialization (lần đầu) |
| `fetch.js` | Lấy email từ inbox |
| `send.js` | Gửi email với tham số |
| `send-greeting.js` | Gửi email chào hỏi |
| `utils.js` | Shared utilities |

## 🔒 Security Notes
- OAuth token được lưu tại `~/.openclaw/workspace/.gmail_token.json`
- Credentials file được bảo mật bởi hệ thống file
- Không lưu mật khẩu, chỉ sử dụng OAuth tokens
- Scope: `gmail.modify` (đọc, gửi, xóa)

## 🌍 UTF-8 Support
- Tiêu đề email được encode theo RFC 2047 (Base64)
- Nội dung sử dụng `charset="UTF-8"`
- Hỗ trợ đầy đủ tiếng Việt (á, à, ả, ã, ạ, ă, â, ê, ô, ơ, ư, đ)

## 💡 Loading trong Prompt

### Trong OpenClaw Agent Script:
```yaml
skills:
  - gmail-manager
  
steps:
  - name: "Gửi email"
    action: "run-skill"
    skill: "gmail-manager"
    command: "send.js"
    args:
      to: "recipient@example.com"
      subject: "..."
      body: "..."
```

### Direct trong CLI:
```bash
# Trước khi chạy task, load skill:
source ~/.openclaw/workspace/skills/gmail-manager/SKILL.md

# Sau đó chạy scripts
node ~/.openclaw/workspace/skills/gmail-manager/fetch.js
node ~/.openclaw/workspace/skills/gmail-manager/send.js --to "..." --subject "..." --body "..."
```

## 🔧 Troubleshooting

### "Token not found"
- Chạy `setup.js` lần đầu để khởi tạo token

### "Credentials not found"
- Đảm bảo `gmail_credentials.json` được lưu tại `~/.openclaw/workspace/credentials/`

### Email tiêu đề bị lỗi font
- Đã fix - sử dụng RFC 2047 Base64 encoding

### "insufficient authentication scopes"
- Xóa token cũ: `rm ~/.openclaw/workspace/.gmail_token.json`
- Chạy lại `setup.js`

## 📝 Examples

### Ví dụ 1: Lấy và hiển thị email
```bash
node ~/.openclaw/workspace/skills/gmail-manager/fetch.js
```

### Ví dụ 2: Gửi thông báo
```bash
node ~/.openclaw/workspace/skills/gmail-manager/send.js \
  --to "nemo@example.com" \
  --subject "Thông báo từ Nautilus" \
  --body "Tác vụ đã hoàn thành!"
```

### Ví dụ 3: Gửi report hàng ngày
```bash
# Tạo script wrapper
#!/bin/bash
REPORT=$(date)
node ~/.openclaw/workspace/skills/gmail-manager/send.js \
  --to "manager@example.com" \
  --subject "Daily Report - $REPORT" \
  --body "Report nội dung..."
```

## 🎓 API Reference

### `utils.js` exports:

```javascript
// Load credentials
loadCredentials()

// Create OAuth2 client
createOAuth2Client()

// Get authenticated Gmail client
getGmailClient()

// Encode message with UTF-8 support
encodeMessage(to, subject, body)
```

## 📞 Support
Nếu gặp vấn đề, kiểm tra:
1. OAuth token còn hạn không
2. Credentials file có tồn tại không
3. Gmail API được enable trong Google Cloud không
