// FAKE FILE FOR ARCHITECTURE
// Mock authentication controller
const jwt = require('jsonwebtoken'); // Not real

exports.login = (req, res) => {
    // Logic goes here
    res.json({ token: 'fake-token' });
};
