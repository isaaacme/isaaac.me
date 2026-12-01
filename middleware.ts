import type { NextRequest } from 'next/server';
import { serveOptimizedImage } from '@/lib/image-optimize-request';

// vinext's Node prod server serves `/_next/image` (and `/_vinext/image`) as an
// unoptimized passthrough — the `images.optimizer` adapter is only invoked by
// the Cloudflare Worker entries. Responding here lets the same sharp optimizer
// run on the Node standalone deployment.
export function middleware(request: NextRequest) {
  return serveOptimizedImage(request);
}

export const config = {
  matcher: ['/_next/image', '/_vinext/image'],
};
