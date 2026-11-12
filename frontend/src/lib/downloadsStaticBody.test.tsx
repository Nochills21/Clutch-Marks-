import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Downloads from "../../../src/pages/Downloads";
import { downloadsBodyHtml } from "./downloadsStaticBody";

/** React’s server output and the build’s static body must be the same tree. */
const normalize = (html: string) =>
  html
    .replace(/<!-- -->/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/<(input|br|hr|img|meta|link|source|area|base|col|embed|param|track|wbr)([^>]*?)\/>/gi, "<$1$2>")
    .replace(/>\s+</g, "><")
    .replace(/\s+/g, " ")
    .trim();

describe("downloads static body", () => {
  it("matches the React page used to hydrate it", () => {
    const react = normalize(renderToStaticMarkup(<Downloads />));
    const staticHtml = normalize(downloadsBodyHtml());
    expect(staticHtml).toBe(react);
  });

  it("hydrates without a mismatch", async () => {
    const container = document.createElement("div");
    container.innerHTML = downloadsBodyHtml();
    document.body.appendChild(container);

    const errors: string[] = [];
    const original = console.error;
    console.error = (...args: unknown[]) => errors.push(args.map(String).join(" "));
    try {
      await act(async () => {
        hydrateRoot(container, <Downloads />);
      });
    } finally {
      console.error = original;
    }
    document.body.innerHTML = "";

    expect(errors.filter((line) => /hydrat|did not match|server-rendered/i.test(line))).toEqual([]);
  });
});
