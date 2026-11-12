import postcss from "postcss";

/**
 * Build the first-paint CSS for a prerendered page.
 *
 * The full app stylesheet is ~190 KiB. Inlining all of it made first contentful
 * paint wait for the whole bundle to parse (2.3 s on Lighthouse mobile), even
 * though `/downloads` only uses a small part of it. Keep the base element
 * rules, theme tokens, fonts and every class the prerendered body actually
 * uses; the rest arrives as a non-blocking stylesheet afterwards.
 */
export function criticalCssFor(css: string, bodyHtml: string): string {
  const classes = new Set<string>();
  for (const match of bodyHtml.matchAll(/class="([^"]*)"/g)) {
    for (const className of match[1].split(/\s+/)) {
      if (className) classes.add(className);
    }
  }

  const root = postcss.parse(css);

  root.walkAtRules((atRule) => {
    if (atRule.name === "font-face") {
      const family = atRule.nodes?.find(
        (node) => node.type === "decl" && node.prop === "font-family",
      );
      // KaTeX ships many faces that this page never draws. The three brand
      // families stay so the first paint uses the same metrics as the full CSS.
      if (family?.type === "decl" && family.value.replace(/^["']|["']$/g, "").startsWith("KaTeX")) {
        atRule.remove();
      }
    } else if (atRule.name === "keyframes" || atRule.name === "-webkit-keyframes") {
      atRule.remove();
    }
  });

  root.walkRules((rule) => {
    if (!matches(rule.selector, classes)) rule.remove();
  });

  root.walkAtRules((atRule) => {
    if ((atRule.name === "media" || atRule.name === "supports") && !atRule.nodes?.length) {
      atRule.remove();
    }
  });

  return root.toString();
}

function matches(selector: string, classes: Set<string>): boolean {
  return selector.split(",").some((part) => {
    const plain = part.trim().replaceAll("\\", "");
    // Element selectors, pseudo-elements and :root carry the reset and theme
    // tokens every page needs.
    if (!plain.includes(".") && !plain.includes("#")) return true;
    if (plain.includes("#root")) return true;
    // `.dark` lives on <html>, not on the prerendered body, so it never appears
    // in the extracted class list. Keep both themes or dark mode flashes light.
    if (plain.includes(".dark") || plain.includes(".light")) return true;
    for (const className of classes) {
      if (plain.includes(`.${className}`)) return true;
    }
    return false;
  });
}
