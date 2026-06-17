const crypto = require('crypto');

const SECRET = process.env.AUTH_SECRET || 'dino-antidetect-secret-2026';
const TOKEN_VALIDITY_DAYS = 7;

/**
 * Sign a payload into an HMAC-signed token.
 * Token format: base64(payload).base64(signature)
 * Payload must include 'exp' (Unix timestamp).
 */
function sign(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', SECRET)
    .update(header + '.' + body)
    .digest('base64url');
  return header + '.' + body + '.' + signature;
}

/**
 * Verify an HMAC-signed token.
 * Returns decoded payload if valid, null otherwise.
 * Checks signature and expiry.
 */
function verify(token) {
  if (!token) return null;

  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [headerB64, bodyB64, sigB64] = parts;

  // Verify signature
  const expectedSig = crypto.createHmac('sha256', SECRET)
    .update(headerB64 + '.' + bodyB64)
    .digest('base64url');

  if (expectedSig !== sigB64) return null;

  // Decode payload
  let payload;
  try {
    const json = Buffer.from(bodyB64, 'base64url').toString('utf8');
    payload = JSON.parse(json);
  } catch {
    return null;
  }

  // Verify expiry
  if (payload.exp && Date.now() > payload.exp * 1000) return null;

  return payload;
}

/**
 * Extract and verify bearer token from Authorization header.
 * Returns decoded payload or null.
 */
function authenticate(headers) {
  const authHeader = headers.authorization || headers.Authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  return verify(match[1]);
}

/**
 * Create a signed token for a user.
 */
function createToken(user) {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    email: user.email,
    userId: user.id,
    iat: now,
    exp: now + TOKEN_VALIDITY_DAYS * 24 * 60 * 60
  };
  return sign(payload);
}

module.exports = { sign, verify, authenticate, createToken };
