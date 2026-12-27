#!/usr/bin/env node
import { join } from 'node:path';
import { startProdServer } from 'vinext/server/prod-server';

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const host = process.env.HOST ?? '0.0.0.0';

let server;
try {
  ({ server } = await startProdServer({
    port,
    host,
    outDir: join(import.meta.dirname, 'dist'),
  }));
} catch (error) {
  console.error('[vinext] Failed to start standalone server');
  console.error(error);
  process.exit(1);
}

server.prependListener('request', (_request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
});
