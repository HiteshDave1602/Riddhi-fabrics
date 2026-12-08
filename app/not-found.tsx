import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { WovenPattern } from "@/components/ui/WovenPattern";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Riddhi Fabrics" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-offwhite py-24 sm:py-32">
      <WovenPattern tone="light" className="absolute -right-20 -bottom-20 -z-10 w-[26rem]" />
      <div className="container-site max-w-2xl">
        <p className="eyebrow text-leaf-600">Error 404</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Page not found</h1>
        <span className="accent-rule mt-5 block" aria-hidden="true" />
        <p className="mt-5 text-lg text-grey">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Go to Home</Button>
          <Button href="/products" variant="outline">
            View Products
          </Button>
        </div>
      </div>
    </section>
  );
}
