// Turns the demo off automatically after a fixed date.
// Runs on Cloudflare before every request; after EXPIRES_AT every URL returns a
// "demo ended" page (HTTP 410). To extend the demo, change the date and push.
const EXPIRES_AT = Date.parse('2026-12-18T00:00:00+05:30'); // 18 Dec 2026, midnight IST

const ENDED_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Demo ended</title>
<style>
  html, body { height: 100%; margin: 0; }
  body { display: grid; place-items: center; padding: 1.5rem; box-sizing: border-box;
         background: #1b1310; color: #fff2df; font: 1.05rem/1.6 system-ui, -apple-system, "Segoe UI", sans-serif; text-align: center; }
  h1 { font: 700 1.8rem/1.2 Georgia, serif; color: #ffc53d; margin: 0 0 .5rem; }
  p { margin: 0; color: #f5e3c6; max-width: 34ch; }
</style>
</head>
<body>
  <main>
    <h1>This demo has ended</h1>
    <p>The sample website for New Shere Panjab Paratha House is no longer available.</p>
  </main>
</body>
</html>`;

export async function onRequest(context) {
  if (Date.now() < EXPIRES_AT) return context.next();
  return new Response(ENDED_PAGE, {
    status: 410,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
}
