import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

function localDevOrigins() {
  const privateIPv4 = /^(?:10\.|172\.(?:1[6-9]|2\d|3[01])\.|192\.168\.)/;
  const localAddresses = Object.values(networkInterfaces()).flatMap((interfaces) => interfaces ?? []);
  return [...new Set(
    localAddresses
      .filter(({ address, family, internal }) => family === "IPv4" && !internal && privateIPv4.test(address))
      .map(({ address }) => address),
  )];
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    localPatterns: [
      { pathname: "/images/rooms/*.webp" },
      { pathname: "/images/rooms/family-room/*" },
      { pathname: "/images/baghdad/*" },
      { pathname: "/images/dining/la-pizza/*" },
      { pathname: "/images/pools/hero.*" },
      { pathname: "/images/pools/gallery/*" },
      { pathname: "/images/rooms/deluxe-room/*" },
      { pathname: "/images/rooms/deluxe-room-2/*" },
      { pathname: "/images/weddings/*" },
      { pathname: "/images/meetings/*.webp" },
      { pathname: "/**", search: "" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return { ...nextConfig, allowedDevOrigins: localDevOrigins() };
  }
  return nextConfig;
}
