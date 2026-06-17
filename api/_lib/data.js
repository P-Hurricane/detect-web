const fs = require('fs');
const path = require('path');

const DATA_FILE = '/tmp/data.json';

/**
 * Initialize the data store if it doesn't exist.
 */
function initDataStore() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = {
      users: [
        {
          id: 'admin-001',
          email: 'admin@dino.com',
          password: 'admin123',
          telegram: '@admin_dino',
          createdAt: new Date().toISOString()
        }
      ],
      orders: [],
      licenseKeys: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  return null;
}

/**
 * Read the full data store.
 */
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    initDataStore();
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

/**
 * Write the full data store.
 */
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

/**
 * Get user by email.
 */
function getUser(email) {
  const data = readData();
  return data.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

/**
 * Get user by ID.
 */
function getUserById(id) {
  const data = readData();
  return data.users.find(u => u.id === id) || null;
}

/**
 * Create a new user.
 */
function createUser(user) {
  const data = readData();
  const newUser = {
    id: 'user-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8),
    email: user.email,
    password: user.password,
    telegram: user.telegram || '',
    createdAt: new Date().toISOString()
  };
  data.users.push(newUser);
  writeData(data);
  return newUser;
}

/**
 * Get orders for a user.
 */
function getOrders(userId) {
  const data = readData();
  return data.orders.filter(o => o.userId === userId);
}

/**
 * Create a new order.
 */
function createOrder(order) {
  const data = readData();
  const newOrder = {
    id: 'order-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8),
    userId: order.userId,
    type: order.type,
    plan: order.plan,
    price: order.price || 0,
    status: 'pending',
    proofScreenshot: order.proofScreenshot || '',
    createdAt: new Date().toISOString()
  };
  data.orders.push(newOrder);
  writeData(data);
  return newOrder;
}

/**
 * Get license keys for a user.
 */
function getLicenseKeys(userId) {
  const data = readData();
  return data.licenseKeys.filter(k => k.userId === userId);
}

module.exports = {
  readData,
  writeData,
  getUser,
  getUserById,
  createUser,
  getOrders,
  createOrder,
  getLicenseKeys
};
