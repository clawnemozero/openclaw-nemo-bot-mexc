#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');

const TOKEN_PATH = path.join(process.env.HOME, '.openclaw/workspace/.gmail_token.json');
const CREDENTIALS_PATH = path.join(process.env.HOME, '.openclaw/workspace/credentials/gmail_credentials.json');

// Check if token exists
if (!fs.existsSync(TOKEN_PATH)) {
  console.error('❌ Token không tồn tại. Vui lòng chạy lần đầu:');
  console.error('node gmail_oauth_setup.js');
  process.exit(1);
}

const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH));
const { client_id, client_secret, redirect_uris } = credentials.installed || credentials.web;

const oauth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[0]
);

const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
oauth2Client.setCredentials(token);

const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

async function getLatestEmails() {
  try {
    // Get latest 5 emails
    const response = await gmail.users.messages.list({
      userId: 'me',
      maxResults: 5,
    });

    const messages = response.data.messages || [];

    if (messages.length === 0) {
      console.log('📭 Inbox trống');
      return;
    }

    console.log(`📧 Tìm thấy ${messages.length} email gần đây:\n`);

    for (let i = 0; i < messages.length; i++) {
      const message = messages[i];
      const msg = await gmail.users.messages.get({
        userId: 'me',
        id: message.id,
        format: 'full',
      });

      const headers = msg.data.payload.headers;
      const subject = headers.find(h => h.name === 'Subject')?.value || '(No subject)';
      const from = headers.find(h => h.name === 'From')?.value || '(Unknown)';
      const date = headers.find(h => h.name === 'Date')?.value || '(Unknown)';

      // Get snippet/preview
      const snippet = msg.data.snippet || '(No content)';

      console.log(`${i + 1}. 📨 Subject: ${subject}`);
      console.log(`   From: ${from}`);
      console.log(`   Date: ${date}`);
      console.log(`   Preview: ${snippet.substring(0, 100)}...`);
      console.log();
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

getLatestEmails();
