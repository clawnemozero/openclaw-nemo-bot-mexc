const express = require('express');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;
const TOKEN_FILE = path.join(__dirname, 'token.json');
const MEXC_API = 'http://45.124.94.12/api';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper to get valid token
function getToken() {
  if (fs.existsSync(TOKEN_FILE)) {
    const data = JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8'));
    return data.idToken;
  }
  return null;
}

// Status endpoint
app.get('/api/status', (req, res) => {
  const token = getToken();
  res.json({
    status: 'running',
    version: '1.0.1',
    authenticated: !!token,
    timestamp: new Date().toISOString()
  });
});

// Get token info
app.get('/api/token', (req, res) => {
  if (fs.existsSync(TOKEN_FILE)) {
    const data = JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8'));
    res.json({
      email: data.email,
      expiresIn: data.expiresIn,
      timestamp: data.timestamp,
      tokenLength: data.idToken.length
    });
  } else {
    res.status(404).json({ error: 'No token found. Please login first.' });
  }
});

// Get user info
app.get('/api/user', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.get(`${MEXC_API}/teams/check/mexc-kien`, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get configs
app.get('/api/configs', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.get(`${MEXC_API}/configs`, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get strategies
app.get('/api/strategy', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.get(`${MEXC_API}/strategy`, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete many strategies
app.post('/api/strategy/deleteMany', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const ids = req.body || [];
    const response = await axios.post(`${MEXC_API}/strategy/deleteMany`, ids, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json',
        'content-type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create strategy
app.post('/api/strategy', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.post(`${MEXC_API}/strategy`, req.body, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json',
        'content-type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update strategy
app.put('/api/strategy/:id', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.put(`${MEXC_API}/strategy/${req.params.id}`, req.body, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json',
        'content-type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete strategy
app.delete('/api/strategy/:id', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.delete(`${MEXC_API}/strategy/${req.params.id}`, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Turn on many strategies
app.post('/api/v2/strategy/turnOnMany', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.post(`${MEXC_API}/v2/strategy/turnOnMany`, req.body, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json',
        'content-type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Turn off many strategies
app.post('/api/v2/strategy/turnOffMany', async (req, res) => {
  try {
    const token = getToken();
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await axios.post(`${MEXC_API}/v2/strategy/turnOffMany`, req.body, {
      headers: {
        'authorization': `Bearer ${token}`,
        'accept': 'application/json',
        'content-type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Import strategies from list
app.post('/api/strategy/import', async (req, res) => {
  try {
    const strategies = req.body.strategies || [];
    if (!Array.isArray(strategies)) {
      return res.status(400).json({ error: 'strategies must be an array' });
    }

    const ids = strategies.map(s => s._id).filter(Boolean);
    res.json({
      imported: ids.length,
      ids: ids,
      message: `Imported ${ids.length} strategy IDs. Use /api/v2/strategy/turnOnMany to activate them.`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

// Root
app.get('/', (req, res) => {
  res.json({
    name: 'openclaw-nemo-bot-mexc',
    version: '1.0.1',
    endpoints: {
      status: 'GET /api/status',
      token: 'GET /api/token',
      user: 'GET /api/user',
      configs: 'GET /api/configs',
      strategy: 'GET /api/strategy',
      createStrategy: 'POST /api/strategy',
      updateStrategy: 'PUT /api/strategy/:id',
      deleteStrategy: 'DELETE /api/strategy/:id',
      deleteMany: 'POST /api/strategy/deleteMany',
      importStrategies: 'POST /api/strategy/import',
      turnOnMany: 'POST /api/v2/strategy/turnOnMany',
      turnOffMany: 'POST /api/v2/strategy/turnOffMany',
      health: 'GET /health'
    },
    note: 'Run "npm run login" to authenticate first'
  });
});

app.listen(PORT, () => {
  console.log(`MEXC Bot server running on http://localhost:${PORT}`);
  console.log(`To login: npm run login`);
  console.log(`API docs: http://localhost:${PORT}/`);
});
