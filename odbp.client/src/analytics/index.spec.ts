import { nextTick } from "vue";
import { createMemoryHistory, createRouter, type RouteRecordRaw } from "vue-router";
import { beforeEach, describe, expect, test, vi } from "vitest";

const component = { render: () => null };

const routes: RouteRecordRaw[] = [
  { path: "/", component, meta: { title: "Homepage" } },
  { path: "/zoeken", component, meta: { title: "Zoeken" } },
  { path: "/oud", redirect: "/zoeken" },
  {
    path: "/beheer",
    component,
    meta: { noAnalytics: true },
    children: [
      { path: "", component },
      { path: ":pathMatch(.*)*", component },
      { path: "/forbidden", component }
    ]
  },
  { path: "/:pathMatch(.*)*", component, meta: { title: "Pagina niet gevonden" } }
];

const matomo = { tool: "Matomo", url: "https://matomo.example.com", identifier: "7" } as const;

const setup = async (analytics: unknown = matomo, referrer = "") => {
  vi.resetModules();
  window._paq = undefined;
  window.plausible = undefined;
  window._sz = undefined;
  document.head.innerHTML = "";
  Object.defineProperty(document, "referrer", { value: referrer, configurable: true });

  const { initAnalytics, trackSearch, trackDocument } = await import("./index");
  const router = createRouter({ history: createMemoryHistory(), routes });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initAnalytics(router, analytics as any);

  const go = async (path: string) => {
    await router.push(path);
    await nextTick();
  };

  return { go, trackSearch, trackDocument };
};

const documentEvent = {
  action: "download",
  titel: "Jaarverslag",
  bestandsnaam: "Jaarverslag.PDF",
  documentPath: "/documenten/d1?a=1#x",
  publicatiePath: "/publicaties/p1"
} as const;

const commands = (name: string) => (window._paq ?? []).filter(([command]) => command === name);
const trackedUrls = () => commands("setCustomUrl").map(([, url]) => url);

describe("analytics (Plausible)", () => {
  const plausible = {
    tool: "Plausible",
    url: "https://plausible.example.com/",
    identifier: "pa-AbC123_-x"
  } as const;

  const pageviews = () => window.plausible?.q ?? [];

  test("loads the script of the configured key asynchronously", async () => {
    await setup(plausible);

    const script = document.head.querySelector("script");

    expect(script?.src).toBe("https://plausible.example.com/js/pa-AbC123_-x.js");
    expect(script?.async).toBe(true);
  });

  test("turns off the automatic tracking of the script before it loads", async () => {
    await setup(plausible);

    expect(window.plausible?.o).toMatchObject({
      autoCapturePageviews: false,
      outboundLinks: false,
      fileDownloads: false,
      formSubmissions: false
    });
  });

  test.each([
    [
      "https://extern.example.com/pad/dossier?naam=jansen#deel",
      "https://extern.example.com/pad/dossier"
    ],
    ["", null]
  ])("sends the referrer %j as %j", async (referrer, expected) => {
    await setup(plausible);

    const payload = window.plausible?.o?.transformRequest?.({ n: "pageview", r: referrer });

    expect(payload).toEqual({ n: "pageview", r: expected });
  });

  test("tracks one pageview per navigation with only the path and the title as property", async () => {
    const { go } = await setup(plausible);
    document.title = "Portaal";
    await go("/");
    await go("/zoeken?query=jansen#resultaten");
    await go("/zoeken?query=a");

    expect(pageviews()).toEqual([
      ["pageview", { u: `${window.location.origin}/`, props: { title: "Portaal" } }],
      ["pageview", { u: `${window.location.origin}/zoeken`, props: { title: "Portaal" } }]
    ]);
  });

  test("sends a search as an own event with a masked term, the result count and filter names", async () => {
    const { trackSearch } = await setup(plausible);

    trackSearch({
      term: "bsn 123456782 woo",
      filters: { publishers: ["Gemeente", "Provincie"] },
      count: 12
    });

    expect(pageviews()).toEqual([
      [
        "search",
        {
          u: `${window.location.origin}/`,
          props: {
            query: "bsn [nummer] woo | publishers: Gemeente, Provincie",
            term: "bsn [nummer] woo",
            results: "12",
            filter_publishers: "Gemeente, Provincie"
          }
        }
      ]
    ]);
  });

  test("sends a download and a view as distinct events with a path-only document reference", async () => {
    const { trackDocument } = await setup(plausible);

    trackDocument(documentEvent);
    trackDocument({ ...documentEvent, action: "view" });

    const props = {
      titel: "Jaarverslag",
      bestandsnaam: "Jaarverslag.PDF",
      bestandstype: "pdf",
      document: `${window.location.origin}/documenten/d1`,
      publicatie: `${window.location.origin}/publicaties/p1`
    };

    expect(pageviews()).toEqual([
      ["document_gedownload", { u: `${window.location.origin}/`, props }],
      ["document_bekeken", { u: `${window.location.origin}/`, props }]
    ]);
  });

  test("leaves the term property out for a search with only filters", async () => {
    const { trackSearch } = await setup(plausible);

    trackSearch({ term: "", filters: { publishers: ["Gemeente"] }, count: 0 });

    expect(pageviews()[0][1]).toMatchObject({
      props: { query: "publishers: Gemeente", results: "0" }
    });
    expect(pageviews()[0][1]).not.toHaveProperty("props.term");
  });

  test("does not track routes that opt out", async () => {
    const { go } = await setup(plausible);
    await go("/beheer");

    expect(pageviews()).toHaveLength(0);
  });

  test("stops the engagement tracking of the previous page when entering a route that opts out", async () => {
    const { go } = await setup(plausible);
    await go("/");
    await go("/beheer");
    await go("/beheer/sub");

    const ignored = pageviews()[1][1] as { u: string };

    expect(pageviews()).toHaveLength(2);
    expect(window.plausible?.o?.transformRequest?.({ n: "pageview", u: ignored.u })).toBeNull();
  });
});

