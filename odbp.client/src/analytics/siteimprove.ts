import { loadScript, toTrackedUrl, type Tracker } from "./utils";

declare global {
  interface Window {
    _sz?: unknown[][];
  }
}

// Fixed: Siteimprove is a hosted service. Keep in sync with AnalyticsOriginMiddleware
export const SITEIMPROVE_URL = "https://siteimproveanalytics.com";

export const loadSiteimprove = (accountId: string) => {
  window._sz = window._sz || [];

  let previousUrl = toTrackedUrl(document.referrer);
  let isLoaded = false;

  // Always push to window._sz, since the script replaces its push method once loaded
  return {
    track: (path: string, title: string) => {
      const url = toTrackedUrl(path);

      if (isLoaded) {
        window._sz!.push(["trackdynamic", { url, ref: previousUrl, title }]);
      } else {
        // Loaded with the first tracked page instead of at startup, so an excluded first route is never registered by the script
        isLoaded = true;
        loadScript(`${SITEIMPROVE_URL}/js/siteanalyze_${accountId}.js`);
      }

      previousUrl = url;
    },
    // Leaving a tracked page for an excluded route must not become the referrer
    stop: () => {
      previousUrl = "";
    }
  } satisfies Tracker;
};
