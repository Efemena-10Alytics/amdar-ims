import { permanentRedirect } from "next/navigation";
import { getRedirectUrl } from "@/lib/site-url";

export default async function LearnRedirectPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const slugPath = slug ? `/${slug.join("/")}` : "";
  permanentRedirect(`${getRedirectUrl()}/learn${slugPath}`);
}
