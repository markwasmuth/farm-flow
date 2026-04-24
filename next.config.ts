import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the app under /rockbottom so it can be proxied from
  // markwasmuth.com/rockbottom via a Vercel rewrite on the markwasmuth-site project.
  // Internal links, static assets, and API routes all resolve under this prefix.
  basePath: '/rockbottom',

  async redirects() {
    return [
      // Make rock-bottom-farm.vercel.app root send visitors into the app.
      // basePath: false means "this redirect ignores basePath and runs at the true root".
      {
        source: '/',
        destination: '/rockbottom',
        permanent: false,
        basePath: false,
      },
    ];
  },
};

export default nextConfig;
