import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { getPage } from "@/lib/seo/pages";
import styles from "./AlsoUseful.module.css";

/** "Also useful": related pages as outline pills before the footer. */
export default function AlsoUseful({ paths }: { paths: readonly string[] }) {
  if (!paths.length) return null;
  return (
    <nav className={styles.nav} aria-label="Also useful" data-reveal="">
      <p className={styles.label}>Also useful</p>
      <ul className={styles.list}>
        {paths.map((p) => (
          <li key={p}>
            <Link href={p} className={styles.link}>
              {getPage(p).label}
              <span className={styles.go} aria-hidden="true">
                <ArrowIcon size={11} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
