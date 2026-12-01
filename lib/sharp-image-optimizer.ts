import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import type { ImageOptimizer } from 'vinext/server/image-optimization';

// Minimal surface of the sharp API this optimizer uses. The package's
// `export =` declaration doesn't resolve to a callable type under this
// tsconfig's module resolution, so the dynamic import is narrowed locally.
type SharpInstance = {
  rotate(): SharpInstance;
  resize(options: { width?: number; withoutEnlargement?: boolean }): SharpInstance;
  webp(options?: { quality?: number }): SharpInstance;
  png(options?: { compressionLevel?: number; palette?: boolean }): SharpInstance;
  jpeg(options?: { quality?: number; mozjpeg?: boolean }): SharpInstance;
  toBuffer(): Promise<Buffer>;
};
type SharpFactory = (input: Buffer) => SharpInstance;

const MAX_CACHE_BYTES = 64 * 1024 * 1024;

const cache = new Map<string, { body: Buffer; contentType: string }>();
let cacheBytes = 0;

function cacheSet(key: string, body: Buffer, contentType: string) {
  while (cacheBytes + body.byteLength > MAX_CACHE_BYTES && cache.size > 0) {
    const oldest = cache.keys().next().value!;
    cacheBytes -= cache.get(oldest)!.body.byteLength;
    cache.delete(oldest);
  }
  cache.set(key, { body, contentType });
  cacheBytes += body.byteLength;
}

async function streamToBuffer(body: ReadableStream) {
  const response = new Response(body);
  return Buffer.from(await response.arrayBuffer());
}

export default function sharpImageOptimizer(_ctx: {
  env?: unknown;
  options?: unknown;
}): ImageOptimizer {
  // Throws synchronously (so vinext logs and falls back to passthrough) when
  // the package isn't installed; the binary itself is loaded lazily below.
  createRequire(`${process.cwd()}/package.json`).resolve('sharp');
  const sharpPromise = import('sharp').then(
    (m) => (m.default ?? m) as unknown as SharpFactory,
  );
  return {
    async transformImage(body, { width, format, quality }) {
      const sharp = await sharpPromise;
      const source = await streamToBuffer(body);
      const key = `${createHash('sha1').update(source).digest('hex')}:${width}:${format}:${quality}`;

      const cached = cache.get(key);
      if (cached) {
        cache.delete(key);
        cache.set(key, cached);
        return new Response(new Uint8Array(cached.body), {
          headers: { 'Content-Type': cached.contentType },
        });
      }

      const pipeline = sharp(source).rotate().resize({ width, withoutEnlargement: true });
      let output: Buffer;
      let contentType: string;
      if (format === 'image/avif' || format === 'image/webp') {
        output = await pipeline.webp({ quality }).toBuffer();
        contentType = 'image/webp';
      } else if (format === 'image/png') {
        output = await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer();
        contentType = 'image/png';
      } else {
        output = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
        contentType = 'image/jpeg';
      }

      cacheSet(key, output, contentType);
      return new Response(new Uint8Array(output), {
        headers: { 'Content-Type': contentType },
      });
    },
  };
}
