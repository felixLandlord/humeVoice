/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['hume', '@humeai/voice-react'],
  turbopack: {},
  allowedDevOrigins: ['192.168.0.2', 'localhost'],
  webpack: (config, { isServer }) => {
    config.resolve.extensionAlias = {
      '.js': ['.js', '.ts', '.tsx'],
      '.jsx': ['.jsx', '.tsx'],
    };
    
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;

