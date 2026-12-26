import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Any device on the home network, since the router can change this PC's address.
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
