const fs = require('fs');
const path = require('path');

const env = {
  env: process.env.APP_ENV || process.env.NODE_ENV || 'LOCAL',
  apiUrl: process.env.API_URL || '/api',
};

// Try write into browser output (folder when app is built)
const outPath = path.join(__dirname, '..', 'browser', 'env.json');
try {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(env, null, 2));
  console.log('[generate-env] Wrote env to', outPath);
} catch (err) {
  console.error('[generate-env] Failed to write env file', err);
  process.exit(1);
}
