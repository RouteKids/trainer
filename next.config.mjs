/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  // Статический экспорт: `npm run build` кладёт готовый сайт в out/
  output: "export",
};

export default nextConfig;
