#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { createOAuth2Client, TOKEN_PATH, CREDENTIALS_PATH, SCOPES } = require('./utils');

console.log('🔑 Gmail OAuth Setup\n');

// Check credentials
if (!fs.existsSync(CREDENTIALS_PATH)) {
  console.error(`❌ Credentials not found at: ${CREDENTIALS_PATH}`);
  console.error('\n📝 Steps:');
  console.error('1. Go to https://console.cloud.google.com/');
  console.error('2. Create a new project or select existing');
  console.error('3. Enable Gmail API');
  console.error('4. Create OAuth 2.0 Desktop Application credentials');
  console.error('5. Download credentials.json');
  console.error(`6. Save to: ${CREDENTIALS_PATH}`);
  process.exit(1);
}

// Check if token already exists
if (fs.existsSync(TOKEN_PATH)) {
  console.log(`✅ Token already exists at: ${TOKEN_PATH}`);
  console.log('No need to setup again.');
  process.exit(0);
}

const oauth2Client = createOAuth2Client();
const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
});

console.log('🌐 Open this URL in your browser:\n');
console.log(authUrl);
console.log('\n');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('📋 After authorization, copy the code from the URL and paste here:\n> ', (code) => {
  oauth2Client.getToken(code, (err, token) => {
    if (err) {
      console.error('❌ Error getting token:', err.message);
      rl.close();
      process.exit(1);
    }

    fs.mkdirSync(path.dirname(TOKEN_PATH), { recursive: true });
    fs.writeFileSync(TOKEN_PATH, JSON.stringify(token));
    console.log(`\n✅ Token saved to: ${TOKEN_PATH}`);
    console.log('🎉 Setup complete! You can now use fetch.js and send.js');
    rl.close();
  });
});
