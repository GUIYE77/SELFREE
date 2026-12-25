import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const config: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  poweredByHeader: false,
  images: {
    // Añade aquí los dominios de tu CDN / banco de imágenes con licencia.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // Las guías estaban en /blog: se redirigen para no perder enlaces ya compartidos.
  async redirects() {
    const to = { es: "guias", en: "guides", de: "ratgeber", fr: "guides" } as const;
    return Object.entries(to).flatMap(([l, v]) => [
      { source: `/${l}/blog`, destination: `/${l}/${v}`, permanent: true },
      { source: `/${l}/blog/:slug*`, destination: `/${l}/${v}/:slug*`, permanent: true },
    ]);
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default config;
