#!/usr/bin/env node

const { getGmailClient, encodeMessage } = require('./utils');
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

async function sendEmail(to, subject, body) {
  try {
    const gmail = getGmailClient();

    console.log('📤 Sending email...\n');

    // Encode message
    const raw = encodeMessage(to, subject, body);

    // Send email
    const response = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: raw,
      },
    });

    console.log(`✅ Email sent successfully!`);
    console.log(`   To: ${to}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Message ID: ${response.data.id}\n`);

  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    process.exit(1);
  }
}

// Parse command line arguments
const argv = yargs(hideBin(process.argv))
  .option('to', {
    alias: 't',
    describe: 'Recipient email address',
    type: 'string',
    demandOption: true,
  })
  .option('subject', {
    alias: 's',
    describe: 'Email subject',
    type: 'string',
    demandOption: true,
  })
  .option('body', {
    alias: 'b',
    describe: 'Email body',
    type: 'string',
    demandOption: true,
  })
  .help()
  .argv;

sendEmail(argv.to, argv.subject, argv.body);
