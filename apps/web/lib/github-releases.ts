import { getLatestRelease } from "../public/release.mjs";

// Only the server can add credentials to the shared public metadata request.
export function getServerRelease() {
  const token = process.env.GITHUB_TOKEN;
  return getLatestRelease({
    "User-Agent": "micaway-web",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });
}
