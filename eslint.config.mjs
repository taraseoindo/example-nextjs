import nextConfig from "eslint-config-next";

/** @type {import("eslint").Linter.Config} */
const config = [
  ...nextConfig,
  {
    rules: {
      // You can relax or add rules here if needed
    },
  },
];

export default config;

