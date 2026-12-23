import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { metadata as pageMetadata } from "@/app/page";
import { metadata, viewport } from "@/lib/metadata";

describe("metadata", () => {
  it("describes him as a solutions architect", () => {
    expect(metadata.title).toBe("Orlando Arnosa | Solutions Architect");
    expect(metadata.description).toBe(
      "Orlando Arnosa is a solutions architect and hands-on engineer. For 8+ years he has connected ERPs, CRMs, storefronts and warehouses, both digital and physical.",
    );
  });

  it("resolves every address against the live site", () => {
    expect(String(metadata.metadataBase)).toBe("https://orlandoarnosa.com/");
    expect(pageMetadata.alternates?.canonical).toBe("/");
  });

  it("gives link previews a site name and a large card", () => {
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      siteName: "Orlando Arnosa",
      url: "/",
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });
});

describe("viewport", () => {
  it("allows pinch zoom", () => {
    expect(viewport).not.toHaveProperty("maximumScale");
    expect(viewport).not.toHaveProperty("userScalable");
  });

  it("colors the browser like the page", () => {
    expect(viewport.themeColor).toBe("#fcfcf9");
    expect(readFileSync("app/globals.css", "utf8")).toContain(
      "--paper: #fcfcf9;",
    );
  });
});
