const { createToken } = require('../_lib/auth');
const { getUser, createUser } = require('../_lib/data');

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

module.exports = async function handler(req, res) {
  // Handle OPTIONS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders);
    res.end();
    return;
  }

  // Only POST allowed
  if (req.method !== 'POST') {
    res.writeHead(405, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    const body = req.body || {};

    const { email, password, telegram } = body;

    if (!email || !password) {
      res.writeHead(400, { ...corsHeaders, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Email and password are required' }));
      return;
    }

    // Check if user already exists
    const existing = getUser(email);
    if (existing) {
      res.writeHead(409, { ...corsHeaders, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'User with this email already exists' }));
      return;
    }

    const user = createUser({ email, password, telegram: telegram || '' });
    const token = createToken(user);

    res.writeHead(201, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      token,
      user: {
        email: user.email,
        userId: user.id
      }
    }));
  } catch (err) {
    res.writeHead(500, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
};
