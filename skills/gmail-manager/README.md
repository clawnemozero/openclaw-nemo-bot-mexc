# Gmail Manager Skill - Quick Start

## 🚀 Quick Setup

```bash
# 1. Install dependencies (nếu chưa cài)
npm install googleapis yargs

# 2. Setup OAuth (lần đầu, sau khi lưu credentials.json)
node setup.js

# 3. Test đọc email
node fetch.js

# 4. Test gửi email
node send.js --to "recipient@example.com" --subject "Test" --body "Hello"
```

## 📧 Available Commands

### fetch.js - Đọc email
```bash
node fetch.js
```
✨ In ra 10 email gần đây nhất

### send.js - Gửi email
```bash
node send.js --to "recipient@email.com" --subject "Tiêu đề" --body "Nội dung"
```
✨ Gửi email với tham số tuỳ chỉnh

### send-greeting.js - Email chào hỏi
```bash
node send-greeting.js
```
✨ Gửi email chào hỏi mẫu

### setup.js - OAuth initialization
```bash
node setup.js
```
✨ Khởi tạo token lần đầu (hoặc reset token)

## 🔐 Authentication

Token được lưu tại: `~/.openclaw/workspace/.gmail_token.json`
Credentials được lưu tại: `~/.openclaw/workspace/credentials/gmail_credentials.json`

Để reset, chỉ cần xóa token file và chạy `setup.js` lại.

## 💡 Real-world Examples

### Example 1: Send Daily Report
```bash
#!/bin/bash
DATE=$(date "+%Y-%m-%d")
node send.js \
  --to "manager@company.com" \
  --subject "Daily Report - $DATE" \
  --body "$(cat report.txt)"
```

### Example 2: Process Incoming Emails
```bash
#!/bin/bash
node fetch.js | grep "Important" | while read line; do
  echo "Processing: $line"
  # Add your processing logic here
done
```

### Example 3: Send Batch Emails
```bash
#!/bin/bash
while IFS=, read email subject message; do
  node send.js \
    --to "$email" \
    --subject "$subject" \
    --body "$message"
done < emails.csv
```

## 🌍 Vietnamese Support

Tiêu đề và nội dung hỗ trợ tiếng Việt hoàn toàn:
- Các dấu thanh: á, à, ả, ã, ạ
- Chữ đặc biệt: ă, â, ê, ô, ơ, ư, đ

## ⚠️ Troubleshooting

| Vấn đề | Giải pháp |
|--------|----------|
| Token not found | Chạy `node setup.js` |
| Credentials not found | Lưu credentials.json vào `credentials/` |
| Email lỗi font | Đã fix - sử dụng RFC 2047 encoding |
| Gmail API not enabled | Enable trong Google Cloud Console |

## 📚 More Info

Xem `SKILL.md` để biết thêm chi tiết về setup, usage, security, troubleshooting.