describe("analytics (Siteimprove)", () => {
  const siteimprove = { tool: "Siteimprove", url: null, identifier: "1234567" } as const;

  const dynamic = () => (window._sz ?? []).filter(([command]) => command === "trackdynamic");

  test("loads the script of the account from the fixed address, without a configured URL", async () => {
    const { go } = await setup(siteimprove);

    expect(document.head.querySelector("script")).toBeNull();

    await go("/");

    const script = document.head.querySelector("script");

    expect(script?.src).toBe("https://siteimproveanalytics.com/js/siteanalyze_1234567.js");
    expect(script?.async).toBe(true);
  });

  test("leaves the first pageview to the script and sends later navigations with only the path", async () => {
    const { go } = await setup(siteimprove);

    await go("/");
    await go("/zoeken?query=jansen#resultaten");

    expect(dynamic()).toEqual([
      [
        "trackdynamic",
        { url: `${window.location.origin}/zoeken`, ref: `${window.location.origin}/`, title: "" }
      ]
    ]);
  });

  test("does not load the script on an excluded first page, but with the first tracked page", async () => {
    const { go } = await setup(siteimprove);

    await go("/beheer");

    expect(document.head.querySelector("script")).toBeNull();

    await go("/zoeken");
    await go("/");

    expect(document.head.querySelectorAll("script")).toHaveLength(1);
    expect(dynamic()).toHaveLength(1);
  });
});

