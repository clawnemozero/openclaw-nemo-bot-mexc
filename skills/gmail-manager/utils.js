const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');

const TOKEN_PATH = path.join(process.env.HOME, '.openclaw/workspace/.gmail_token.json');
const CREDENTIALS_PATH = path.join(process.env.HOME, '.openclaw/workspace/credentials/gmail_credentials.json');
const SCOPES = ['https://www.googleapis.com/auth/gmail.modify'];

/**
 * Load credentials from file
 */
function loadCredentials() {
  if (!fs.existsSync(CREDENTIALS_PATH)) {
    throw new Error(`Credentials not found at ${CREDENTIALS_PATH}`);
  }
  return JSON.parse(fs.readFileSync(CREDENTIALS_PATH));
}

/**
 * Create OAuth2 client
 */
function createOAuth2Client() {
  const credentials = loadCredentials();
  const { client_id, client_secret, redirect_uris } = credentials.installed || credentials.web;
  
  return new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );
}

/**
 * Get authenticated Gmail client
 */
function getGmailClient() {
  if (!fs.existsSync(TOKEN_PATH)) {
    throw new Error(`Token not found at ${TOKEN_PATH}. Run setup.js first.`);
  }

  const oauth2Client = createOAuth2Client();
  const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
  oauth2Client.setCredentials(token);

  return google.gmail({ version: 'v1', auth: oauth2Client });
}

/**
 * Encode message for sending with UTF-8 support
 */
function encodeMessage(to, subject, body) {
  // Encode subject with UTF-8 support using RFC 2047
  const encodedSubject = Buffer.from(subject).toString('base64');
  
  const message = [
    `To: ${to}`,
    `Subject: =?UTF-8?B?${encodedSubject}?=`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: quoted-printable',
    '',
    body
  ].join('\r\n');

  return Buffer.from(message, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

module.exports = {
  loadCredentials,
  createOAuth2Client,
  getGmailClient,
  encodeMessage,
  TOKEN_PATH,
  CREDENTIALS_PATH,
  SCOPES
};
