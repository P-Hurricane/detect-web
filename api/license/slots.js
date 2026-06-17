// Dino Antidetect — License Slot Manager v2
// Each type has its OWN random refresh cycle (3-6 hours)
const fs = require('fs');
const crypto = require('crypto');

const DATA_FILE = '/tmp/slots.json';
const MAX_SLOTS_PER_TYPE = 5;

// Each type gets a random cycle between 3-6 hours
// Using deterministic seed so cycle stays stable across serverless invocations
const TYPE_CONFIG = {
  'TYPE 1': { total: 5, seed: 101 },
  'TYPE 2': { total: 5, seed: 202 },
  'TYPE 3': { total: 8, seed: 303 },
  'TYPE 4': { total: 5, seed: 404 },
  'TYPE 5': { total: 8, seed: 505 },
  'TYPE 6': { total: 5, seed: 606 },
  'TYPE 7': { total: 4, seed: 707 },
  'TYPE 8': { total: 3, seed: 808 },
  'TYPE 9': { total: 2, seed: 909 },
};

function seededRandom(seed) {
  // Simple PRNG with seed
  var x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getTypeEpochHours(typeKey) {
  var cfg = TYPE_CONFIG[typeKey];
  // Deterministic random: 3-6 hours based on seed
  var r = seededRandom(cfg.seed * 1000);
  return Math.floor(3 + r * 4); // 3 to 6 hours
}

function getTypeEpoch(typeKey) {
  var hours = getTypeEpochHours(typeKey);
  var now = Date.now();
  return Math.floor(now / (hours * 3600 * 1000));
}

function getNextTypeEpochTime(typeKey) {
  var hours = getTypeEpochHours(typeKey);
  var currentEpoch = getTypeEpoch(typeKey);
  return (currentEpoch + 1) * hours * 3600 * 1000;
}

function getTypeCountdown(typeKey) {
  var now = Date.now();
  var nextEpoch = getNextTypeEpochTime(typeKey);
  return Math.max(0, Math.floor((nextEpoch - now) / 1000));
}

function deterministicHash(seed) {
  return crypto.createHash('sha256').update(seed.toString()).digest('hex');
}

function getSlotsForType(typeKey, epoch) {
  var cfg = TYPE_CONFIG[typeKey];
  var hash = deterministicHash(typeKey + '_' + epoch);
  var available = (parseInt(hash.substring(0, 4), 16) % cfg.total) + 1;
  // Some epochs have 0 slots (scarcity!)
  var zeroChance = parseInt(hash.substring(4, 8), 16) % 100;
  if (zeroChance < 20) available = 0; // 20% chance of sold out
  available = Math.min(available, MAX_SLOTS_PER_TYPE);
  return available;
}

function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch (e) {}
  return { claimed: {} };
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data));
}

function getSlots() {
  var data = readData();
  if (!data.claimed) data.claimed = {};

  var result = {};
  var now = Date.now();

  Object.keys(TYPE_CONFIG).forEach(function(typeKey) {
    var cfg = TYPE_CONFIG[typeKey];
    var epochHours = getTypeEpochHours(typeKey);
    var epoch = getTypeEpoch(typeKey);
    var nextEpochTime = getNextTypeEpochTime(typeKey);
    var countdown = getTypeCountdown(typeKey);
    
    // Calculate available slots for this epoch
    var generated = getSlotsForType(typeKey, epoch);
    
    // Subtract claimed slots for this epoch
    var claimKey = typeKey + '_' + epoch;
    var claimed = data.claimed[claimKey] || 0;
    var available = Math.max(0, generated - claimed);
    
    result[typeKey] = {
      available: available,
      max: cfg.total,
      epoch: epoch,
      epochHours: epochHours,
      nextEpochTime: nextEpochTime,
      countdownSeconds: countdown,
      generated: generated,
      claimed: claimed
    };
  });

  return result;
}

function claimSlot(typeKey) {
  var data = readData();
  if (!data.claimed) data.claimed = {};
  
  var epochHours = getTypeEpochHours(typeKey);
  var epoch = getTypeEpoch(typeKey);
  var claimKey = typeKey + '_' + epoch;
  
  var generated = getSlotsForType(typeKey, epoch);
  var claimed = data.claimed[claimKey] || 0;
  
  if (claimed >= generated) return false;
  
  data.claimed[claimKey] = claimed + 1;
  writeData(data);
  return true;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    var slots = getSlots();
    return res.json({ slots: slots, generatedAt: Date.now() });
  }

  if (req.method === 'POST') {
    var body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    var type = body.type;
    if (!type || !TYPE_CONFIG[type]) {
      return res.status(400).json({ error: 'Invalid type' });
    }
    var claimed = claimSlot(type);
    if (!claimed) {
      return res.status(409).json({ error: 'No slots available for this type' });
    }
    return res.json({ success: true, type: type });
  }

  res.status(405).json({ error: 'Method not allowed' });
};
