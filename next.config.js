/** @type {import('next').NextConfig} */

const isGithubPages =
  process.env.GITHUB_ACTIONS === "true" ||
  process.env.GITHUB_PAGES === "true";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const githubPagesBasePath =
  repositoryName && !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}`
    : "";

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (isGithubPages ? githubPagesBasePath : "");

const nextConfig = {
  output: "export",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  basePath,
  assetPrefix: basePath ? `${basePath}/` : "",

  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

module.exports = nextConfig;
