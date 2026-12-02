const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

// CORS configuration
app.use(cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// The signing key never goes in git (see .gitignore and README).
// Override the location with GLIA_PRIVATE_KEY_PATH if it lives elsewhere.
const keyPath = process.env.GLIA_PRIVATE_KEY_PATH || path.join(__dirname, 'private_key.pem');
const privateKey = fs.readFileSync(keyPath, 'utf8');

app.post('/generate-token', (req, res) => {
  const { username, password } = req.body;

  // Your authentication logic here
  // For this example, let's assume authentication is successful
  const authenticated = true;

  if (authenticated) {
    const claims = {
      'name': username,
      'email': `${username}@mailinator.com`,
      'sub': username,
      'lookup_id': `${username}_id`,
      'exp': Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 5, // 5 days from now
      'iat': Math.floor(Date.now() / 1000)
    };

    const token = jwt.sign(claims, privateKey, { algorithm: 'ES256' });

    res.json({ token });
  } else {
    res.status(401).json({ message: 'Authentication failed' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});