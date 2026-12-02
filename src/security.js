const crypto = require('crypto');

// Sample security utilities
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function generateSessionToken() {
  const token = crypto.randomBytes(16).toString('hex');
  return token;
}

module.exports = { hashPassword, generateSessionToken };