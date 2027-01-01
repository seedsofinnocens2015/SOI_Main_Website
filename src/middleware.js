// src/middleware.js
import { NextResponse } from 'next/server';
import {
  AGENT_LINK_HEADER,
  HOMEPAGE_MARKDOWN,
  prefersMarkdown,
} from './app/utils/siteMarkdown';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Ignore internal Next.js paths and system routes
  if (pathname.startsWith('/_')) {
    return NextResponse.next();
  }

  // Support direct host header and reverse-proxy x-forwarded-host header (Hostinger / Apache / Nginx)
  const host =
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    '';
  const hostname = host.split(':')[0].toLowerCase();

  // 1. Preserve existing domain redirect: seedsofinnocens.com -> www.seedsofinnocens.com
  if (hostname === 'seedsofinnocens.com') {
    const url = request.nextUrl.clone();
    url.host = 'www.seedsofinnocens.com';
    return NextResponse.redirect(url, 301);
  }

  // 2. Redirect legacy /soi-surgical-centre to official surgical centre subdomain
  if (pathname === '/soi-surgical-centre' || pathname === '/soi-surgical-centre/') {
    return NextResponse.redirect('https://soisurgicalcentre.seedsofinnocens.com/', 301);
  }

  // 3. Redirect legacy /ivf-doctor listing page to /ivf-doctors/ (keep /ivf-doctor/<slug> intact)
  if (pathname === '/ivf-doctor' || pathname === '/ivf-doctor/') {
    const url = request.nextUrl.clone();
    url.pathname = '/ivf-doctors/';
    return NextResponse.redirect(url, 301);
  }

  // 4. Homepage content negotiation (Markdown for agents) + RFC 8288 Link discovery headers
  if (pathname === '/' || pathname === '') {
    if (prefersMarkdown(request.headers.get('accept'))) {
      return new NextResponse(HOMEPAGE_MARKDOWN, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          Vary: 'Accept',
          Link: AGENT_LINK_HEADER,
          'Cache-Control': 'public, max-age=300, s-maxage=300',
        },
      });
    }

    const response = NextResponse.next();
    response.headers.set('Link', AGENT_LINK_HEADER);
    response.headers.set('Vary', 'Accept');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|assets/|fonts/).*)',
  ],
};
