import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <main className="missing">
      <h1>Page not found</h1>
      <p>
        There&apos;s nothing at this address.{" "}
        <Link href="/">Go to the home page.</Link>
      </p>
    </main>
  );
}
