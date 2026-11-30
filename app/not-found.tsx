import type { Metadata } from "next";
import Image from "next/image";
import BlockHead from "@/components/sections/company/BlockHead";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found | Infinity Limo Car" };

export default function NotFound() {
  return (
    <main>
      <Section tone="ivory" className={styles.band} aria-labelledby="nf-title">
        <div className={styles.layout}>
          <BlockHead
            id="nf-title"
            level="h1"
            as="h1"
            icon="route"
            kicker="Error 404"
            title="Page not found"
            lead="The page you are looking for has moved or no longer exists."
            actions={
              <>
                <Button href="/get-a-quote" size="lg" arrow>
                  {siteConfig.cta.quote}
                </Button>
                <Button href="/" variant="outline" size="lg">
                  Back to home
                </Button>
              </>
            }
          />
          <div className={styles.frame}>
            <Image
              src="/images/photos/session/infinity-limo-washington-dc-luxury-suv-car-service-0299.webp"
              alt="Black Cadillac Escalade by a covered walkway"
              fill
              sizes="(min-width: 900px) 45vw, 100vw"
              className={styles.img}
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
