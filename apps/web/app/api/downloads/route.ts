import { NextResponse } from "next/server";
import { getServerRelease } from "@/lib/github-releases";

// Cache only validated responses. A GitHub outage during build must not
// determine whether this route is prerendered.
export const dynamic = "force-dynamic";

export async function GET() {
  const release = await getServerRelease();
  if (!release) {
    return NextResponse.json(
      { error: "GitHub download count unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
  return NextResponse.json(
    {
      downloads: release.downloads,
      source: "github_releases",
      tag: release.tag,
    },
    { headers: { "Cache-Control": "public, max-age=0, s-maxage=3600" } }
  );
}
