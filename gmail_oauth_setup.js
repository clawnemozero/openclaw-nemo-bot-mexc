#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { google } = require('googleapis');

const SCOPES = ['https://www.googleapis.com/auth/gmail.readonly'];
const TOKEN_PATH = path.join(process.env.HOME, '.openclaw/workspace/.gmail_token.json');
const CREDENTIALS_PATH = path.join(process.env.HOME, '.openclaw/workspace/credentials/gmail_credentials.json');

// Load credentials
if (!fs.existsSync(CREDENTIALS_PATH)) {
  console.error(`❌ File not found: ${CREDENTIALS_PATH}`);
  console.error('Vui lòng tải credentials.json từ Google Cloud Console và lưu tại:');
  console.error(CREDENTIALS_PATH);
  process.exit(1);
}

const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH));
const { client_id, client_secret, redirect_uris } = credentials.installed || credentials.web;

const oauth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[0]
);

// Check if token exists
if (fs.existsSync(TOKEN_PATH)) {
  const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
  oauth2Client.setCredentials(token);
  console.log('✅ Token tồn tại. Sử dụng token hiện tại.');
  process.exit(0);
}

// Generate auth URL and open in browser
const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
});

console.log('🌐 Mở URL này trong trình duyệt để cho phép truy cập:');
console.log(authUrl);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('\n📋 Sau khi cho phép, sao chép code từ URL và dán vào đây:\n> ', (code) => {
  oauth2Client.getToken(code, (err, token) => {
    if (err) {
      console.error('❌ Error retrieving access token:', err);
      process.exit(1);
    }

    fs.mkdirSync(path.dirname(TOKEN_PATH), { recursive: true });
    fs.writeFileSync(TOKEN_PATH, JSON.stringify(token));
    console.log(`✅ Token đã lưu tại: ${TOKEN_PATH}`);
    console.log('Bây giờ bạn có thể chạy: node gmail_fetch.js');
    rl.close();
  });
});
