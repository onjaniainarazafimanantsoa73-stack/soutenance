// next.config.mjs
export default {
  experimental: {
    turbopack: false,  // Désactive Turbopack
  },
  webpack(config, { isServer }) {
    // Vous pouvez personnaliser la configuration de Webpack ici si nécessaire
    return config;
  },
};
