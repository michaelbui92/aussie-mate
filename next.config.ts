import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Allow Next/Image to optimize remote images from Unsplash.
  // Without this, <Image src="https://images.unsplash.com/..." /> errors at build.
  images: {
    // AVIF first: the destination and experience photography is the largest payload on the site, and
    // AVIF is ~30-50% smaller than WebP at the same quality. Next falls back down the list itself.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Every page reads x-am-locale from the request (proxy.ts) so it can state the right
        // canonical and hreflang, which makes each route dynamic -- Next then sends
        // "Cache-Control: private, no-store" and nothing is cached at the edge, so every visit
        // and every crawl reaches the origin.
        //
        // The response does not vary by visitor: the locale comes from the URL, not a cookie or
        // a header. So the page is safe to hold at the edge. CDN-Cache-Control is the separate
        // directive for shared caches, which leaves Next's Cache-Control for browsers alone --
        // setting Cache-Control here would fight it and send two conflicting values.
        source: "/((?!_next/|api/|images/|.*\\.).*)",
        headers: [
          { key: "CDN-Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=86400" },
          { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The old /journey/visiting page was renamed to /journey/before-you-come
      // and its day-one content merged into /journey/arrived. Send old links
      // to the arrived page (where the day-one content lives) and let
      // /journey/before-you-come handle pre-arrival planning from the hub.
      // The nav parents are dropdown toggles, not links, but the breadcrumb offers them as
      // parents, so a reader (or a crawler) following "Home > Living" got a 404. Each parent
      // lands on its first child until a real hub exists for it.
      { source: "/living", destination: "/cost-of-living", permanent: false },
      { source: "/learn", destination: "/visa", permanent: false },
      { source: "/the-journey", destination: "/journey", permanent: false },
      {
        source: "/journey/visiting",
        destination: "/journey/arrived",
        permanent: true,
      },
      // The /resources page was retired. Its content lives on /about (the projects
      // section) — /other-tools itself was deleted later, so this used to land on a 404.
      {
        source: "/resources",
        destination: "/about",
        permanent: true,
      },
      // /editorial was folded into /about, but it is still indexed and still linked from
      // older pages. permanentRedirect() during render streams a 200 on these request-rendered
      // routes, so the redirect belongs here, where it is a real 308.
      { source: "/editorial", destination: "/about", permanent: true },
      { source: "/ja/editorial", destination: "/ja/about", permanent: true },
      { source: "/zh/editorial", destination: "/zh/about", permanent: true },
      { source: "/ko/editorial", destination: "/ko/about", permanent: true },
    ];
  },
};

export default nextConfig;
