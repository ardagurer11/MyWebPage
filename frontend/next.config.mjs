/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: true,
      },
    output: 'export',
    // Export each page as a folder with index.html (About/index.html instead of About.html), so static hosts
    // like DigitalOcean App Platform serve /About/ without needing .html rewrite rules
    trailingSlash: true,
};

export default nextConfig;
