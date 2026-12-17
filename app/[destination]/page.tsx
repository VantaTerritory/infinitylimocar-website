import { notFound } from "next/navigation";
import ServicePage from "@/components/sections/service/ServicePage";
import { DESTINATIONS, findDestination } from "@/lib/data/destinations";
import { destinationShareImage } from "@/lib/content/services/destination-photos";
import { pageMetadata } from "@/lib/seo/pages";

/**
 * Nationwide & worldwide destination pages (lib/data/destinations.ts): one
 * dynamic segment instead of 53 identical page files. Static routes win over
 * this segment, and any slug not in the list is a 404 (dynamicParams false).
 * Registry entries and content are generated from the same list.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ destination: d.slug }));
}

export async function generateMetadata(props: PageProps<"/[destination]">) {
  const { destination } = await props.params;
  return findDestination(destination) ? pageMetadata(`/${destination}`, destinationShareImage(destination)) : {};
}

export default async function Page(props: PageProps<"/[destination]">) {
  const { destination } = await props.params;
  if (!findDestination(destination)) notFound();
  return <ServicePage path={`/${destination}`} />;
}
