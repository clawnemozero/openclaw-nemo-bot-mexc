# 📧 GMAIL MANAGER SKILL - USAGE GUIDE

## 🎯 Khi Nào Load Skill Này?

Load skill `gmail-manager` trước các prompt chứa:
- "gửi email" / "send email"
- "đọc email" / "read email"
- "kiểm tra inbox"
- "liên lạc qua email"
- Bất kỳ tác vụ liên quan đến email

## 🔄 Workflow

### Cách 1: Automatic Loading (Recommended)
Trong OpenClaw prompt, thêm:
```yaml
requires:
  - skill: gmail-manager
```

Agent sẽ tự động load skill trước khi chạy.

### Cách 2: Manual Loading
Trong bash script trước khi gọi email commands:
```bash
source ~/.openclaw/workspace/skills/gmail-manager/load-skill.sh
node $GMAIL_SKILL_DIR/fetch.js
```

### Cách 3: Direct Node Calls
```bash
node ~/.openclaw/workspace/skills/gmail-manager/send.js \
  --to "recipient@gmail.com" \
  --subject "Tiêu đề" \
  --body "Nội dung"
```

## 📝 Prompt Examples

### Example 1: Check Email
```
Prompt: "Hãy kiểm tra email mới nhất của tôi"

Skills required: gmail-manager
Steps:
1. Load gmail-manager skill
2. Run: node fetch.js
3. Display results to user
```

### Example 2: Send Email
```
Prompt: "Gửi email đến kienbt241090@gmail.com với tiêu đề 'Xin chào' và nội dung 'Hello, Kiên'"

Skills required: gmail-manager
Steps:
1. Load gmail-manager skill
2. Run: node send.js --to "kienbt241090@gmail.com" --subject "Xin chào" --body "Hello, Kiên"
3. Confirm sent to user
```

### Example 3: Process Emails
```
Prompt: "Lấy 5 email gần đây nhất, nếu có email từ Kiên thì gửi reply xác nhận"

Skills required: gmail-manager
Steps:
1. Load gmail-manager skill
2. Run: node fetch.js
3. Parse results
4. If sender is Kiên: node send.js --to "kienbt241090@gmail.com" --subject "Re: ..." --body "..."
5. Report to user
```

## 🚀 System Integration

### Add to ~/.bashrc or ~/.zshrc
```bash
# Gmail Manager Skill Alias
alias gmail-fetch='node ~/.openclaw/workspace/skills/gmail-manager/fetch.js'
alias gmail-send='node ~/.openclaw/workspace/skills/gmail-manager/send.js'
alias gmail-setup='node ~/.openclaw/workspace/skills/gmail-manager/setup.js'
```

Then use in terminal:
```bash
gmail-fetch          # Show latest emails
gmail-send --to ... --subject ... --body ...
```

### Add to Cron Jobs
```bash
# Send daily report
0 9 * * * node ~/.openclaw/workspace/skills/gmail-manager/send.js \
  --to "manager@company.com" \
  --subject "Daily Report $(date +\%Y-\%m-\%d)" \
  --body "$(cat /tmp/report.txt)"
```

## 🔐 Security Best Practices

1. **Token Management**
   - Token được lưu an toàn tại `~/.openclaw/workspace/.gmail_token.json`
   - Không bao giờ commit token vào git
   - Nếu token bị lộ, xóa và setup lại

2. **Credentials Handling**
   - Lưu credentials.json ở thư mục riêng
   - Đặt permissions: `chmod 600 credentials/gmail_credentials.json`
   - Không share credentials với ai

3. **Script Usage**
   - Luôn check recipient email trước khi gửi
   - Log tất cả email được gửi
   - Add confirmation step cho email quan trọng

## 🐛 Debugging Tips

### Check Skill Status
```bash
ls -la ~/.openclaw/workspace/skills/gmail-manager/
```

### Test OAuth Token
```bash
node -e "
const utils = require('/home/nemo/.openclaw/workspace/skills/gmail-manager/utils.js');
const gmail = utils.getGmailClient();
console.log('✅ OAuth token valid!');
" 2>&1
```

### Check Recent Emails
```bash
node ~/.openclaw/workspace/skills/gmail-manager/fetch.js | head -20
```

### Test Send (Dry Run)
```bash
# Create test script
node ~/.openclaw/workspace/skills/gmail-manager/send.js \
  --to "test@example.com" \
  --subject "Test Email" \
  --body "This is a test"
```

## 📊 Monitoring

### Track Sent Emails
```bash
# Add to send.js wrapper
echo "$(date): Sent email to $TO with subject: $SUBJECT" >> ~/.openclaw/workspace/email-log.txt
```

### Check Token Expiration
Token được tự động refresh - không cần lo lắng!

## 🔗 Related Commands

```bash
# View all available skills
clawhub list

# Update gmail-manager skill
clawhub update gmail-manager

# Install dependencies
npm install googleapis yargs

# Check Gmail API quota
curl https://www.googleapis.com/gmail/v1/users/me/getProfile?access_token=YOUR_TOKEN
```

## 💡 Tips & Tricks

1. **Batch Email Sending**
   ```bash
   cat emails.csv | while IFS=, read email subject body; do
     node send.js --to "$email" --subject "$subject" --body "$body"
     sleep 1  # Rate limiting
   done
   ```

2. **Email Template**
   ```bash
   TEMPLATE=$(cat <<EOF
   Xin chào,
   
   Đây là email tự động từ Nautilus.
   
   Ngày: $(date)
   
   EOF
   )
   node send.js --to "recipient@gmail.com" --subject "Auto Email" --body "$TEMPLATE"
   ```

3. **Conditional Sending**
   ```bash
   if [ "$STATUS" = "SUCCESS" ]; then
     node send.js --to "admin@company.com" --subject "✅ Task Completed" --body "..."
   fi
   ```

## 📞 Support

Nếu gặp issues:
1. Xem lại SKILL.md
2. Check TROUBLESHOOTING section
3. Verify OAuth token: `ls -lah ~/.openclaw/workspace/.gmail_token.json`
4. Reset token: `rm ~/.openclaw/workspace/.gmail_token.json && node setup.js`
