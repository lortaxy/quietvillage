import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { SECURITY_HEADERS } from './security/headers.js';
import { contentSecurityPolicyMeta } from './security/vite-plugin.js';

/** The dev server needs inline scripts for hot reload, so it only gets the non-CSP headers. */
const { 'Content-Security-Policy': _csp, 'Strict-Transport-Security': _hsts, ...developmentHeaders } = SECURITY_HEADERS;

export default defineConfig(({ mode }) => ({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), contentSecurityPolicyMeta()],
  server: {
    host: 'localhost', // never expose the dev server to the network by default
    headers: developmentHeaders,
    fs: { strict: true },
  },
  preview: {
    host: 'localhost',
    headers: SECURITY_HEADERS,
  },
  build: {
    sourcemap: false,
    target: 'es2020',
  },
  esbuild: mode === 'production' ? { drop: ['console', 'debugger'], legalComments: 'none' } : {},
}));
