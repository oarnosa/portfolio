import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import Home from "@/app/page";
import { links, roles } from "@/lib/data";

const headings = [
  "Solutions Architect RAFTRx Contract 2026 - Present",
  "Tech Lead Artivo Surfaces Full-time 2026 - Present",
  "Senior Full Stack Developer Artivo Surfaces Full-time 2025 - 2026",
  "Senior Full Stack Developer State of Michigan (MDHHS) via Palladian Partners / Altarum Contract 2025 - 2026",
  "Senior Full Stack Developer Mosaic Companies Full-time 2024 - 2025",
  "Full Stack Developer Mosaic Companies Full-time 2023 - 2024",
  "Full Stack Developer Surfaces Southeast Full-time 2021 - 2023",
  "Software Implementation Engineer Magaya Corporation Full-time 2020 - 2021",
  "Software Support Engineer Magaya Corporation Full-time 2018 - 2020",
];

beforeEach(() => {
  render(<Home />);
});

describe("intro", () => {
  it("names him and his title in the one top heading", () => {
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Orlando Arnosa Solutions Architect",
    );
  });

  it("says what he does and what he works in", () => {
    const banner = screen.getByRole("banner");
    expect(banner).toHaveTextContent(
      "I'm a solutions architect and hands-on engineer. For 8+ years I've connected ERPs, CRMs, storefronts and warehouses, both digital and physical.",
    );
    expect(banner).toHaveTextContent(
      "I work in Python, C#/.NET and TypeScript. I build with agentic AI tools every day.",
    );
  });
});

describe("links", () => {
  it("lists every link in reading order", () => {
    const found = screen
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(found).toEqual([
      ["Email", links.email],
      ["LinkedIn", "https://www.linkedin.com/in/oarnosa/"],
      ["GitHub", "https://github.com/oarnosa"],
      ["Resume", "/orlando-arnosa-resume.pdf"],
      ["Say hi.", links.email],
    ]);
    expect(links.email).toMatch(/^mailto:\S+@\S+$/);
  });

  it("opens only the resume in a new tab and says so", () => {
    const newTab = screen
      .getAllByRole("link")
      .filter((link) => link.hasAttribute("target"));
    expect(newTab).toHaveLength(1);
    expect(newTab[0]).toHaveAttribute("target", "_blank");
    expect(newTab[0]).toHaveAttribute("rel", "noopener");
    expect(newTab[0]).toHaveAccessibleName("Resume (PDF, opens in a new tab)");
  });
});

describe("experience", () => {
  const rows = () =>
    within(screen.getByRole("region", { name: "Experience" })).getAllByRole(
      "article",
    );

  it("heads each role with its title, employer, type and years", () => {
    const names = rows().map((row) => within(row).getByRole("heading"));
    expect(names).toHaveLength(headings.length);
    names.forEach((heading, i) => {
      expect(heading).toHaveAccessibleName(headings[i]);
    });
  });

  it("shows every paragraph of every role", () => {
    const shown = rows().map((row) =>
      within(row)
        .getAllByRole("paragraph")
        .map((paragraph) => paragraph.textContent),
    );
    expect(shown).toEqual(roles.map((role) => role.paragraphs));
    expect(shown.map((paragraphs) => paragraphs.length)).toEqual([
      4, 4, 2, 3, 2, 2, 2, 1, 1,
    ]);
  });

  it("gives each role its own address on the page", () => {
    expect(rows().map((row) => row.id)).toEqual([
      "raftrx",
      "artivo",
      "artivo-developer",
      "michigan",
      "mosaic-senior",
      "mosaic",
      "southeast",
      "magaya",
      "magaya-support",
    ]);
  });

  it("marks only the two current roles", () => {
    const marked = rows().filter((row) => row.classList.contains("now"));
    expect(marked.map((row) => row.id)).toEqual(["raftrx", "artivo"]);
  });

  it.each(["point-to-point", "12-month", "in-house"])(
    "keeps %s on one line",
    (word) => {
      expect(screen.getByText(word)).toHaveClass("together");
    },
  );

  it("ends with his degree", () => {
    expect(
      screen.getByText(
        "B.S. in Computer Science, Florida International University",
      ),
    ).toBeVisible();
  });
});

describe("closing", () => {
  it("signs off and dates the page", () => {
    expect(screen.getByRole("main")).toHaveTextContent(
      "Dad of 2, pulled between princesses and dinosaurs. Always up for an interesting problem, or sharing toddler survival tips. Say hi.",
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(
      `© ${String(new Date().getFullYear())} Orlando Arnosa`,
    );
    expect(footer).toHaveTextContent("I work remotely from Miami, FL.");
  });

  it("has no images", () => {
    expect(document.querySelector("img, picture, video")).toBeNull();
  });
});
