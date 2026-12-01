export function GET() {
  return new Response('google-site-verification: google9c88bbf1b336b3c3.html', {
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
