// Lightweight loader for .env.local during local builds
// It is intentionally optional and will not throw if dotenv isn't available or file missing
try {
  const fs = require('fs');
  const path = require('path');
  const dotenvPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(dotenvPath)) {
    const dotenv = require('dotenv');
    const parsed = dotenv.config({ path: dotenvPath });
    if (parsed.error) {
      console.warn('.env.local exists but failed to load:', parsed.error);
    } else {
      console.log('Loaded .env.local for build');
    }
  } else {
    // no .env.local found — not an error
  }
} catch (err) {
  // ignore any errors here — build should not fail due to loader
  console.warn('Failed to run load-env helper:', err && err.message);
}
