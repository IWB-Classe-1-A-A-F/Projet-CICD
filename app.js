const express = require('express');
const app = express();
const VERSION = process.env.APP_VERSION || 'dev';

app.get('/', (req, res) => res.send(`yo ! Version ${VERSION}`));
app.get('/health', (req, res) => res.json({ status: 'ok', version: VERSION }));

module.exports = app;