import { readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  DEFAULT_DEVICE_SIZES,
  DEFAULT_IMAGE_SIZES,
  IMAGE_CACHE_CONTROL,
  isSafeImageContentType,
  negotiateImageFormat,
  parseImageParams,
} from 'vinext/server/image-optimization';
import sharpImageOptimizer from './sharp-image-optimizer';

const ALLOWED_WIDTHS = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];

const SOURCE_MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.bmp': 'image/bmp',
  '.gif': 'image/gif',
  '.ico': 'image/vnd.microsoft.icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff',
  '.webp': 'image/webp',
};

let optimizerPromise: ReturnType<typeof initOptimizer> | null = null;

function initOptimizer() {
  return sharpImageOptimizer({});
}

function optimizer() {
  optimizerPromise ??= initOptimizer();
  return optimizerPromise;
}

function sourceRoots() {
  const cwd = process.cwd();
  return [path.join(cwd, 'public'), path.join(cwd, 'dist', 'client')];
}

async function readSource(imageUrl: string) {
  let pathname: string;
  try {
    pathname = decodeURIComponent(imageUrl);
  } catch {
    return null;
  }
  if (!pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\0'))
    return null;
  const mimeType = SOURCE_MIME_TYPES[path.extname(pathname).toLowerCase()];
  if (!isSafeImageContentType(mimeType ?? null)) return null;
  for (const root of sourceRoots()) {
    const filePath = path.resolve(root, `.${pathname}`);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) continue;
    try {
      return await readFile(filePath);
    } catch {
      // Try the next candidate root.
    }
  }
  return null;
}

export async function serveOptimizedImage(request: Request): Promise<Response> {
  const params = parseImageParams(new URL(request.url), ALLOWED_WIDTHS);
  if (!params) return new Response('Bad Request', { status: 400 });

  const source = await readSource(params.imageUrl);
  if (!source) return new Response('Image not found', { status: 404 });

  // vinext's negotiation only knows avif/webp and falls back to jpeg; honor an
  // explicit png preference so the adapter's png branch stays reachable.
  const accept = request.headers.get('Accept');
  let format = negotiateImageFormat(accept);
  if (format === 'image/jpeg' && accept?.includes('image/png'))
    format = 'image/png';
  let transformed: Response;
  try {
    transformed = await optimizer().transformImage(new Response(source).body!, {
      width: params.width,
      format,
      quality: params.quality,
    });
  } catch (error) {
    console.error('[image] optimization failed, serving original:', error);
    const type = SOURCE_MIME_TYPES[path.extname(params.imageUrl).toLowerCase()]!;
    transformed = new Response(source, { headers: { 'Content-Type': type } });
  }

  const headers = new Headers(transformed.headers);
  headers.set('Vary', 'Accept');
  headers.set('Cache-Control', IMAGE_CACHE_CONTROL);
  headers.set(
    'Content-Security-Policy',
    "script-src 'none'; frame-src 'none'; sandbox;",
  );
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(transformed.body, { headers });
}
