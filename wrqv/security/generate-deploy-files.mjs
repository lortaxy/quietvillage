/** Generates host-specific header configs from security/headers.js. Run: npm run security:generate */
import { mkdirSync, writeFileSync } from 'node:fs';

import { IMMUTABLE_ASSET_CACHE_CONTROL, SECURITY_HEADERS } from './headers.js';

const headerEntries = Object.entries(SECURITY_HEADERS);

// Netlify and Cloudflare Pages
const headersFile = [
  '/*',
  ...headerEntries.map(([name, value]) => `  ${name}: ${value}`),
  '',
  '/assets/*',
  `  Cache-Control: ${IMMUTABLE_ASSET_CACHE_CONTROL}`,
  '',
].join('\n');
writeFileSync('public/_headers', headersFile);

// Vercel
const vercelConfig = {
  rewrites: [{ source: '/(.*)', destination: '/index.html' }],
  headers: [
    { source: '/(.*)', headers: headerEntries.map(([key, value]) => ({ key, value })) },
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: IMMUTABLE_ASSET_CACHE_CONTROL }] },
  ],
};
writeFileSync('vercel.json', `${JSON.stringify(vercelConfig, null, 2)}\n`);

// nginx (server block fragment)
mkdirSync('deploy', { recursive: true });
const nginxHeaders = headerEntries.map(([name, value]) => `    add_header ${name} "${value}" always;`).join('\n');
writeFileSync(
  'deploy/nginx.conf.example',
  `# Example nginx server block. Adjust server_name, certificates and root.
server {
    listen 443 ssl http2;
    server_name example.com;
    root /var/www/wadi-rum-quiet-village/dist;
    index index.html;

    server_tokens off;

${nginxHeaders}

    # Block dotfiles (.git, .env) but keep /.well-known for security.txt
    location ~ /\\.(?!well-known) { deny all; return 404; }

    location /assets/ {
        add_header Cache-Control "${IMMUTABLE_ASSET_CACHE_CONTROL}" always;
${nginxHeaders.replace(/^ {4}/gm, '        ')}
        try_files $uri =404;
    }

    location / {
        try_files $uri /index.html;
    }
}

server {
    listen 80;
    server_name example.com;
    return 301 https://$host$request_uri;
}
`,
);
console.log('Wrote public/_headers, vercel.json, deploy/nginx.conf.example');
