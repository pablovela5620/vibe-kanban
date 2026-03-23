export interface LocalApiTransport {
  request: (pathOrUrl: string, init?: RequestInit) => Promise<Response>;
  openWebSocket: (pathOrUrl: string) => Promise<WebSocket> | WebSocket;
}

const basePath =
  import.meta.env.BASE_URL === '/'
    ? ''
    : `/${import.meta.env.BASE_URL.replace(/^\/+|\/+$/g, '')}`;

function isAbsoluteUrl(pathOrUrl: string): boolean {
  return /^https?:\/\//i.test(pathOrUrl) || /^wss?:\/\//i.test(pathOrUrl);
}

function withBasePath(pathOrUrl: string): string {
  if (isAbsoluteUrl(pathOrUrl) || !basePath) {
    return pathOrUrl;
  }

  const normalizedPath = pathOrUrl.startsWith('/')
    ? pathOrUrl
    : `/${pathOrUrl}`;

  if (
    normalizedPath === basePath ||
    normalizedPath.startsWith(`${basePath}/`)
  ) {
    return normalizedPath;
  }

  return `${basePath}${normalizedPath}`;
}

function stripBasePath(pathname: string): string {
  if (!basePath) {
    return pathname;
  }

  if (pathname === basePath) {
    return '/';
  }

  if (pathname.startsWith(`${basePath}/`)) {
    return pathname.slice(basePath.length);
  }

  return pathname;
}

function toAbsoluteWsUrl(pathOrUrl: string): string {
  if (/^wss?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl.replace(/^http/i, 'ws');
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const baseAwarePath = withBasePath(pathOrUrl);
  const normalizedPath = baseAwarePath.startsWith('/')
    ? baseAwarePath
    : `/${baseAwarePath}`;
  return `${protocol}//${window.location.host}${normalizedPath}`;
}

const defaultTransport: LocalApiTransport = {
  request: (pathOrUrl, init = {}) => fetch(withBasePath(pathOrUrl), init),
  openWebSocket: (pathOrUrl) => new WebSocket(toAbsoluteWsUrl(pathOrUrl)),
};

let transport: LocalApiTransport = defaultTransport;

export function setLocalApiTransport(nextTransport: LocalApiTransport | null) {
  transport = nextTransport ?? defaultTransport;
}

export async function makeLocalApiRequest(
  pathOrUrl: string,
  init: RequestInit = {}
): Promise<Response> {
  return transport.request(pathOrUrl, init);
}

export async function openLocalApiWebSocket(
  pathOrUrl: string
): Promise<WebSocket> {
  return transport.openWebSocket(pathOrUrl);
}

export function isLocalApiPath(pathOrUrl: string): boolean {
  if (isAbsoluteUrl(pathOrUrl)) {
    const url = new URL(pathOrUrl);
    return stripBasePath(url.pathname).startsWith('/api/');
  }

  const normalizedPath = pathOrUrl.startsWith('/')
    ? pathOrUrl
    : `/${pathOrUrl}`;
  return stripBasePath(normalizedPath).startsWith('/api/');
}

export function toPathAndQuery(pathOrUrl: string): string {
  if (isAbsoluteUrl(pathOrUrl)) {
    const url = new URL(pathOrUrl);
    return `${url.pathname}${url.search}`;
  }

  return withBasePath(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`);
}
