// FAKE FILE FOR ARCHITECTURE SHOWING
module.exports = {
  isValidEmail: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  isStrongPassword: (pw) => pw.length >= 8
};
