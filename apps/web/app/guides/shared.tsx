import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "./content";
import styles from "./guides.module.css";

export function guideMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const image = {
    url: "/images/micaway-turnaway.png",
    width: 1672,
    height: 941,
    alt: "An AirPods wearer turning away from a Mac",
  };
  return {
    title: `${title} | MicAway`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: path === "/guides" ? "website" : "article",
      siteName: "MicAway",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function GuideList({ current }: { current?: string }) {
  return (
    <ul className={styles.list}>
      {guides
        .filter(({ slug }) => slug !== current)
        .map(({ slug, title, category }) => (
          <li key={slug}>
            <Link href={`/guides/${slug}`} prefetch={false}>
              <span className={styles.label}>{category}</span>
              {title}
              <ArrowUpRight aria-hidden="true" size={20} />
            </Link>
          </li>
        ))}
    </ul>
  );
}
