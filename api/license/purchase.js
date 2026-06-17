const { authenticate } = require('../_lib/auth');
const { createOrder } = require('../_lib/data');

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

  // Authenticate
  const payload = authenticate(req.headers);
  if (!payload) {
    res.writeHead(401, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Unauthorized' }));
    return;
  }

  try {
    const body = req.body || {};
    const { type, plan, proofScreenshot } = body;

    if (!type || !plan) {
      res.writeHead(400, { ...corsHeaders, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Type and plan are required' }));
      return;
    }

    const order = createOrder({
      userId: payload.userId,
      type,
      plan,
      proofScreenshot: proofScreenshot || ''
    });

    res.writeHead(201, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      orderId: order.id,
      status: order.status,
      type: order.type,
      plan: order.plan,
      createdAt: order.createdAt
    }));
  } catch (err) {
    res.writeHead(500, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
};
