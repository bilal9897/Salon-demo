interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
  PRODUCTION_DOMAIN?: string;
  SITE_ENV?: string;
  ALLOW_INDEXING?: string;
  PRODUCTION_DEPLOY_ENABLED?: string;
}

const DEMO_HOST_SUFFIXES = ['.workers.dev', '.pages.dev', '.trycloudflare.com'];

function isDemoOrLocalHost(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    DEMO_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix))
  );
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();
    const productionHost = (env.PRODUCTION_DOMAIN || 'apsarasalon.com').toLowerCase().trim();
    const matchesProductionHost =
      hostname === productionHost || hostname === `www.${productionHost}`;

    // Never allow accidental noindex on the verified production domain,
    // and strictly lock all *.workers.dev / preview / local hosts to noindex.
    const isProductionSite = matchesProductionHost && !isDemoOrLocalHost(hostname);

    // 1. Canonical non-trailing-slash enforcement (matches canonical tags & sitemap.xml)
    if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
      const cleanPath = url.pathname.replace(/\/+$/, '');
      return Response.redirect(`${url.origin}${cleanPath}${url.search}`, 301);
    }

    // 2. Canonical extensionless paths (avoid duplicate .html indexing)
    if (url.pathname !== '/404.html' && url.pathname.endsWith('.html')) {
      const cleanPath = url.pathname.replace(/\.html$/, '') || '/';
      return Response.redirect(`${url.origin}${cleanPath}${url.search}`, 301);
    }

    // 3. Demo Protection (*.workers.dev):
    // Allow crawling in robots.txt so Googlebot can fetch pages & detect X-Robots-Tag: noindex,
    // and omit any demo Sitemap directive so the demo sitemap is never advertised or indexed.
    if (!isProductionSite && url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\n', {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'no-store',
        },
      });
    }

    // Do not serve sitemap.xml on demo/preview hosts
    if (!isProductionSite && url.pathname === '/sitemap.xml') {
      return new Response('Sitemap disabled on demo host.', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'no-store',
        },
      });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);

    if (url.pathname === '/llms.txt' || url.pathname === '/robots.txt') {
      headers.set('Content-Type', 'text/plain; charset=utf-8');
    } else if (url.pathname === '/sitemap.xml') {
      headers.set('Content-Type', 'application/xml; charset=utf-8');
    }

    if (!isProductionSite) {
      headers.set('X-Robots-Tag', 'noindex, nofollow');
    } else {
      // Safeguard: ensure production responses never carry accidental noindex headers
      const existingRobots = headers.get('X-Robots-Tag');
      if (existingRobots && existingRobots.toLowerCase().includes('noindex')) {
        headers.delete('X-Robots-Tag');
      }
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};

export default worker;
