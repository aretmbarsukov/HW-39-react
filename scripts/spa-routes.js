// GitHub Pages has no SPA fallback: an unknown path is served as 404.html with
// HTTP 404, which shows up as a console error. Copy index.html into each route
// folder so direct links load with 200; 404.html still covers any other path.
const fs = require('fs');
const path = require('path');

const ROUTES = ['register', 'login', 'contacts'];
const buildDir = path.join(__dirname, '..', 'build');
const indexHtml = path.join(buildDir, 'index.html');

for (const route of ROUTES) {
  const dir = path.join(buildDir, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(indexHtml, path.join(dir, 'index.html'));
}
fs.copyFileSync(indexHtml, path.join(buildDir, '404.html'));
