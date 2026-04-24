# Gmail Manager Skill - Complete Index

## 📁 File Structure

```
skills/gmail-manager/
├── SKILL.md                 # Main documentation (OpenClaw format)
├── README.md                # Quick start guide
├── USAGE.md                 # Detailed usage and integration guide
├── INDEX.md                 # This file
├── package.json             # NPM package info
├── load-skill.sh            # Skill loader script
│
├── Core Scripts:
├── setup.js                 # OAuth initialization (first-time setup)
├── utils.js                 # Shared utilities & functions
│
├── Email Operations:
├── fetch.js                 # Read emails from inbox
├── send.js                  # Send email with parameters
└── send-greeting.js         # Send greeting email template
```

## 📚 Documentation

| File | Purpose | Audience |
|------|---------|----------|
| `SKILL.md` | Complete reference | Developers, System Admins |
| `README.md` | Quick start | End users |
| `USAGE.md` | Advanced usage & integration | Developers |
| `INDEX.md` | This navigation file | Everyone |

## 🚀 Quick Links

### Setup & Installation
- **First Time Setup:** See README.md - Quick Setup
- **Detailed Setup:** See SKILL.md - Setup (One-time)
- **Integration:** See USAGE.md - System Integration

### Usage
- **Read Emails:** `node fetch.js`
- **Send Emails:** `node send.js --to ... --subject ... --body ...`
- **Examples:** See SKILL.md - Examples

### Troubleshooting
- **Common Issues:** See SKILL.md - Troubleshooting
- **Debug Tips:** See USAGE.md - Debugging Tips

## 🛠️ Available Commands

### Setup (One-time)
```bash
node setup.js
```
Initialize OAuth token and authenticate with Gmail

### Fetch Emails
```bash
node fetch.js
```
Retrieve 10 latest emails from inbox

### Send Email
```bash
node send.js \
  --to "recipient@gmail.com" \
  --subject "Email Subject" \
  --body "Email body content"
```
Send email with custom parameters

### Send Greeting
```bash
node send-greeting.js
```
Send predefined greeting email

### Load Skill
```bash
source load-skill.sh
```
Load skill for use in scripts

## 📋 Key Features

✅ **OAuth 2.0 Authentication**
- Secure token-based authentication
- Automatic token refresh
- No password storage

✅ **UTF-8 Support**
- Full Vietnamese language support
- RFC 2047 Base64 encoding for headers
- Proper MIME headers

✅ **Easy Integration**
- Simple command-line interface
- Node.js based (universal)
- Works with shell scripts, cron, etc.

✅ **Error Handling**
- Clear error messages
- Troubleshooting guide
- Validation checks

## 🔐 Security

- OAuth tokens stored securely
- Credentials encrypted by file system
- No hardcoded passwords
- HTTPS-only Gmail API calls
- Limited scope: `gmail.modify`

## 🌍 Localization

- **English:** Main documentation
- **Vietnamese:** All examples and prompts
- **UTF-8:** Full support for special characters

## 📞 Support & Maintenance

### Getting Help
1. Check SKILL.md - Troubleshooting
2. Check USAGE.md - Debugging Tips
3. Review log files for errors

### Reporting Issues
Include:
- Error message
- Command you ran
- Output/logs
- Environment info (OS, Node version)

### Updates
```bash
clawhub update gmail-manager
```

## 🎓 Learning Path

### Beginner
1. Read README.md - Quick Start
2. Run setup.js
3. Try fetch.js
4. Try send.js with simple parameters

### Intermediate
1. Read SKILL.md - Usage
2. Try advanced send parameters
3. Create shell wrapper scripts
4. Setup aliases in .bashrc/.zshrc

### Advanced
1. Read USAGE.md - System Integration
2. Add to cron jobs
3. Create batch processing scripts
4. Integrate with other tools

## 🔄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-04-16 | Initial release |

## 📄 License

MIT License

## 🙏 Credits

Created by: Nautilus (OpenClaw AI)
For: Nemo Zero
Purpose: Gmail automation with Vietnamese support

---

**Last Updated:** 2026-04-16
**Status:** ✅ Production Ready
**Support:** Active Development
