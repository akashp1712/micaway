"use client";

import { useEffect, useState } from "react";

const versionTag = /^v\d+\.\d+\.\d+$/;

/** Hide the label unless the API supplies both the count and its release. */
export function DownloadCount({ prefix = "" }: { prefix?: string }) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/downloads", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Download count unavailable");
        }
        return response.json();
      })
      .then(({ downloads, tag }) => {
        if (
          !Number.isSafeInteger(downloads) ||
          downloads < 0 ||
          typeof tag !== "string" ||
          !versionTag.test(tag)
        ) {
          return;
        }
        const unit = downloads === 1 ? "download" : "downloads";
        setLabel(`${downloads.toLocaleString("en")} ZIP ${unit} for ${tag}`);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setLabel(null);
      });

    return () => controller.abort();
  }, []);

  return (
    <span aria-live="polite">
      {label === null ? null : `${prefix}${label}`}
    </span>
  );
}