describe("analytics (Matomo)", () => {
  beforeEach(() => {
    document.title = "Portaal";
  });

  test("loads the script asynchronously and disables cookies before the first pageview", async () => {
    const { go } = await setup();
    await go("/");

    const script = document.head.querySelector("script");

    expect(script?.src).toBe("https://matomo.example.com/matomo.js");
    expect(script?.async).toBe(true);
    expect(window._paq?.[0]).toEqual(["disableCookies"]);
    expect(window._paq).toContainEqual(["setSiteId", "7"]);
    expect(commands("enableLinkTracking")).toHaveLength(0);
  });

  test("appends the endpoints to the path of a URL with a query or hash", async () => {
    await setup({ ...matomo, url: "https://matomo.example.com/matomo?a=1#dashboard" });

    expect(document.head.querySelector("script")?.src).toBe(
      "https://matomo.example.com/matomo/matomo.js"
    );
    expect(window._paq).toContainEqual([
      "setTrackerUrl",
      "https://matomo.example.com/matomo/matomo.php"
    ]);
  });

  test("loads nothing for an unusable URL", async () => {
    const { go } = await setup({ ...matomo, url: "not a url" });
    await go("/");

    expect(window._paq).toBeUndefined();
    expect(document.head.querySelector("script")).toBeNull();
  });

  test("sends a search as site search with the masked term and the filters as category", async () => {
    const { go, trackSearch } = await setup();
    await go("/zoeken");

    trackSearch({
      term: "bsn 123456782",
      filters: { publishers: ["Gemeente", "Provincie"], resultTypes: ["Document"] },
      count: 3
    });

    expect(commands("trackSiteSearch")).toEqual([
      [
        "trackSiteSearch",
        "bsn [nummer]",
        "publishers: Gemeente, Provincie | resultTypes: Document",
        3
      ]
    ]);
    expect(trackedUrls()).toEqual([`${window.location.origin}/zoeken`]);
  });

  test("uses a placeholder keyword for a search with only filters, and no category without filters", async () => {
    const { go, trackSearch } = await setup();
    await go("/zoeken");

    trackSearch({ term: "", filters: { publishers: ["Gemeente"] }, count: 4 });
    trackSearch({ term: "jansen", filters: {}, count: 1 });

    expect(commands("trackSiteSearch")).toEqual([
      ["trackSiteSearch", "(geen zoekterm)", "publishers: Gemeente", 4],
      ["trackSiteSearch", "jansen", false, 1]
    ]);
  });

  test("sends one event per download or view, with the title and a path-only reference", async () => {
    const { go, trackDocument } = await setup();
    await go("/zoeken");

    trackDocument(documentEvent);
    trackDocument({ ...documentEvent, action: "view" });

    const name = `Jaarverslag | Jaarverslag.PDF | ${window.location.origin}/documenten/d1 | ${window.location.origin}/publicaties/p1`;

    expect(commands("trackEvent")).toEqual([
      ["trackEvent", "Document", "Gedownload", name],
      ["trackEvent", "Document", "Bekeken", name]
    ]);
  });

  test("tracks the first visit of the homepage exactly once", async () => {
    const { go } = await setup();
    await go("/");

    expect(commands("trackPageView")).toHaveLength(1);
    expect(trackedUrls()).toEqual([`${window.location.origin}/`]);
  });

  test("only tracks the path, also for the referrer", async () => {
    const { go } = await setup();
    await go("/");
    await go("/zoeken?query=jansen#resultaten");

    expect(trackedUrls()).toEqual([
      `${window.location.origin}/`,
      `${window.location.origin}/zoeken`
    ]);
    expect(commands("setReferrerUrl")).toEqual([["setReferrerUrl", `${window.location.origin}/`]]);
  });

  test("replaces a referrer with a query string after a full page load", async () => {
    const { go } = await setup(matomo, `${window.location.origin}/zoeken?query=jansen`);
    await go("/");

    expect(commands("setReferrerUrl")).toEqual([
      ["setReferrerUrl", `${window.location.origin}/zoeken`]
    ]);
  });

  test("does not track navigations that only change the query or hash", async () => {
    const { go } = await setup();
    await go("/zoeken");
    await go("/zoeken?query=a");
    await go("/zoeken?query=a#anker");

    expect(commands("trackPageView")).toHaveLength(1);
  });

  test("only tracks the final destination of a redirect", async () => {
    const { go } = await setup();
    await go("/oud");

    expect(trackedUrls()).toEqual([`${window.location.origin}/zoeken`]);
  });

  test("tracks unknown paths as not found", async () => {
    const { go } = await setup();
    await go("/onbekend");

    expect(trackedUrls()).toEqual([`${window.location.origin}/onbekend`]);
  });

  test("does not track routes that opt out, including child routes outside /beheer", async () => {
    const { go } = await setup();
    await go("/beheer");
    await go("/forbidden");
    await go("/beheer/abcde");

    expect(commands("trackPageView")).toHaveLength(0);
  });

  test.each([{ tool: "None", url: "", identifier: "" }, null])(
    "loads nothing without an analytics tool (%o)",
    async (analytics) => {
      const { go, trackDocument } = await setup(analytics);
      await go("/");
      trackDocument(documentEvent);

      expect(window._paq).toBeUndefined();
      expect(document.head.querySelector("script")).toBeNull();
    }
  );
});
