import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Указываем, что корень проекта - текущая директория
    root: __dirname,
  },
};

export default nextConfig;