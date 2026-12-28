/**
 * Apollo company-level website visitor tracking.
 * The official snippet is unchanged. It runs only on the production
 * hostnames so preview, local, and vercel.app visits are not recorded.
 * Consent gating happens before this loader is called.
 */
export function loadApolloTracker() {
  const host = window.location.hostname;
  if (host !== "www.jgrtalent.com" && host !== "jgrtalent.com") {
    window.__jgrApolloWebsiteTracker = window.__jgrApolloWebsiteTracker || false;
    return;
  }
  if (window.__jgrApolloWebsiteTracker) return;
  window.__jgrApolloWebsiteTracker = true;

  const nonce = Math.random().toString(36).substring(7);
  const script = document.createElement("script");
  script.src = `https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=${nonce}`;
  script.async = true;
  script.defer = true;
  script.dataset.jgrApollo = "true";
  script.onload = function () {
    const tracking = (
      window as Window & {
        trackingFunctions?: { onLoad: (options: { appId: string }) => void };
      }
    ).trackingFunctions;
    tracking?.onLoad({ appId: "6b2162da786ddc0010aa5bc2" });
  };
  document.head.appendChild(script);
}
