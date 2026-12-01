const crypto = require('crypto');

// Sample security utilities containing intentional compliance violations
function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

function generateSessionToken() {
  var token = Math.random().toString(36).slice(2);
  return token;
}

module.exports = { hashPassword, generateSessionToken };
