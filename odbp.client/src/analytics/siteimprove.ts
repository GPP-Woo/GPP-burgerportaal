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

  loadScript(`${SITEIMPROVE_URL}/js/siteanalyze_${accountId}.js`);

  let previousUrl = toTrackedUrl(document.referrer);
  // The script registers the first pageview itself
  let isFirst = true;

  // Always push to window._sz, since the script replaces its push method once loaded
  return {
    track: (path: string, title: string) => {
      const url = toTrackedUrl(path);

      if (!isFirst) window._sz!.push(["trackdynamic", { url, ref: previousUrl, title }]);

      isFirst = false;
      previousUrl = url;
    },
    // The automatic pageview may have been spent on an excluded route
    stop: () => {
      isFirst = false;
      previousUrl = "";
    }
  } satisfies Tracker;
};
