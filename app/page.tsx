import type { Metadata } from "next";
import { Experience } from "@/components/experience";
import { StructuredData } from "@/components/structured-data";
import { links, site } from "@/lib/data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <StructuredData />
      <header>
        <h1>
          {site.name} <span>{site.jobTitle}</span>
        </h1>
        <p>
          I&apos;m a solutions architect and <span>hands-on</span> engineer. For
          8+&nbsp;years I&apos;ve connected ERPs, CRMs, storefronts and
          warehouses, both digital and physical.
        </p>
        <address>
          <a href={links.email}>Email</a> <a href={links.linkedin}>LinkedIn</a>{" "}
          <a href={links.github}>GitHub</a>{" "}
          <a
            href={links.resume}
            target="_blank"
            rel="noopener"
            aria-label="Resume (PDF, opens in a new tab)"
          >
            Resume
          </a>
        </address>
        <p>
          <span>I work in Python, C#/.NET and TypeScript.</span> I build with
          agentic AI tools every day.
        </p>
      </header>
      <main>
        <Experience />
        <div className="end">
          <p>
            {"Dad of 2, pulled between princesses and dinosaurs. "}
            <span>
              {"Always up for an interesting problem, or sharing "}
              <span className="together">toddler survival tips.</span>{" "}
              <a href={links.email}>Say hi.</a>
            </span>
          </p>
        </div>
      </main>
      <footer>
        <p>{`© ${String(new Date().getFullYear())} ${site.name}`}</p>
        <p>I work remotely from Miami, FL.</p>
      </footer>
    </>
  );
}
