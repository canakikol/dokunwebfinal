import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  // Depo kökünde ayrı bir package-lock.json var; kök olarak bu klasör kullanılmalı.
  turbopack: { root: __dirname },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  // Eski dokuntr.net adresleri
  async redirects() {
    const privacy = "https://www.dokunapp.com/privacy";
    return [
      { source: "/business", destination: "/", permanent: false },
      { source: "/iletisim", destination: "/#iletisim", permanent: false },
      { source: "/club/:path*", destination: "https://www.dokunapp.com/club", permanent: false },
      { source: "/kvkk", destination: privacy, permanent: false },
      { source: "/gizlilik-politikasi", destination: privacy, permanent: false },
      { source: "/kullanim-kosullari", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
