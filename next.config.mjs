/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // wagmi 3.x connectors have optional peer deps that aren't installed.
    // Map them to false so webpack doesn't fail on missing modules.
    const missingModules = [
      "porto",
      "porto/internal",
      "@base-org/account",
      "@coinbase/wallet-sdk",
      "@gemini-wallet/core",
      "@metamask/sdk",
      "@safe-global/safe-apps-sdk",
      "@safe-global/safe-apps-provider",
      "@walletconnect/ethereum-provider",
    ];
    for (const mod of missingModules) {
      config.resolve.alias[mod] = false;
    }
    return config;
  },
};

export default nextConfig;
