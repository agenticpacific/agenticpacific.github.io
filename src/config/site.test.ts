import { describe, expect, it } from "vitest";
import { siteConfig } from "./site";

describe("siteConfig", () => {
  it("has valid metadata", () => {
    expect(siteConfig.name).toBe("Agentic Pacific");
    expect(siteConfig.url).toBe("https://agenticpacific.com.fj");
  });

  it("contains all required main navigation links in order", () => {
    const expected = [
      { text: "Home", href: "/" },
      { text: "Earth Intelligence", href: "/eo" },
      { text: "Legal AI", href: "/legal" },
      { text: "FinTech", href: "/fintech" },
      { text: "Document AI", href: "/docai" },
      { text: "Security", href: "/security" },
      { text: "AI Workflows", href: "/custom" },
      { text: "About", href: "/about" },
    ];
    expect(siteConfig.navLinks).toEqual(expected);
  });
});
