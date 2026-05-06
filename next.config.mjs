/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/for-dentists",
        destination: "https://westernsurgicalandsedation.com",
        permanent: false,
      },
      {
        source: "/for-patients",
        destination: "https://drwisdomteeth.com",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
