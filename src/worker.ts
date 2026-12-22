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

function canonicalizePath(pathname: string): string {
  let clean = pathname;
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.replace(/\/+$/, '') || '/';
  }
  if (clean !== '/404.html' && clean.endsWith('.html')) {
    clean = clean.replace(/\.html$/, '') || '/';
  }
  return clean;
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();
    const productionHost = (env.PRODUCTION_DOMAIN || 'apsarasalon.com').toLowerCase().trim();
    const isApexProduction = hostname === productionHost;
    const isWwwProduction = hostname === `www.${productionHost}`;
    const isProductionSite = (isApexProduction || isWwwProduction) && !isDemoOrLocalHost(hostname);

    const canonicalPath = canonicalizePath(url.pathname);
    const needsPathRedirect = canonicalPath !== url.pathname;
    const needsApexRedirect = isWwwProduction;
    const needsHttpsRedirect = isProductionSite && url.protocol === 'http:';

    // Single-hop canonical redirect: HTTPS + apex apsarasalon.com + extensionless no-trailing-slash
    if (needsApexRedirect || needsHttpsRedirect || needsPathRedirect) {
      const targetOrigin = isProductionSite
        ? `https://${productionHost}`
        : url.origin;
      return Response.redirect(`${targetOrigin}${canonicalPath}${url.search}`, 301);
    }

    // Demo protection (*.workers.dev / preview / local):
    // Keep robots.txt crawlable so Google detects X-Robots-Tag: noindex,
    // and disable sitemap.xml on demo hosts.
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
