const { join } = require('node:path');
// Keep the downloaded Chrome inside the project.
module.exports = { cacheDirectory: join(__dirname, '.cache', 'puppeteer') };
