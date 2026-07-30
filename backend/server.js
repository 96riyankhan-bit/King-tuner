require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'King Tuner API is running' });
});

app.get('/api/version', (req, res) => {
  res.json({ version: '1.0.0' });
});

wss.on('connection', (ws) => {
  console.log('Client connected');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`King Tuner API on port ${PORT}`);
});

module.exports = app;