// Google Analytics, property "Realm" in the Lighthouse Luxury account.
//
// GOOGLE_TAG is the tag Google Analytics asks the site to load for this property (Admin > Data streams >
// Realm website > View tag instructions). MEASUREMENT_ID is the same stream's ID as shown in reports.
// To switch analytics off, empty GOOGLE_TAG: the site then loads nothing from Google and shows no cookie notice.
export const GOOGLE_TAG = 'GTM-W8VX9PV5';
export const MEASUREMENT_ID = 'G-KEWBS27LQB';

// Called only after a visitor has pressed "Accept" (now, or on an earlier visit). This is Google's own
// install snippet for the tag above, loaded on demand instead of from the page's <head>.
export function startAnalytics() {
  if (!GOOGLE_TAG || window.__realmAnalytics) return;
  window.__realmAnalytics = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GOOGLE_TAG)}`;
  document.head.appendChild(script);
}
