import type { NextConfig } from "next";

// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Simply Recipes (image CDN path)
      {
        protocol: 'https',
        hostname: 'www.simplyrecipes.com',
        pathname: '/thmb/**',
      },
      // Google image CDN (thumbnail)
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      // Untold Recipes
      {
        protocol: 'https',
        hostname: 'untoldrecipesbynosheen.com',
        pathname: '/wp-content/uploads/**',
      },
      // Alamy
      {
        protocol: 'https',
        hostname: 'c8.alamy.com',
        pathname: '/comp/**',
      },
      // Indian Healthy Recipes
      {
        protocol: 'https',
        hostname: 'www.indianhealthyrecipes.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;

