import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import NotFound, { metadata } from "@/app/not-found";

it("says the page is missing and links home", () => {
  render(<NotFound />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Page not found",
  );
  expect(screen.getByRole("link")).toHaveAttribute("href", "/");
  expect(metadata.title).toBe("Page not found | Orlando Arnosa");
});
