/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  // Самодостаточная сборка для Docker: .next/standalone содержит сервер и
  // только нужные зависимости
  output: "standalone",
};

export default nextConfig;
