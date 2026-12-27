/**
 * Apollo company-level website visitor tracking.
 * The official snippet is unchanged. It runs only on the production
 * hostnames so preview, local, and vercel.app visits are not recorded.
 * A native script tag is rendered in the document head so the snippet
 * executes as code before the app renders, once per full page load.
 */
const APOLLO_WEBSITE_TRACKER = `
(function(){
  var host = window.location.hostname;
  if (host !== "www.jgrtalent.com" && host !== "jgrtalent.com") return;
  if (window.__jgrApolloWebsiteTracker) return;
  window.__jgrApolloWebsiteTracker = true;
  function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,o.onload=function(){window.trackingFunctions.onLoad({appId:"6b2162da786ddc0010aa5bc2"})},document.head.appendChild(o)}
  initApollo();
})();
`;

export function ApolloWebsiteTracker() {
  return (
    <script
      id="apollo-website-tracker"
      dangerouslySetInnerHTML={{ __html: APOLLO_WEBSITE_TRACKER }}
    />
  );
}
