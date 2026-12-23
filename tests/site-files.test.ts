import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("robots.txt", () => {
  it("lets every crawler in and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://orlandoarnosa.com/sitemap.xml",
    });
  });
});

describe("sitemap.xml", () => {
  it("lists the one page", () => {
    expect(sitemap()).toEqual([{ url: "https://orlandoarnosa.com" }]);
  });
});

describe("web manifest", () => {
  it("uses his name and the page's color", () => {
    expect(manifest()).toMatchObject({
      name: "Orlando Arnosa",
      theme_color: "#fcfcf9",
      background_color: "#fcfcf9",
    });
  });

  it("points to icons that exist", () => {
    const icons = manifest().icons ?? [];
    expect(icons.map((icon) => icon.sizes)).toEqual(["192x192", "512x512"]);
    for (const icon of icons) {
      expect(existsSync(`public${icon.src}`)).toBe(true);
    }
  });
});

describe("icons and link preview", () => {
  it.each([
    "favicon.ico",
    "icon.svg",
    "apple-icon.png",
    "opengraph-image.png",
    "opengraph-image.alt.txt",
  ])("has app/%s", (file) => {
    expect(existsSync(`app/${file}`)).toBe(true);
  });
});
