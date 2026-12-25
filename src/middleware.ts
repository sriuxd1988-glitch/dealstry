import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
  const hostname = host.split(':')[0];
  const { pathname, search } = request.nextUrl;

  // Allow static assets, Next.js internals, and API routes through untouched
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images') ||
    pathname === '/favicon.png' ||
    pathname === '/dealstry-logo.png' ||
    pathname === '/icon.png' ||
    pathname === '/design-system.html'
  ) {
    return NextResponse.next();
  }

  // Subdomain: admin.dealstry.in
  if (hostname.startsWith('admin.')) {
    // Clean URLs on admin subdomain: /login -> /admin/login, / -> /admin
    if (pathname === '/admin') {
      return NextResponse.redirect(new URL(`/${search}`, request.url));
    }
    if (pathname === '/admin/login') {
      return NextResponse.redirect(new URL(`/login${search}`, request.url));
    }
    if (pathname === '/' || pathname === '') {
      return NextResponse.rewrite(new URL(`/admin${search}`, request.url));
    }
    if (!pathname.startsWith('/admin')) {
      return NextResponse.rewrite(new URL(`/admin${pathname}${search}`, request.url));
    }
    return NextResponse.next();
  }

  // Main domain: redirect dealstry.in/admin* -> https://admin.dealstry.in/*
  if ((hostname === 'dealstry.in' || hostname === 'www.dealstry.in') && pathname.startsWith('/admin')) {
    const subPath = pathname.replace(/^\/admin/, '') || '/';
    return NextResponse.redirect(new URL(`https://admin.dealstry.in${subPath}${search}`));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
