export function trackEvent(name: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
    return;
  }
  pushDataLayerEvent(name, params);
}

function pushDataLayerEvent(name: string, params?: Record<string, unknown>): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(params ? { event: name, ...params } : { event: name });
}

export function trackMetaLead(): void {
  pushDataLayerEvent('meta_lead');
}

export function trackMetaPageView(): void {
  pushDataLayerEvent('meta_page_view');
}

function classifyHref(href: string): string | null {
  const url = href.toLowerCase();
  if (url.startsWith('tel:')) return 'phone';
  if (url.includes('zalo.me') || url.includes('zaloapp.com')) return 'zalo';
  if (url.includes('m.me/') || url.includes('messenger.com')) return 'messenger';
  if (url.includes('facebook.com') || url.includes('fb.com')) return 'facebook';
  if (url.includes('tiktok.com')) return 'tiktok';
  if (url.includes('instagram.com')) return 'instagram';
  return null;
}

/** Track clicks on Zalo/phone, Messenger/Facebook, TikTok and Instagram links. */
export function initOutboundClickTracking(): void {
  if (typeof document === 'undefined') return;
  document.addEventListener('click', event => {
    const target = event.target as Element | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const kind = classifyHref(anchor.href);
    if (!kind) return;
    trackEvent('click', { event_category: 'outbound', link_type: kind, link_url: anchor.href });
  });
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
