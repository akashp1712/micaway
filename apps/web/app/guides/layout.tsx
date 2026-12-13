import { Mic } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./guides.module.css";

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.bar}>
        <nav aria-label="Breadcrumb">
          <a className={styles.brand} href="/#">
            <Mic aria-hidden="true" size={20} />
            MicAway
          </a>
          <span aria-hidden="true">/</span>
          <Link href="/guides" prefetch={false}>
            Guides
          </Link>
        </nav>
        <a href="/#download">Get for Mac ↓</a>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <a href="/#app">App tour</a>
        <a href="/compatibility.md">Compatibility</a>
        <a href="/install.md">Install preview</a>
        <a href="https://github.com/akashp1712/micaway">GitHub</a>
      </footer>
    </div>
  );
}
