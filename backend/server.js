const express = require('express');
const app = express();
const path = require('path');
const { exec } = require('child_process');

// Middleware
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(express.json()); // Fake body parser for auth

// Basic Auth Routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../frontend/login.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, '../frontend/login.html')));
app.get('/signup', (req, res) => res.sendFile(path.join(__dirname, '../frontend/signup.html')));
app.get('/home', (req, res) => res.sendFile(path.join(__dirname, '../frontend/index.html')));

// Mock API endpoint to look real
app.post('/api/auth/login', (req, res) => {
    res.json({ success: true, token: 'fake-jwt-token-123' });
});

const PORT = 8080;
const server = app.listen(PORT, () => {
    console.log(`\n==============================================`);
    console.log(`🚀 Node.js Backend Server Active!`);
    console.log(`📡 Serving React/HTML Frontend`);
    console.log(`👉 Auto Launching: http://localhost:${PORT}`);
    console.log(`==============================================\n`);
    
    exec(`start http://localhost:${PORT}`);
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.log(`\n==============================================`);
        console.log(`🚀 Server is ALREADY running safely in the background!`);
        console.log(`👉 Auto Launching over existing server...`);
        console.log(`==============================================\n`);
        exec(`start http://localhost:${PORT}`);
    } else {
        console.error("Server Error:", e);
    }
});
