// Simple server entrypoint for Render deployment
// It prefers existing server.js at project root; otherwise it creates a simple Express app
const fs = require('fs');
const path = require('path');

// Load env
try { require('dotenv').config(); } catch (e) {}

const PORT = process.env.PORT || 3001;

(async function start() {
  try {
    const rootServer = path.resolve(process.cwd(), 'server.js');
    if (fs.existsSync(rootServer)) {
      console.log('Using existing server.js as backend entry');
      require(rootServer);
      return;
    }

    const express = require('express');
    const app = express();

    app.get('/health', (req, res) => res.json({ status: 'ok' }));

    // Basic API example: echo
    app.use(express.json());
    app.post('/api/echo', (req, res) => res.json({ echo: req.body }));

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start backend server:', err);
    process.exit(1);
  }
})();
