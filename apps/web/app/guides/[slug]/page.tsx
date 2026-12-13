import Image from "next/image";
import { notFound } from "next/navigation";
import { guides } from "../content";
import styles from "../guides.module.css";
import { GuideList, guideMetadata } from "../shared";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await getGuide(props);
  return guideMetadata(guide.title, guide.description, `/guides/${guide.slug}`);
}

export default async function GuidePage(props: Props) {
  const { title, slug, answer, category, body, screen, caption } =
    await getGuide(props);
  const home = "https://micaway.akashpanchal.com/";
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "MicAway", item: home },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: `${home}guides`,
      },
      { "@type": "ListItem", position: 3, name: title },
    ],
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumb).replaceAll("<", "\\u003c")}
      </script>
      <article>
        <header className={styles.intro}>
          <span className={styles.label}>{category}</span>
          <h1>{title}</h1>
          <p>{answer}</p>
        </header>
        <div className={styles.columns}>
          <div className={styles.body}>{body}</div>
          <figure>
            <Image
              alt={`MicAway menu showing the ${screen} state`}
              height={screen === "advanced" ? 1018 : 650}
              src={`/images/menu/${screen}.png`}
              unoptimized
              width={712}
            />
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
      </article>
      <section aria-label="More guides">
        <h2 className={styles.more}>More guides</h2>
        <GuideList current={slug} />
      </section>
    </>
  );
}
