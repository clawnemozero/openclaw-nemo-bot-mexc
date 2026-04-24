const axios = require('axios');
const fs = require('fs');
const path = require('path');

const FIREBASE_KEY = 'AIzaSyCMFB1SWwH1SKE8BEu6fUOgj9sqnlyr-zY';
const FIREBASE_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword';
const MEXC_API = 'http://45.124.94.12/api';
const EMAIL = 'mexc-kien@gmail.com';
const PASSWORD = 'UPJiRMwWRx';
const TOKEN_FILE = path.join(__dirname, 'token.json');

const axiosInstance = axios.create({
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  }
});

async function login() {
  try {
    console.log('Step 1: Firebase login...');
    const firebaseRes = await axiosInstance.post(
      `${FIREBASE_URL}?key=${FIREBASE_KEY}`,
      {
        returnSecureToken: true,
        email: EMAIL,
        password: PASSWORD,
        clientType: 'CLIENT_TYPE_WEB'
      },
      {
        headers: {
          'content-type': 'application/json',
          'origin': 'http://45.124.94.12'
        }
      }
    );

    const idToken = firebaseRes.data.idToken;
    console.log('✓ Firebase login successful');
    console.log('  Token:', idToken.substring(0, 50) + '...');

    console.log('\nStep 2: Check username...');
    const checkRes = await axiosInstance.get(
      `${MEXC_API}/teams/check/mexc-kien`,
      {
        headers: {
          'authorization': `Bearer ${idToken}`,
          'accept': 'application/json'
        }
      }
    );
    console.log('✓ Username check:', checkRes.data);

    console.log('\nStep 3: Get configs...');
    const configRes = await axiosInstance.get(
      `${MEXC_API}/configs`,
      {
        headers: {
          'authorization': `Bearer ${idToken}`,
          'accept': 'application/json'
        }
      }
    );
    console.log('✓ Configs retrieved:', Object.keys(configRes.data).length, 'items');

    // Save token
    fs.writeFileSync(TOKEN_FILE, JSON.stringify({
      idToken,
      email: EMAIL,
      timestamp: new Date().toISOString(),
      expiresIn: firebaseRes.data.expiresIn
    }, null, 2));
    console.log('\n✓ Token saved to', TOKEN_FILE);

    return {
      success: true,
      message: 'Login successful',
      token: idToken,
      email: EMAIL,
      expiresIn: firebaseRes.data.expiresIn
    };
  } catch (error) {
    console.error('✗ Login error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data || error.message
    };
  }
}

// Run login
login().then(result => {
  console.log('\n=== LOGIN RESULT ===');
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.success ? 0 : 1);
});
