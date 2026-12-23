import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import Home from "@/app/page";

it("describes the page as his profile", () => {
  const { container } = render(<Home />);
  const script = container.querySelector('script[type="application/ld+json"]');
  expect(JSON.parse(script?.textContent ?? "")).toEqual({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://orlandoarnosa.com",
    mainEntity: {
      "@type": "Person",
      name: "Orlando Arnosa",
      jobTitle: "Solutions Architect",
      url: "https://orlandoarnosa.com",
      sameAs: [
        "https://www.linkedin.com/in/oarnosa/",
        "https://github.com/oarnosa",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Florida International University",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "B.S. in Computer Science",
      },
    },
  });
});
