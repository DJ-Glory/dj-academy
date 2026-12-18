/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/courses", destination: "/dj-course", permanent: true },
      { source: "/skill-test", destination: "/dj-skill-test", permanent: true },
      { source: "/tools", destination: "/dj-tools", permanent: true },
      { source: "/simulator", destination: "/dj-simulator", permanent: true },
      { source: "/knowledge-hub", destination: "/learn", permanent: true },
    ];
  },
};
export default nextConfig;
