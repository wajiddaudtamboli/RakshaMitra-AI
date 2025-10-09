/** @type {import('next').NextConfig} */
const nextConfig = {
  // Handle external dependencies
  experimental: {
    esmExternals: true,
  },
  
  // Configure webpack for better build handling
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    
    // Handle SQLite module for client-side
    config.externals = config.externals || [];
    config.externals.push({
      'better-sqlite3': 'commonjs better-sqlite3',
    });
    
    return config;
  },
  
  // Image optimization
  images: {
    domains: ['localhost', 'vercel.app'],
    unoptimized: false,
  },
  
  // Environment variables
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};

export default nextConfig;
