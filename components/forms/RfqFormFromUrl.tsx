"use client";

import { useSearchParams } from "next/navigation";
import { RfqForm } from "./RfqForm";

/**
 * Reads ?product=… and pre-selects it (brief §5.0 "Get a Quote", §3 / §7 consultation CTAs).
 * Rendered inside <Suspense> on /contact so the page itself stays static.
 */
export function RfqFormFromUrl() {
  const product = useSearchParams().get("product") ?? "";
  return <RfqForm key={product} initialProduct={product} />;
}
