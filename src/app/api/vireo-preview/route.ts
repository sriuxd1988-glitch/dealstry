import { NextRequest, NextResponse } from 'next/server';

const cache = new Map<string, string>();

const EMBED_STYLE = `
<style id="dealstry-vireo-embed-css">
  :root {
    --ax-accent: #FF5F2E !important;
    --ax-accent-2: #e64a19 !important;
    --ax-primary: #FF5F2E !important;
    --ax-primary-hover: #e64a19 !important;
    --ax-secondary: #ff7d57 !important;
    --bs-primary: #FF5F2E !important;
    --bs-primary-rgb: 255, 95, 46 !important;
    --bs-link-color: #FF5F2E !important;
    --bs-link-hover-color: #e64a19 !important;
    --bs-teal: #FF5F2E !important;
  }
  body {
    background: #f9fafb !important;
    color: #111827 !important;
  }
  .ax-sidebar,
  .ax-header {
    display: none !important;
  }
  .ax-layout,
  .ax-app {
    display: block !important;
    grid-template-columns: 1fr !important;
    padding-left: 0 !important;
    margin-left: 0 !important;
  }
  .ax-shell,
  .ax-main {
    margin-left: 0 !important;
    padding-left: 0 !important;
    padding-top: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    min-height: 100vh !important;
    background: #f9fafb !important;
  }
  .ax-btn.ax-btn--primary,
  .ax-btn--primary,
  .btn.btn-primary,
  .btn-primary {
    background: #FF5F2E !important;
    background-color: #FF5F2E !important;
    background-image: none !important;
    border-color: #FF5F2E !important;
    color: #ffffff !important;
  }
  .ax-btn.ax-btn--primary:hover,
  .ax-btn--primary:hover,
  .btn.btn-primary:hover,
  .btn-primary:hover {
    background: #e64a19 !important;
    background-color: #e64a19 !important;
    background-image: none !important;
    border-color: #e64a19 !important;
  }
  .ax-badge--primary,
  .badge-primary,
  .bg-primary {
    background: #FF5F2E !important;
    background-image: none !important;
  }
  .ax-gradient-primary,
  .bg-gradient-primary,
  .bg-primary-gradient {
    background: linear-gradient(135deg, #FF5F2E 0%, #e64a19 100%) !important;
  }
</style>
`;

export async function GET(req: NextRequest) {
  const rawPath = req.nextUrl.searchParams.get('path') || '/src/html/ui/buttons.html';
  if (!rawPath.startsWith('/src/html/') || rawPath.includes('..')) {
    return NextResponse.json({ error: 'Invalid path' }, { status: 400 });
  }

  try {
    let html = cache.get(rawPath);
    if (!html) {
      const upstream = await fetch(`https://vireo.jawad.work${rawPath}`, {
        headers: { 'User-Agent': 'Dealstry-Admin-Preview/1.0' },
      });
      if (!upstream.ok) {
        return NextResponse.json({ error: `Upstream ${upstream.status}` }, { status: upstream.status });
      }
      html = await upstream.text();
      cache.set(rawPath, html);
    }

    let modified = html.replace(/<head([^>]*)>/i, `<head$1>\n  <base href="https://vireo.jawad.work/">`);
    modified = modified.replace(/<\/body>/i, `${EMBED_STYLE}\n</body>`);

    return new NextResponse(modified, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load template' },
      { status: 502 }
    );
  }
}
