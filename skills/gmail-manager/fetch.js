#!/usr/bin/env node

const { getGmailClient } = require('./utils');

async function fetchLatestEmails() {
  try {
    const gmail = getGmailClient();

    console.log('📧 Fetching latest emails...\n');

    // Get latest 10 emails from SENT folder
    const response = await gmail.users.messages.list({
      userId: 'me',
      maxResults: 10,
      labelIds: ['SENT'], // Fetch from Sent folder
    });

    const messages = response.data.messages || [];

    if (messages.length === 0) {
      console.log('📭 Inbox is empty');
      return;
    }

    console.log(`📬 Found ${messages.length} recent emails:\n`);
    console.log('─'.repeat(80));

    for (let i = 0; i < messages.length; i++) {
      const message = messages[i];
      const msg = await gmail.users.messages.get({
        userId: 'me',
        id: message.id,
        format: 'full',
      });

      const headers = msg.data.payload.headers;
      const subject = headers.find(h => h.name === 'Subject')?.value || '(No subject)';
      const from = headers.find(h => h.name === 'From')?.value || '(Unknown sender)';
      const date = headers.find(h => h.name === 'Date')?.value || '(Unknown date)';
      const snippet = msg.data.snippet || '(No preview)';

      console.log(`\n${i + 1}. 📨 ${subject}`);
      console.log(`   From: ${from}`);
      console.log(`   Date: ${date}`);
      console.log(`   Preview: ${snippet.substring(0, 120)}${snippet.length > 120 ? '...' : ''}`);
    }

    console.log('\n' + '─'.repeat(80));
    console.log('✅ Done!\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

fetchLatestEmails();
