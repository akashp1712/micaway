import { NextResponse } from "next/server";
import { getServerRelease } from "@/lib/github-releases";
import { releasesPage } from "@/public/release.mjs";

export const dynamic = "force-dynamic";

export async function GET() {
  const release = await getServerRelease();
  // Let the visitor choose on GitHub if no universal build is available.
  return NextResponse.redirect(release?.zipUrl ?? releasesPage, {
    status: 302,
    headers: {
      "Cache-Control": release?.zipUrl
        ? "public, max-age=0, s-maxage=300"
        : "no-store",
    },
  });
}
