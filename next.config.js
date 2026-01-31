/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/admissions", destination: "/login", permanent: false },
      { source: "/attendance", destination: "/student", permanent: false },
      { source: "/feed", destination: "/student", permanent: false },
      { source: "/marketplace", destination: "/student", permanent: false },
      { source: "/projects", destination: "/resume-analysis", permanent: false },
    ];
  },
};
module.exports = nextConfig;
