/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Bundle the 3D stack for server rendering too, so prerendering uses the
  // ESM builds instead of require("three"), which three.js has deprecated.
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
}

module.exports = nextConfig
