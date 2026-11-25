import { META_PIXEL_ID, preenchido } from "@/config";
import { canTrack, onConsentChange } from "@/lib/consent";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[][]; loaded: boolean; version: string; push: unknown };
let loaded = false;

function loadPixel() {
  if (loaded || !preenchido(META_PIXEL_ID)) return;
  loaded = true;
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
  if (!w.fbq) {
    const n = function (...args: unknown[]) { n.callMethod ? n.callMethod(...args) : n.queue.push(args); } as Fbq;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    w.fbq = n; w._fbq = n;
    const s = document.createElement("script");
    s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
  }
  w.fbq!("init", META_PIXEL_ID);
  w.fbq!("track", "PageView");
}

/** Carrega o Pixel só com permissão de publicidade; chame em useEffect. */
export function startPixel() {
  void canTrack("advertising").then(ok => ok && loadPixel());
  return onConsentChange(() => void canTrack("advertising").then(ok => ok && loadPixel()));
}

export function trackPixel(event: "ViewContent" | "InitiateCheckout") {
  if (!loaded) return;
  (window as unknown as { fbq?: Fbq }).fbq?.("track", event);
}
