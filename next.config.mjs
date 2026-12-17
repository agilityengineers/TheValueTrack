/** @type {import('next').NextConfig} */
const nextConfig = {
  // The current WordPress site serves every page and post with a trailing
  // slash (/value-building/, /your-company-is-losing-value/). Matching that
  // keeps each address identical after the move.
  trailingSlash: true,
};

export default nextConfig;
